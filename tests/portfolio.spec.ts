import AxeBuilder from '@axe-core/playwright'
import { expect, test as base, type Page } from '@playwright/test'
import { profile } from '../src/data/profile'
import { demos } from '../src/data/demos'
import { filters, projects, thisSite } from '../src/data/projects'
import { tools } from '../src/data/stack'

const widths = [320, 375, 430, 768, 1024, 1440, 1920, 2560]
const routes = [
  '/',
  '/work',
  '/cv',
  ...[...projects, thisSite].map((project) => `/work/${project.slug}`),
]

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
    rule.nodes.map((node) => `${rule.id} | ${node.target.join(' ')} | ${node.failureSummary}`),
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
    // The PDF of the CV has a test of its own.
    ({ path, id }) =>
      !path.endsWith('.pdf') && (!anchors.has(path) || (id && !anchors.get(path)?.has(id))),
  )
  expect(broken).toEqual([])
})

test('hero introduces Jamal and leads to the work, the hiring section and the email', async ({
  page,
}) => {
  await visit(page, '/')
  await expect(page.getByRole('heading', { level: 1 })).toContainText(/jamal\s*yaqoob/i)
  for (const [name, id] of [
    ['See the work', 'work'],
    ['Available for work', 'hire'],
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
  await expect(main.getByText(/nothing here/i).first()).toBeVisible()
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
  ['paypulse', 4],
  ['veyron', 5],
] as const) {
  test(slug + ' screen viewer supports keyboard navigation and returns focus', async ({ page }) => {
    await visit(page, '/work/' + slug)
    const expand = page.getByRole('button', { name: /Enlarge screen/ })
    await expand.click()
    const dialog = page.getByRole('dialog')
    await expect(dialog).toBeVisible()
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
    await page.keyboard.press('Escape')
    await expect(dialog).toBeHidden()
    await expect(expand).toBeFocused()
  })
}

test('a phone screen opens larger and hands focus back', async ({ page }) => {
  await visit(page, '/work/hisaab')
  const people = page.getByRole('button', { name: /Who owes whom/ })
  await people.click()
  const dialog = page.getByRole('dialog')
  await expect(dialog).toContainText('2 / 6')
  await page.keyboard.press('Escape')
  await expect(dialog).toBeHidden()
  await expect(people).toBeFocused()
})

test('every demo is on its page and the sliders change the sums', async ({ page }) => {
  for (const slug of demos) {
    await visit(page, '/work/' + slug)
    await expect(page.locator('.demo'), slug).toBeVisible()
  }
  await visit(page, '/work/shop-pro')
  const amount = page.getByRole('slider')
  const slip = page.locator('.slip')
  await amount.press('End')
  await expect(slip).toContainText('Paid in full')
  await amount.press('Home')
  await expect(slip).toContainText('Nothing paid yet')
  await expect(slip.locator('dd').first()).toHaveText('Rs 5,000')

  await visit(page, '/work/precision-studio')
  await page.getByRole('slider').press('Home')
  await expect(page.locator('.paper-note')).toHaveText('It all fits on one page.')
  await page.getByRole('slider').press('End')
  await expect(page.locator('.paper-note')).not.toHaveText('It all fits on one page.')

  await visit(page, '/work/aqvora-plus')
  await page.getByRole('button', { name: 'Reverse it' }).click()
  await expect(slip.locator('dd').last()).toHaveText('Rs 0')
  await page.getByRole('button', { name: 'Post it again' }).click()
  await expect(slip.locator('dd').last()).toHaveText('Rs 50,000')

  await visit(page, '/work/veyron')
  await page.getByRole('button', { name: 'Finance' }).click()
  await expect(slip.locator('dd').last()).toHaveText('Yes')
})

test('a client gets a brief, and a company gets an email and the CV', async ({ page }) => {
  await visit(page, '/')
  await page.getByRole('link', { name: 'Let’s talk' }).click()
  const hire = page.locator('#hire')
  await expect(hire).toBeInViewport()
  await expect(hire.getByRole('textbox').first()).toBeVisible()
  await hire.getByRole('button', { name: 'I’m hiring' }).click()
  await expect(hire.locator('a[href^="mailto:"]').first()).toBeVisible()
  await hire.getByRole('link', { name: /CV/ }).click()
  await expect(page).toHaveURL(/\/cv$/)
  await expect(page.getByRole('link', { name: /Download CV/ })).toBeVisible()
})

test('the CV downloads as one sheet of A4 with the jobs on it', async ({ page, request }) => {
  const file = await request.get('/jamal-yaqoob-cv.pdf')
  expect(file.headers()['content-type']).toContain('application/pdf')
  const body = (await file.body()).toString('latin1')
  expect(body.match(/\/Type\s*\/Page\b/g)).toHaveLength(1)
  await visit(page, '/cv')
  for (const { dates } of profile.jobs) {
    await expect(page.getByText(dates, { exact: true })).toBeVisible()
  }
})

test('each service opens a chat about that service', async ({ page }) => {
  await visit(page, '/')
  const services = page.locator('#services')
  const asks = services.locator('a[href^="https://wa.me/"]')
  await expect(asks).toHaveCount(3)
  const url = new URL((await asks.first().getAttribute('href'))!)
  expect(url.searchParams.get('text')).toContain('payroll')
})

test('the CV is one tap from the top of every page', async ({ page }) => {
  await visit(page, '/')
  await expect(page.getByRole('link', { name: 'Read my CV' })).toBeVisible()
  await expect(page.locator('#contact').getByRole('link', { name: 'My CV' })).toBeVisible()
  await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'CV' }).click()
  await expect(page).toHaveURL(/\/cv$/)
})

test('the first buttons fit the first screen of a small phone', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 640 })
  await visit(page, '/')
  for (const name of ['See the work', 'Email me', 'Read my CV']) {
    await expect(page.getByRole('link', { name })).toBeInViewport({ ratio: 1 })
  }
})

test('a brief survives a look at another answer and goes to WhatsApp', async ({ page }) => {
  await visit(page, '/')
  const hire = page.locator('#hire')
  await hire.getByRole('radio', { name: 'A business system' }).check()
  await hire.getByLabel('What should it do?').fill('Salaries & leave')
  await hire.getByRole('button', { name: 'I’m hiring' }).click()
  await hire.getByRole('button', { name: 'I need something built' }).click()
  await expect(hire.getByLabel('What should it do?')).toHaveValue('Salaries & leave')
  // Catch the address instead of opening it.
  await page.evaluate(() => {
    window.open = (url) => {
      document.body.dataset.opened = String(url)
      return null
    }
  })
  await hire.getByRole('button', { name: 'Send on WhatsApp' }).click()
  const url = new URL((await page.locator('body').getAttribute('data-opened'))!)
  expect(url.origin + url.pathname).toBe('https://wa.me/' + profile.whatsapp)
  expect(url.searchParams.get('text')).toBe(
    'Hi Jamal, I need a business system.\n\nSalaries & leave',
  )
})

test('a project page ends with a way to ask for something like it', async ({ page }) => {
  await visit(page, '/work/shop-pro')
  const ask = page.getByRole('link', { name: 'Ask on WhatsApp' })
  const url = new URL((await ask.getAttribute('href'))!)
  expect(url.searchParams.get('text')).toContain('Shop Pro')
  await visit(page, '/work/nexora')
  await expect(page.getByRole('link', { name: 'Ask on WhatsApp' })).toHaveCount(0)
})

test('without motion the footer lists every tool as an ordinary list', async ({ page }) => {
  await visit(page, '/')
  await expect(page.locator('.pile .block')).toHaveCount(tools.length)
})

test('with motion the tools stand in rows, then fall and can be shaken', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await visit(page, '/')
  const pile = page.locator('.pile')
  const tops = () =>
    pile.locator('.block').evaluateAll((blocks) =>
      blocks
        .map((block) => block.getBoundingClientRect())
        .filter((box) => box.width)
        .map((box) => Math.round(box.top + scrollY)),
    )
  await pile.scrollIntoViewIfNeeded()
  const rows = await tops()
  expect(new Set(rows).size, 'Rows').toBeLessThan(8)
  await page.evaluate(() => scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }))
  await expect(pile).toHaveAttribute('data-mode', 'live')
  const shake = page.getByRole('button', { name: 'Shake' })
  await expect(shake).toBeVisible({ timeout: 15_000 })
  await expect(async () => {
    const now = await tops()
    expect(now.every((top, i) => top > rows[i] + 20)).toBe(true)
  }).toPass({ timeout: 30_000 })
  await shake.click()
})

test('a tool can be taken out of its row before the fall, and the rest come down', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await visit(page, '/')
  await page.evaluate(() => scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }))
  await expect(page.locator('.pile')).toHaveAttribute('data-mode', 'live')
  const block = page.locator('.pile .block', { hasText: 'React' }).first()
  const box = (await block.boundingBox())!
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2)
  await page.mouse.down()
  await expect(block).toHaveAttribute('data-held', '')
  await page.mouse.move(box.x + 240, box.y - 60, { steps: 8 })
  await page.mouse.up()
  await expect(page.locator('.pile-note')).toContainText('React')
  await expect(page.getByRole('button', { name: 'Shake' })).toBeVisible()
})

test('the reaction test has a false start, retry and successful launch', async ({ page }) => {
  await visit(page, '/')
  await page.getByRole('button', { name: 'Reaction' }).click()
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

test('the portrait winks and the email can be copied', async ({ page }) => {
  await visit(page, '/')
  const portrait = page.getByRole('button', { name: 'Make the portrait wink' })
  await portrait.click()
  await expect(portrait).toHaveClass(/is-winking/)
  await page.getByRole('button', { name: 'Copy email address' }).click()
  await expect(page.locator('.copy [role=status]')).toHaveText(/Copied|Email selected/)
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
