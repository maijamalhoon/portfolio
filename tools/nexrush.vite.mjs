// Builds the copy of NEXRUSH that opens on /work/nexrush. Run it from a checkout of the game:
//   npx vite build --config ../portfolio/tools/nexrush.vite.mjs
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'

const game = createRequire(process.cwd() + '/')
const { default: react } = await import(game.resolve('@vitejs/plugin-react'))
const here = (path) => fileURLToPath(new URL(path, import.meta.url))

const config = {
  base: '/play/nexrush/',
  plugins: [
    react(),
    {
      name: 'fit-the-portfolio',
      transformIndexHtml: () => [
        { tag: 'meta', attrs: { name: 'robots', content: 'noindex' }, injectTo: 'head' },
        {
          tag: 'style',
          children: readFileSync(here('nexrush.css'), 'utf8'),
          injectTo: 'body',
        },
      ],
    },
  ],
  build: {
    target: 'es2022',
    outDir: here('../public/play/nexrush'),
    emptyOutDir: true,
    chunkSizeWarningLimit: 1500,
  },
}

export default config
