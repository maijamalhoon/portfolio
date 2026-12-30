# Jamal Yaqoob

![Illustration of Jamal Yaqoob working at his laptop](src/app/opengraph-image.jpg)

My portfolio brings together business software, personal finance apps, computer vision and 3D games. Each project has a page covering the problem, the implementation and the people it was built for.

## Explore the work

- Switch between the gallery and a compact list of six featured projects. Search the full archive by name or technology. A filtered view such as `/work?category=Mobile&q=Flutter` can be bookmarked or shared.
- Open a screenshot with Enter, change screens with the arrow keys and press Escape to return. Zoom in to read fine print, then drag or use the arrow keys to pan.
- Collect part of a sale in Shop Pro, step through a payroll review in PayPulse or compare print layouts in PhotoPro. The Playground includes a typing challenge and a race start reaction test.

## Run locally

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). The site uses the Next.js App Router, React and TypeScript. Content and fonts are local. There is no database, analytics service or API key to configure.

## Verify a production build

```sh
npm run lint
npm run typecheck
npm run build
npm start
```

With the server running, open another terminal and run the tests.

```sh
npx playwright install chromium
npm test
```

Playwright tests check every project, internal links, image delivery, widths from 320 to 2560 pixels, keyboard and touch interactions, light and dark themes, and accessibility with axe. Set `BASE_URL` to test a different local origin. To test all three engines, install Firefox and WebKit with Playwright and set `CROSS_BROWSER=1` before running the suite.

## Maintain the site

- Edit [profile information](src/data/profile.ts) for the bio, work history, skills, services and contact links. Email opens in the visitor’s own mail app. Demo input and scores stay in the browser.
- The [project catalog](src/data/projects.ts) drives the archive, static project routes and sitemap. [Gallery](src/components/Gallery.tsx) controls the featured selection. [Presentation data](src/data/previews.ts) defines the screen viewer.
- [Global styles](src/app/globals.css) set color, type, spacing, focus and motion. Theme preferences are saved locally. System preferences apply on first visit.
- Use fictional records for demos. The PayPulse illustration shows the workflow without exposing private application screens, code or employee records. See [media sources and credits](MEDIA.md).

## Deployment

Build from the repository root with the Next.js preset. Set `SITE_URL` to a custom HTTPS origin if needed. The [site configuration](src/data/site.ts) otherwise uses Vercel’s production hostname, falling back to localhost for local builds. Canonical links, social previews, the sitemap and robots file use that origin.
