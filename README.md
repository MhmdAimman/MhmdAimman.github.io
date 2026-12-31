# Mohammed Aimman — The Black Hole Portfolio

An interactive, static portfolio built with Vite, React, TypeScript and Tailwind CSS. It includes two independent project pages, a real-time black hole, a 3D skills explorer, a professional timeline and an email draft form.

![Portfolio preview](public/social-preview.jpg)

## Run locally

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite, normally http://localhost:5173/. For a production preview, run the following commands.

```sh
npm run build
npm run preview
```

The preview listens on http://127.0.0.1:3100/. The production artifact is **dist/**. Serve it over HTTP so module imports and asset URLs work.

## Edit the content

Start in [src/data/portfolio.ts](src/data/portfolio.ts). Edit the profile, email, LinkedIn, GitHub, résumé URL, education, experience, skills and project details there. Review the contact data inherited from the previous portfolio before release. The timeline combines the work and education arrays by `endYear`, with `null` for the current position. The résumé also uses the `resume` section for project details, training and recognition.

- **Portrait** — Put an approved image in `public/` and set `profile.portrait` to its root-relative path. Set `profile.portraitAlt` to match the new image. The current photo is `public/mohammed-aimman.jpg`.
- **Résumé** — A two-page PDF generated from the portfolio facts is included in `public/resume.pdf`. Run `npm run resume` after content changes with Chromium installed, or replace the file with your own PDF. The generator overwrites that path.
- **Contact** — The form validates fields and composes a `mailto:` draft in the visitor’s email app. The visitor sends the message there. The site stores no submissions and needs no credentials. A direct email link and copy control are also available.
- **Projects** — The two routes are `/projects/book-my-cook/` and `/projects/focuslock/`. Their illustrations are HTML/CSS concept mockups. Add approved implementation images using the relevant project's `screenshots` array with `{ src, alt }` entries. Keep planned features, expected outcomes and the proposed security layer labeled until verified. Keep confidential employer and client materials out of the site.
- **Metadata** — Update the HTML files under `src/`, `public/sitemap.xml`, `public/robots.txt`, legacy redirect canonicals and the social preview if the domain or personal details change.

## Scenes and controls

[The fragment shader](src/scene/horizon.frag) renders silver-white gas against a black shadow. The inner streams orbit faster than the outer ones, and the disk slowly changes inclination. Approximate gravitational lensing bends the far side of the disk into bright arcs above and below the shadow. This is an artistic simulation. React Three Fiber drives the shader and orbital particles. Postprocessing adds bloom on the higher quality path. The skills view projects 3D positions to keyboard-accessible buttons using Three.js and Drei. ScrollTrigger, Lenis and Motion handle transitions.

- Drag the scene horizontally to orbit, drag a bright particle to change its path, tap for a ripple, or pinch to zoom. Vertical touch scrolling remains available. Optional touch feedback appears on supported devices.
- Focus the scene and use the arrow keys, plus, minus or Home. The circular reset control restores the default angle and zoom.
- Scene settings offer **Auto**, **Low** and **Still**. Auto adjusts resolution based on frame timing. Small screens use up to 2× pixel density with fewer particles and no postprocessing. The disk flows automatically and the **Flow speed** slider changes its speed between 0.25× and 2×. Still uses original frames captured from the shader and a list of skills. Reduced-motion preferences default to Still. WebGL failure also keeps a readable page available.
- Scenes are imported on demand and stop rendering offscreen or in hidden tabs. The optional sound control synthesizes filtered air locally and starts off.

## Verify

```sh
npm run typecheck
npm run build
npx playwright install --with-deps chromium
npm test
```

Stop any existing preview on port 3100 first. Tests start a separate Vite preview. Set `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` to use an existing Chromium binary. Tests cover gesture calculations, the WebGL scene, fallback and reduced motion, keyboard selection, mobile navigation, layout widths, downloads, the contact draft, project navigation and automated axe checks. Automated tests cannot confirm physical haptics, email delivery or frame rates on a specific device.

## Deploy

The build assumes root-domain hosting. Upload the **contents of dist/** to a static host with directory indexes enabled. Both case studies have their own generated HTML entry point, so no SPA rewrite is required. Legacy section URLs redirect to the matching section.

GitHub Pages can publish the root of `main` directly. Edit the source in `src/` and `public/`. After reviewing the content, set `contentReadiness` to `'ready'` in the data file and run `npm run prepare:pages` followed by `npm test`. Commit the generated root files, project pages and `assets/` alongside the source changes and push to `main`. The preparation command checks release readiness, builds the site and copies the compiled files into the publishing directory. Local builds still work with draft content.

The workflow also builds and tests changes to `main`. If the repository's Pages source is switched to **GitHub Actions**, the workflow deploys the tested `dist/` artifact after checking release readiness.

Space Grotesk and Geist are self-hosted through Fontsource. Their OFL license files are included in `public/`. No Pinterest imagery or third-party project screenshots are bundled.
