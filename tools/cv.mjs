/**
 * Makes public/jamal-yaqoob-cv.pdf from the CV page. Run it after any change to the CV:
 * npm run build:cloudflare && npm run cv
 */
import { existsSync } from 'node:fs'
import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { chromium } from '@playwright/test'

const address = 'https://iamjamal.com'
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript' }

const browser = await chromium.launch({
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH,
})
const page = await browser.newPage({ colorScheme: 'light', reducedMotion: 'reduce' })
// The files come from "out", under the real address, so that the links in the PDF are right.
await page.route(address + '/**', async (route) => {
  const { pathname } = new URL(route.request().url())
  const file = path.join('out', path.extname(pathname) ? pathname : pathname + '.html')
  if (!existsSync(file)) return route.fulfill({ status: 404, body: '' })
  return route.fulfill({
    body: await readFile(file),
    contentType: types[path.extname(file)] ?? 'application/octet-stream',
  })
})
await page.goto(address + '/cv')
await page.evaluate(() => document.fonts.ready)
await page.pdf({
  path: 'public/jamal-yaqoob-cv.pdf',
  preferCSSPageSize: true,
  printBackground: true,
  tagged: true,
})
await browser.close()
