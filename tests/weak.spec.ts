import { expect, test } from '@playwright/test'

/** What somebody sees when the mobile network drops half of what the page asks for. */

test('the first screen shows when nothing but the page itself arrives', async ({ page }) => {
  // These requests never get an answer, which is worse than a clean failure.
  await page.route(
    (url) => url.pathname !== '/',
    () => {},
  )
  await page.goto('/', { waitUntil: 'commit' })
  await expect(page.getByRole('link', { name: 'See the work' })).toBeInViewport()
  const button = page.getByRole('link', { name: 'See the work' })
  // Painted in the site's own look, and not as bare text.
  await expect(button).toHaveCSS('border-top-left-radius', '50px')
  await expect(page.getByText('I’m an accountant who builds software.')).toBeVisible()
})

test.describe('after one visit', () => {
  test.use({ serviceWorkers: 'allow' })

  test('pages open with no connection, and a new one says what is wrong', async ({
    page,
    context,
  }) => {
    await page.goto('/')
    await page.evaluate(() => navigator.serviceWorker.ready)
    await page.waitForFunction(() => navigator.serviceWorker.controller)
    await page.goto('/cv')
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    await context.setOffline(true)
    await page.goto('/cv')
    await expect(page.getByRole('link', { name: /Download CV/ })).toBeVisible()
    await page.goto('/work/shop-pro')
    await expect(page.getByRole('heading', { name: 'No internet connection' })).toBeVisible()
    await context.setOffline(false)
    await page.goto('/work/shop-pro')
    await expect(page.getByRole('heading', { level: 1, name: 'Shop Pro' })).toBeVisible()
  })
})
