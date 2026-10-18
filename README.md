# A little world of our own

Static Astro + TypeScript + Tailwind website for **mc.ashrafsyhmie.my**, built from the supplied Stitch screenshot, design guide, and exported HTML. The original reference folder and ZIP are preserved. Native browser interactions keep this page lightweight; React is not needed.

## Local development

Use Node 22.12+ (Node 24 recommended).

```sh
npm ci
npm run dev
```

## Content to finalize

- `src/data/server.ts`: name, logo, address, edition, version, modpack, game mode, description, capacity, demo/unavailable status, rules, and joining instructions. Heartwood SMP is the **working name from Stitch**.
- `src/data/status.ts`: the status provider. Demo mode is explicitly labeled everywhere; unavailable mode displays no invented player count. A future live API should validate responses and handle timeouts before supplying this model.
- `src/data/gallery.ts`: image paths, categories, titles, captions, and accessible descriptions.
- `public/images/`: locally hosted, WebP-optimized copies of your downloaded Stitch PNGs at their original 1376 × 768 resolution. The source `screen.png` files remain in the four descriptive folders under `public/`: peaceful survival → `cottage.webp`, vibrant biomes → `valley.webp`, deep cave → `cavern.webp`, golden sunset → `lookout.webp`. After replacing a source PNG, regenerate its WebP copy; the website uses the optimized copies. These are design previews, not claimed screenshots of the actual server. Update the hero in `Hero.astro`, about image in `About.astro`, and Open Graph image in `BaseLayout.astro` if their filenames change.
- `public/favicon.svg`: replaceable tree favicon.
- `src/styles/global.css`: reference colors, fonts, layout, and responsive styling. Fonts are self-hosted through Fontsource.

The placeholder charter and Java-oriented joining steps should be reviewed once the server setup is finalized. No mod compatibility, whitelist, backup, or cross-play promises are implied.

## Checks

```sh
npm run format:check
npm run check
npm run build
npx playwright install chromium
npm test
```

Playwright covers desktop/mobile layouts, images, links, clipboard success/failure, gallery filtering/lightbox/keyboard focus, FAQ, and navigation. `npm run check` performs Astro and TypeScript diagnostics; there is no separate ESLint setup.

## Deployment

- GitHub: https://github.com/ashrafsyhmie/minecraft-website
- Production website: https://mc.ashrafsyhmie.my
- Vercel fallback: https://minecraft-website-ecru.vercel.app
- Vercel project: `minecraft-website`, connected to the GitHub repository. Pushes to `main` trigger production deployments.
- Framework: **Astro**, project root `.`, build command `npm run build`, output directory `dist`. No environment variables or server adapter are required.
- Cloudflare: DNS-only CNAME `mc` → `669268ca68f7ecbd.vercel-dns-017.com`. Vercel handles HTTPS. The canonical URL is configured in `astro.config.mjs`.

**Minecraft connection:** this hostname currently points to the website. No game-server DNS records existed when the website was deployed. Once the game server is ready, configure a Java Minecraft SRV record pointing to its actual host and port if players should use this same address. Website hosting does not host the Minecraft game server.

Configuration updates require a rebuild. The site has no backend, credentials, database, or external community links.
