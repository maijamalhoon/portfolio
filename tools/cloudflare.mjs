/**
 * Builds the site as plain files for Cloudflare, in the folder "out".
 * Run it with: npm run build:cloudflare
 */
import { execFileSync } from 'node:child_process'
import { mkdir, readdir, writeFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import path from 'node:path'
import { imageConfigDefault } from 'next/dist/shared/lib/image-config.js'
import sharp from 'sharp'
import { securityHeaders } from './headers.mjs'

const out = 'out'
const address = 'https://iamjamal.com'

execFileSync(
  process.execPath,
  [createRequire(import.meta.url).resolve('next/dist/bin/next'), 'build', '--webpack'],
  {
    stdio: 'inherit',
    env: { ...process.env, SITE_AS_FILES: '1', SITE_URL: process.env.SITE_URL || address },
  },
)

// Every picture in every width the pages can ask for. None is made larger than it is.
const widths = [...imageConfigDefault.imageSizes, ...imageConfigDefault.deviceSizes]
const media = (await readdir('public/media', { recursive: true })).filter((file) =>
  /\.(png|jpe?g|webp)$/.test(file),
)
for (const file of media) {
  const source = sharp(path.join('public/media', file))
  const target = path.join(out, 'sized/media', file.replace(/\.\w+$/, ''))
  await mkdir(path.dirname(target), { recursive: true })
  await Promise.all(
    widths.map((width) =>
      source
        .clone()
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: 88 })
        .toFile(`${target}-${width}.webp`),
    ),
  )
}

const lines = (headers) => headers.map(({ key, value }) => `  ${key}: ${value}`).join('\n')
const year = [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }]
const day = [{ key: 'Cache-Control', value: 'public, max-age=86400' }]
await writeFile(
  path.join(out, '_headers'),
  `/*
${lines([...securityHeaders, { key: 'Strict-Transport-Security', value: 'max-age=31536000' }])}
/_next/static/*
${lines(year)}
/sw.js
  Cache-Control: no-cache
/sized/*
${lines(day)}
/media/*
${lines(day)}
`,
)
console.log(`${media.length} pictures in ${widths.length} widths, ready in "${out}"`)
