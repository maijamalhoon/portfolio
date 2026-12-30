import { expect, test } from '@playwright/test'

test('NEXRUSH starts from its page, races and stops', async ({ page }, info) => {
  test.setTimeout(170_000)
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  await page.setViewportSize({ width: 1280, height: 800 })
  await page.goto('/work/nexrush')
  await expect(page.locator('iframe')).toHaveCount(0)
  await page.getByRole('button', { name: 'Play the game' }).click()

  const dialog = page.getByRole('dialog', { name: 'NEXRUSH, the game' })
  const game = page.frameLocator('iframe[title="NEXRUSH"]')
  const shot = (name: string) => page.screenshot({ path: info.outputPath(name + '.png') })
  await game.getByRole('button', { name: 'Start Engine' }).click({ timeout: 40_000 })
  await shot('1-menu')
  await game.getByRole('button', { name: 'Race', exact: true }).click()
  await shot('2-track')
  await game.getByRole('button', { name: 'Choose Car' }).click()
  await shot('3-car')
  await game.getByRole('button', { name: 'Launch Race' }).click()
  await shot('4-grid')

  await page.keyboard.down('ArrowUp')
  const speed = game.getByText('KM/H').locator('xpath=../..').getByText(/^\d+$/).first()
  await expect
    .poll(async () => Number(await speed.textContent()), { timeout: 70_000, intervals: [500] })
    .toBeGreaterThan(90)
  await shot('5-race')
  await page.waitForTimeout(3500)
  await shot('6-race')

  // Escape belongs to the game while it has the focus.
  await page.keyboard.press('Escape')
  await expect(game.getByRole('heading', { name: 'Paused' })).toBeVisible()
  await expect(dialog).toBeVisible()
  await page.getByRole('button', { name: 'Leave the race' }).click()
  await expect(dialog).toBeHidden()
  await expect(page.locator('iframe')).toHaveCount(0)
  expect(errors).toEqual([])
})

test.describe('on a phone', () => {
  test.use({ viewport: { width: 390, height: 780 }, hasTouch: true, isMobile: true })

  for (const [name, viewport] of [
    ['upright', { width: 390, height: 780 }],
    ['sideways', { width: 844, height: 390 }],
  ] as const) {
    test(`NEXRUSH shows its touch controls, ${name}`, async ({ page }, info) => {
      test.setTimeout(120_000)
      await page.setViewportSize(viewport)
      await page.goto('/work/nexrush')
      await page.getByRole('button', { name: 'Play the game' }).tap()
      const game = page.frameLocator('iframe[title="NEXRUSH"]')
      const shot = (step: string) =>
        page.screenshot({ path: info.outputPath(`${name}-${step}.png`) })
      await game.getByRole('button', { name: 'Start Engine' }).tap({ timeout: 40_000 })
      await shot('1-menu')
      await game.getByRole('button', { name: 'Race', exact: true }).tap()
      await shot('2-track')
      await game.getByRole('button', { name: 'Choose Car' }).tap()
      await shot('3-car')
      await game.getByRole('button', { name: 'Launch Race' }).tap()
      await expect(game.getByRole('button', { name: 'Steer Left' })).toBeInViewport({ ratio: 1 })
      await expect(game.getByRole('button', { name: 'Steer Right' })).toBeInViewport({ ratio: 1 })
      await shot('4-race')
    })
  }
})
