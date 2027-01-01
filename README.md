# Jamal Yaqoob

![Jamal Yaqoob in large letters above an ink drawing of him at a laptop](src/app/opengraph-image.jpg)

My portfolio: payroll, shop accounts, phone apps, computer vision and a 3D racing game. Every project has a page that says what the problem was, how it works and what it is built with.

## Things to try

- Move the pointer around the portrait on the front page, then press it.
- Pick up a block at the bottom of any page and throw it.
- Collect part of a payment in [Shop Pro](https://iamjamal.com/work/shop-pro), fix a mistake in the books in AQVORA Plus, or add a job to a CV in Precision Studio.
- Search all projects by name, tool or category. A search such as `/work?category=Mobile&q=Flutter` can be shared as a link.
- Download the [CV](https://iamjamal.com/cv). It fits on one sheet of A4.

## Run it

You need Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Then open [localhost:3000](http://localhost:3000). The site uses the Next.js App Router, React and TypeScript with plain CSS. There is no database, no analytics and no key to set up. The falling blocks use matter-js, which loads only when the footer comes near.

## Check it

```sh
npm run lint
npm run typecheck
npm run build
npm start
```

With the server running, open a second terminal:

```sh
npx playwright install chromium
npm test
```

The tests visit every page at widths from 320 to 2560 pixels, follow every internal link, work the demos and the games from the keyboard, and run axe for accessibility. GitHub runs all of this on every push. Set `BASE_URL` to test another address, or `CROSS_BROWSER=1` to add Firefox and WebKit.

## Change it

- [profile.ts](src/data/profile.ts): name, work history and contact links. After a change to the CV, run `npm run build:cloudflare` and `npm run cv` to make its PDF again.
- [projects.ts](src/data/projects.ts): every project. It feeds the list, the pages and the sitemap.
- [cases.ts](src/data/cases.ts): the colour of each project and the steps in "How it works".
- [previews.ts](src/data/previews.ts): the screens. [MEDIA.md](MEDIA.md) says where they come from.
- [stack.ts](src/data/stack.ts): the tools, the languages and the hard parts. A tool goes in only when a project shows it.
- [Demo.tsx](src/components/Demo.tsx): the small working models. All the numbers in them are examples.
- [tools/nexrush.vite.mjs](tools/nexrush.vite.mjs): builds the copy of NEXRUSH that opens on its page. The command is at the top of the file.
- [globals.css](src/app/globals.css): colours, type and motion.

## Deploy it

The site lives on Vercel at [iamjamal.com](https://iamjamal.com). A push to `main` builds it again. `SITE_URL` there is the address of the site, and [site.ts](src/data/site.ts) falls back to the production address. The name itself is looked after at Cloudflare, which only points to Vercel: both records stay on "DNS only".

It left Cloudflare in January 2027, because it often did not open on mobile data in Pakistan. `npm run build:cloudflare` still writes every page and every size of every picture into the folder `out` as plain files, for any host that serves a folder, and [wrangler.jsonc](wrangler.jsonc) keeps a spare copy there without an address.
