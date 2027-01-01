import { expect, test } from '@playwright/test'

/** A first visit with nothing stored, where one kind of file is late or never comes. */
const kinds = {
  styles: /\.css(\?|$)/,
  fonts: /\.woff2?(\?|$)/,
  scripts: /\.js(\?|$)/,
  pictures: /_next\/image|\/media\/|\/sized\//,
}
for (const path of ['/', '/work', '/cv', '/work/shop-pro'])
  for (const [kind, pattern] of Object.entries(kinds))
    for (const how of ['late', 'never'])
      test(`${path}: ${kind} ${how}`, async ({ page }) => {
        await page.addInitScript(() => {
          const w = window as unknown as { shift: number; moves: string[] }
          w.shift = 0
          w.moves = []
          new PerformanceObserver((list) => {
            for (const e of list.getEntries() as unknown as { value: number; hadRecentInput: boolean; sources: { node?: Element }[] }[])
              if (!e.hadRecentInput) {
                w.shift += e.value
                if (e.value > 0.01) w.moves.push(e.value.toFixed(3) + ' ' + e.sources.map((s) => s.node?.nodeName + '.' + (s.node as Element)?.className).join(' ; ').slice(0, 200))
              }
          }).observe({ type: 'layout-shift', buffered: true })
        })
        let held = 0
        await page.route(pattern, async (route) => {
          held += 1
          if (how === 'never') return
          await new Promise((r) => setTimeout(r, 2500))
          await route.continue().catch(() => {})
        })
        await page.goto(path, { waitUntil: 'commit' })
        await expect(page.locator('h1').first()).toBeVisible({ timeout: 2000 })
        const look = await page.evaluate(() => {
          const h = document.querySelector('h1') as HTMLElement
          const box = h.getBoundingClientRect()
          const skip = document.querySelector('a.skip') as HTMLElement
          return { size: parseFloat(getComputedStyle(h).fontSize), left: box.left, skipHidden: !skip || skip.getBoundingClientRect().bottom <= 0 || getComputedStyle(skip).opacity === '0', wide: document.documentElement.scrollWidth - innerWidth }
        })
        await page.waitForTimeout(how === 'late' ? 4500 : 1500)
        const { shift, moves } = await page.evaluate(() => { const w = window as unknown as { shift: number; moves: string[] }; return { shift: w.shift, moves: w.moves } })
        console.log(JSON.stringify({ path, kind, how, held, look, shift: +shift.toFixed(3), moves }))
        expect(look.size, 'heading has its own size').toBeGreaterThan(30)
        expect(shift, 'nothing jumps').toBeLessThan(0.1)
      })
