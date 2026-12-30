import AxeBuilder from '@axe-core/playwright'
import { expect, test as base, type Page } from '@playwright/test'
import { profile } from '../src/data/profile'
import { filters, projects } from '../src/data/projects'

const widths = [320, 375, 430, 768, 1024, 1440, 1920, 2560]
const routes = ['/', '/work', ...projects.map((project) => `/work/${project.slug}`)]

// The portfolio is self-contained. Inspect external hrefs without following them.
const test = base.extend({
  page: async ({ page, baseURL }, run) => {
    const origin = new URL(baseURL!).origin
    const errors: string[] = []
    await page.route(
      (url) => /^https?:$/.test(url.protocol) && url.origin !== origin,
      (route) => {
        errors.push(`Unexpected request to ${new URL(route.request().url()).origin}`)
        return route.abort()
      },
    )
    page.on('pageerror', (error) => errors.push(error.message))
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(message.text())
    })
    page.on('response', (response) => {
      if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`)
    })
    await run(page)
    expect([...new Set(errors)], 'Runtime and network errors').toEqual([])
  },
})

async function visit(page: Page, path: string) {
  const response = await page.goto(path)
  expect(response?.status(), path).toBe(200)
  await expect(page.getByRole('main')).toBeVisible()
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  await page.evaluate(() => document.fonts.ready)
}

async function checkWidth(page: Page, width: number) {
  await page.setViewportSize({ width, height: width <= 430 ? 800 : 900 })
  const overflow = await page.evaluate(async () => {
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
    const root = document.documentElement
    return root.scrollWidth - root.clientWidth
  })
  expect.soft(overflow, `Horizontal overflow at ${width}px`).toBeLessThanOrEqual(0)
}

async function checkAccessibility(page: Page) {
  const { violations } = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze()
  const issues = violations.flatMap((rule) =>
    rule.nodes.map((node) => `${rule.id} · ${node.target.join(' ')} · ${node.failureSummary}`),
  )
  expect.soft(issues, `Accessibility on ${page.url()}`).toEqual([])
}

for (const path of routes) {
  test(`${path} renders, fits every viewport and passes accessibility checks`, async ({ page }) => {
    await visit(page, path)
    const project = projects.find((item) => path === `/work/${item.slug}`)
    if (project) {
      await expect(page.getByRole('heading', { level: 1 })).toContainText(project.name, {
        ignoreCase: true,
      })
      for (const url of [project.repo, project.live, project.download]) {
        if (url) await expect(page.locator(`a[href="${url}"]`).first()).toBeVisible()
      }
    }

    // Decode lazy sources without changing React-owned attributes during hydration.
    const failed = await page.locator('img').evaluateAll(async (images) => {
      const results = await Promise.all(
        images.map(async (image) => {
          if (!(image instanceof HTMLImageElement)) return null
          const probe = new Image()
          probe.src = image.currentSrc || image.src
          try {
            await probe.decode()
            if (probe.naturalWidth > 0) return null
          } catch {
            /* Report the asset below. */
          }
          return probe.src
        }),
      )
      return results.filter((source) => source !== null)
    })
    expect(failed, 'Undecodable images').toEqual([])
    await checkAccessibility(page)
    for (const width of widths) await checkWidth(page, width)
  })
}

test('every internal link resolves to a real page and fragment', async ({ page }) => {
  test.setTimeout(120_000)
  const anchors = new Map<string, Set<string>>()
  const links: { from: string; path: string; id: string }[] = []
  await visit(page, '/')
  for (const path of routes) {
    const snapshot = await page.evaluate(async (path) => {
      const response = await fetch(path)
      if (!response.ok) throw new Error(path + ' failed to load')
      const parsed = new DOMParser().parseFromString(await response.text(), 'text/html')
      return {
        ids: Array.from(parsed.querySelectorAll('[id]'), (element) => element.id),
        links: Array.from(parsed.links)
          .map((link) => new URL(link.getAttribute('href')!, response.url))
          .filter((link) => link.origin === location.origin)
          .map((link) => ({ path: link.pathname, id: decodeURIComponent(link.hash.slice(1)) })),
      }
    }, path)
    anchors.set(path, new Set(snapshot.ids))
    links.push(...snapshot.links.map((link) => ({ from: path, ...link })))
  }
  const broken = links.filter(
    ({ path, id }) => !anchors.has(path) || (id && !anchors.get(path)?.has(id)),
  )
  expect(broken).toEqual([])
})

test('hero introduces Jamal and links to the work, background and contact sections', async ({
  page,
}) => {
  await visit(page, '/')
  await expect(page.getByRole('heading', { level: 1 })).toContainText(profile.name)
  await expect(page.getByRole('img', { name: /jamal yaqoob/i }).first()).toBeVisible()
  for (const [name, id] of [
    ['Explore my work', 'work'],
    ['More about me', 'about'],
    ['Available for work', 'contact'],
  ]) {
    await page.getByRole('link', { name, exact: true }).first().click()
    await expect(page.locator(`#${id}`)).toBeInViewport()
  }
  const contactLinks = await page
    .locator('#contact a[href^="mailto:"]')
    .evaluateAll((links) =>
      links.map((link) => decodeURIComponent(new URL(link.getAttribute('href')!).pathname)),
    )
  expect(contactLinks).toContain(profile.email)
  expect(new Set(contactLinks).size).toBe(1)
  for (const href of Object.values(profile.links)) {
    await expect(page.locator(`a[href="${href}"]`).first()).toBeAttached()
  }
})

test('theme switches persist on reload and when navigating to work', async ({ page }) => {
  await visit(page, '/')
  const html = page.locator('html')
  await page.getByRole('button', { name: 'Use dark theme' }).click()
  await expect(html).toHaveAttribute('data-theme', 'dark')
  await page.reload()
  await expect(html).toHaveAttribute('data-theme', 'dark')
  for (const path of ['/', '/work', '/work/shop-pro']) {
    await visit(page, path)
    await expect(html).toHaveAttribute('data-theme', 'dark')
    await checkWidth(page, 375)
    await checkAccessibility(page)
  }
  await page.getByRole('button', { name: 'Use light theme' }).click()
  await page.reload()
  await expect(html).toHaveAttribute('data-theme', 'light')
})

test('keyboard skip link bypasses the header with reduced motion', async ({ page }) => {
  await visit(page, '/')
  await page.keyboard.press('Tab')
  const skip = page.getByRole('link', { name: /skip/i })
  await expect(skip).toBeFocused()
  await expect(skip).toBeInViewport()
  await page.keyboard.press('Enter')
  await expect(page.getByRole('main')).toBeInViewport()
  await page.keyboard.press('Tab')
  await expect(page.locator('main :focus')).toHaveCount(1)
  await expect(page.locator('html')).toHaveCSS('scroll-behavior', 'auto')
  await expect
    .poll(() =>
      page.evaluate(
        () =>
          document
            .getAnimations()
            .filter(
              (animation) =>
                animation.playState === 'running' &&
                animation.effect?.getTiming().iterations === Infinity,
            ).length,
      ),
    )
    .toBe(0)
})

test('archive filters, combines search and filters, and recovers from no matches', async ({
  page,
}) => {
  await visit(page, '/work')
  const main = page.getByRole('main')
  const search = main.locator('input[type="search"], input[placeholder*="search" i]').first()
  const visibleResults = () =>
    main
      .locator('a[href^="/work/"]:visible')
      .evaluateAll((links) =>
        Array.from(
          new Set(links.map((link) => new URL(link.getAttribute('href')!, location.href).pathname)),
        ).sort(),
      )
  const expected = (label?: string) =>
    projects
      .filter((project) => !label || project.filters.includes(label))
      .map((project) => `/work/${project.slug}`)
      .sort()
  await expect.poll(visibleResults).toEqual(expected())
  for (const label of filters) {
    await main.getByRole('button', { name: label, exact: true }).click()
    await expect.poll(visibleResults, { message: label }).toEqual(expected(label))
  }
  await main.getByRole('button', { name: 'Finance', exact: true }).click()
  await search.fill('SHoP PRo')
  await expect.poll(visibleResults).toEqual(['/work/shop-pro'])
  await search.fill('zzzz-no-such-project')
  await expect.poll(visibleResults).toEqual([])
  await expect(main.getByText(/no (projects|results|matches)|nothing found/i).first()).toBeVisible()
  await search.clear()
  await main.getByRole('button', { name: /^all\b/i }).click()
  await expect.poll(visibleResults).toEqual(expected())
  await main.locator('a[href="/work/shop-pro"]').first().click()
  await expect(page).toHaveURL(/\/work\/shop-pro$/)
  await page.goBack()
  await expect.poll(visibleResults).toEqual(expected())
})

test.describe('touch navigation', () => {
  test.use({ viewport: { width: 375, height: 812 }, hasTouch: true })
  test('menu dismisses with Escape and follows a tapped link', async ({ page }) => {
    await visit(page, '/')
    const menu = page.getByRole('button', { name: /^(open|close) navigation$/i })
    const nav = page.getByRole('navigation', { name: 'Main' })
    await menu.tap()
    await expect(nav).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(menu).toBeFocused()
    await expect(menu).toHaveAttribute('aria-expanded', 'false')
    await menu.tap()
    await nav.getByRole('link', { name: 'About' }).tap()
    await expect(page.locator('#about')).toBeInViewport()
    await expect(menu).toHaveAttribute('aria-expanded', 'false')
  })
})

test('typing challenge gives feedback, accepts corrections and restarts', async ({ page }) => {
  await visit(page, '/')
  const game = page.locator('#playground')
  const input = game.getByRole('textbox', { name: 'Typing challenge' })
  const status = game.getByRole('status')
  await input.press('x')
  await expect(input).toHaveAttribute('aria-invalid', 'true')
  await input.press('Backspace')
  await expect(input).toHaveAttribute('aria-invalid', 'false')
  await input.pressSequentially('turning ideas into useful software')
  await expect(status).toContainText('Nicely typed!')
  await input.press('Enter')
  await expect(input).toHaveValue('')
  await input.press('o')
  await game.getByRole('button', { name: 'Restart' }).click()
  await expect(input).toHaveValue('')
  await expect(input).toBeFocused()
  await game.getByRole('button', { name: 'Next sentence' }).click()
  await expect(input).toHaveAccessibleDescription(/make it useful first/)
})

for (const [slug, n] of [
  ['shop-pro', 6],
  ['hisaab', 4],
  ['jalvoro', 1],
] as const) {
  test(slug + ' screen viewer supports keyboard navigation and returns focus', async ({ page }) => {
    await visit(page, '/work/' + slug)
    const expand = page.getByRole('button', { name: /Enlarge screen/ })
    await expand.click()
    const dialog = page.getByRole('dialog')
    await expect(dialog).toBeVisible()
    if (n > 1) {
      await page.keyboard.press('ArrowLeft')
      await expect(dialog).toContainText(n + ' / ' + n)
      await dialog.getByRole('button', { name: 'Next screen' }).click()
      await expect(dialog).toContainText('1 / ' + n)
      for (let i = 2; i <= n; i++) {
        await page.keyboard.press('ArrowRight')
        await expect(dialog).toContainText(i + ' / ' + n)
        await expect
          .poll(() =>
            dialog
              .locator('img')
              .evaluate(
                (img) => img instanceof HTMLImageElement && img.complete && img.naturalWidth > 0,
              ),
          )
          .toBe(true)
      }
    }
    await page.keyboard.press('Escape')
    await expect(dialog).toBeHidden()
    await expect(expand).toBeFocused()
  })
}

test('services, skills and work previews respond to choices', async ({ page }) => {
  await visit(page, '/')
  await page.locator('summary').filter({ hasText: 'Backend & data' }).click()
  await page
    .locator('#skills')
    .getByRole('link', { name: /See Shop Pro/ })
    .click()
  await expect(page).toHaveURL(/work\/shop-pro$/)
  await visit(page, '/work/paypulse')
  await page.getByRole('button', { name: 'Approval' }).click()
  await expect(page.getByText(/Review department totals/)).toBeVisible()
  await visit(page, '/work/photopro')
  await page.getByRole('button', { name: 'A4' }).click()
  await expect(page.locator('.print-sheet img')).toHaveCount(20)
  await page.getByRole('button', { name: '4R' }).click()
  await expect(page.locator('.print-sheet img')).toHaveCount(6)
})

test('NEXRUSH has a false start, retry and successful launch', async ({ page }) => {
  await visit(page, '/work/nexrush')
  const track = page.locator('.racetrack')
  const trigger = track.getByRole('button')
  await trigger.click()
  await trigger.click()
  await expect(track).toContainText('False start!')
  await trigger.click()
  await expect(track).toContainText('Go!', { timeout: 8000 })
  await trigger.click()
  await expect(track).toContainText(/\d+ ms/)
})

test('portrait, email and ledger interactions', async ({ page }) => {
  await visit(page, '/')
  const portrait = page.getByRole('button', { name: 'Show Jamal’s photo' })
  await portrait.click()
  await expect(page.locator('.photo-print img')).toBeVisible()
  await page.getByRole('button', { name: 'Show illustration' }).click()
  await expect(portrait).toBeVisible()
  await page.getByRole('button', { name: 'Copy email address' }).click()
  await expect(page.locator('.copy [role=status]')).toHaveText(/Copied|Email selected/)
  await visit(page, '/work/shop-pro')
  const amount = page.getByRole('slider')
  await amount.press('End')
  await expect(page.locator('.receipt')).toContainText('Paid in full')
  await amount.press('Home')
  await expect(page.locator('.receipt')).toContainText('Awaiting payment')
  await expect(page.locator('.receipt dd').first()).toHaveText('Rs 5,000')
})

test('featured work can be scanned as a list or a grid with the keyboard', async ({ page }) => {
  await visit(page, '/#work')
  const group = page.getByRole('group', { name: 'Selected work layout' })
  const cards = page.locator('#featured-projects a')
  const paths = () => cards.evaluateAll((links) => links.map((link) => link.getAttribute('href')))
  const initial = await paths()
  expect(initial).toHaveLength(6)
  const list = group.getByRole('button', { name: 'List view' })
  await list.press('Enter')
  await expect(list).toHaveAttribute('aria-pressed', 'true')
  await expect(cards.first()).toContainText('TypeScript')
  await expect(cards.first().locator('.cover-stack')).toBeVisible()
  await expect(list).toBeFocused()
  expect(await paths()).toEqual(initial)
  await checkWidth(page, 320)
  await checkAccessibility(page)
  await group.getByRole('button', { name: 'Grid view' }).press('Space')
  await expect(list).toHaveAttribute('aria-pressed', 'false')
  await expect(cards.first().locator('.cover-stack')).toBeHidden()
  expect(await paths()).toEqual(initial)
})

test('switching playground demos pauses the typing run and preserves input', async ({ page }) => {
  await visit(page, '/#playground')
  const game = page.locator('#playground')
  const input = game.getByRole('textbox', { name: 'Typing challenge' })
  await input.pressSequentially('turn')
  await game.getByRole('button', { name: 'Reaction' }).click()
  await expect(input).toBeHidden()
  await game.getByRole('button', { name: 'Start test' }).click()
  await game.getByRole('button', { name: 'Launch' }).click()
  await expect(game.getByRole('status')).toContainText('False start!')
  await checkWidth(page, 320)
  await checkAccessibility(page)
  await game.getByRole('button', { name: 'Typing' }).click()
  await expect(input).toHaveValue('turn')
  await expect(game.getByRole('status')).toContainText('Paused')
  await input.pressSequentially('ing')
  await expect(input).toHaveValue('turning')
  await game.getByRole('button', { name: 'Restart' }).click()
  await expect(input).toHaveValue('')
})

test('the About example opens the payment demo directly', async ({ page }) => {
  await visit(page, '/#about')
  await page.getByRole('link', { name: /Try a partial payment/ }).click()
  await expect(page).toHaveURL(/\/work\/shop-pro#payment$/)
  await expect(page.getByRole('slider')).toBeInViewport()
})

test('the sitemap lists all project pages once and the archive has a stable canonical', async ({
  page,
  request,
}) => {
  await visit(page, '/work?q=Flutter')
  const canonical = await page.locator('link[rel="canonical"]').getAttribute('href')
  const url = new URL(canonical!)
  expect(url.pathname + url.search).toEqual('/work')
  const map = await request.get('/sitemap.xml')
  expect(map.ok()).toBeTruthy()
  const locations = [...(await map.text()).matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1])
  expect(locations.sort()).toEqual(routes.map((path) => url.origin + path).sort())
  const robots = await request.get('/robots.txt')
  expect(await robots.text()).toContain('Sitemap: ' + url.origin + '/sitemap.xml')
})
