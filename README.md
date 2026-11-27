# Ayushman Raj — developer portfolio

Original, MetaMask-inspired portfolio, with a cool ice-blue canvas, teal accents, navy project panels, custom vector artwork, and an AR monogram. No third-party images or proprietary MetaMask artwork are included.

## Open immediately

Open `portfolio.html` in a browser. It is a self-contained HTML snapshot generated from the same component markup and CSS, with the shared TypeScript interactions compiled to JavaScript. It needs no package install, server, CDN, or build. This snapshot is useful as a preview and as a static hosting alternative; changes to source do not automatically update it.

## Develop the React application

Install Node.js 22 LTS or a supported Node version for Vite, then in this folder:

```sh
npm install
npm run dev
```

Open the URL printed by Vite (normally `http://localhost:5173`).

```sh
npm run build
npm run preview
```

The production build is written to `dist/`. Use that directory as the publishing directory on a static host. No routing rewrites are required for the single-page hash navigation. The Vite base is relative to support subdirectory hosting.

## Source layout

- `src/data.ts`: centralized identity, navigation, skills, nine projects, experience, certifications and interests. Add authentic credential links through the optional `url` field.
- `src/App.tsx`: reusable React components for every section and original inline SVG graphics.
- `src/styles.css`: responsive CSS, colors, motion and accessibility rules. Native CSS replaces Tailwind and the animation library to keep dependencies low.
- `src/interactions.ts`: navigation, scroll state, menu, clipboard, contact validation, draft creation and reveals.
- `public/`: AR favicon, Open Graph image, robots policy.
- `portfolio.html`: fully self-contained offline edition.

## Before publishing

1. Confirm you want the supplied email, phone number and location publicly indexed.
2. Set the final production domain. Add an absolute `og:image`, `og:url`, canonical link and sitemap URL in `index.html`; create `public/sitemap.xml` with the real deployed URL and add its URL to `public/robots.txt`. No domain was supplied, so these are intentionally not invented.
3. The form uses browser validation plus an encoded `mailto:` draft. It never claims to send mail. To deliver directly, configure an actual email service or server-side endpoint, add spam protection, and handle real server responses. Do not put credentials in browser code.
4. Confirm the LinkedIn link yourself; automated retrieval was blocked. GitHub project links are retained from the previous version; they were reviewed earlier. The network analyzer demo page showed loading placeholders; no live demo CTA is included because functionality was not verified.
5. Verify credential URLs before adding them. Project previews are explicitly marked as illustrative, not screenshots or live data. The network analyzer README lists alternative tooling; the Flask stack follows the supplied brief and should be checked against the actual implementation. SOC exercises and performance claims have not been independently verified.
6. Run `npm install`, `npm run build`, and verify the built app on the target host. Commit the generated lockfile for reproducible installs.

## QA performed

The standalone edition was exercised using Chromium/Playwright at 1440×1000, 1024×768, 768×1024, 390×844, and 320×700. Each had zero document horizontal overflow, no uncaught JavaScript errors, 8 primary nav links, 9 projects, 10 skill groups, 6 credentials, and valid internal anchor targets. Mobile menu toggling, Escape, link selection, active navigation, back-to-top, invalid and valid contact entries, encoded draft URL (intercepted, not sent), and clipboard feedback were exercised. TypeScript strict checks passed for data and interactions; JSX was transpiled and rendered through an available compatible renderer to generate the static edition. Network restrictions prevented downloading the React/Vite dependencies; the actual React/Vite build and full React type check were not executed here. No performance audit, assistive-technology audit, live deployment, or actual email delivery was performed.

Optional standalone smoke test: `pip install playwright`, `playwright install chromium`, then `python tests/browser_smoke.py`. Set `CHROMIUM_PATH` if using an existing system Chromium.


### V5 design update
Removed the two learning-resource cards. Cool navy, teal, ice-blue and indigo color system, with contrast adjustments throughout. All nine featured projects and social links remain.
