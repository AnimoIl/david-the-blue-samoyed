# David — The Blue Samoyed

**David’s Cozy Corner** is a Vietnamese, single-page fursona scrapbook: soft paper, blue clouds, snacks, a record shelf, movie nights, memories and virtual hugs. The site runs entirely in the browser. There is no backend, analytics, authentication, audio autoplay, database or required API key.

Built with React, Vite, JavaScript/JSX, Tailwind CSS v4, Motion for React (`motion/react`), Lucide React, original decorative SVGs and self-hosted Fredoka, Nunito and Caveat fonts. Nunito includes its Vietnamese font subset. Exact dependencies are recorded in `package.json` and `package-lock.json`.

## Run locally

Install Node.js **22.12 or newer** (Node 22 or 24 LTS) and npm. In Windows PowerShell:

```powershell
cd C:\Coding\david-the-blue-samoyed
npm.cmd ci
npm.cmd run dev
```

Open the local URL printed by Vite. `npm.cmd` avoids PowerShell execution-policy errors for `npm.ps1`; it does not require changing your execution policy. On macOS/Linux, use `npm` instead of `npm.cmd`.

```powershell
npm.cmd run build
npm.cmd run preview
```

`dist/` contains the production website. Preview uses the production repository subpath, normally `http://127.0.0.1:4173/david-the-blue-samoyed/`. Development uses `/`.

## Project structure

```text
.github/workflows/deploy.yml     Official GitHub Pages deployment
public/favicon.svg              Original paw favicon
public/images/david/            Owner-supplied character artwork
public/images/gallery/          Owner-supplied gallery artwork
public/images/music/            Optional approved music images
src/components/                 Layout, character, decorations, music, UI
src/sections/                   All seven page sections
src/data/                      Editable content and image configuration
src/hooks/                     Theme, reduced motion, safe local storage
src/lib/assets.js               Base-aware asset paths and safe external URLs
src/styles/globals.css          Design tokens, Tailwind, layouts, animation
src/App.jsx                     Page composition and character interactions
tests/experience.spec.js        Real browser interaction/accessibility checks
vite.config.js                 Production base and optional static SEO tags
```

## Edit David’s information

Edit `src/data/character.js` for branding, hero copy, profile, owner introduction, friendly messages, contact notes and navigation. Main copy is Vietnamese with short English headings. The owner and fursona are presented separately. No age, birthday or other unsupplied personal information has been added.

Snack and movie content live in `src/data/food.js` and `src/data/movies.js`. Decorative phrases are playful labels, not real certifications. UI and section copy are kept alongside their corresponding data.

## English / Vietnamese

Use the **VI / EN** buttons in the navigation bar, on desktop or mobile. Vietnamese is the default. A selected language is stored locally as `david-language`; the page still switches normally if browser storage is blocked. Changing language preserves the current theme, scroll position, gallery category and affection counter. Speech bubbles and clipboard messages also update to the selected language.

Translation overrides live in `src/data/locales/vi.js` and `src/data/locales/en.js`. Shared images, artist identities, gallery category values and social accounts remain in the original `src/data/` files. Food and artist translations match their stable `id`, so reordering does not attach a translation to the wrong item. Update both languages when adding copy. David’s official branding, signature greeting and proper names retain their spelling.

The document’s language, title, description and social metadata follow the selected language in the browser. Static crawlers receive the default HTML metadata. For gallery `title`, `alt` and `description`, either keep an existing string or provide `{ vi: 'Nội dung tiếng Việt', en: 'English text' }`. Missing localized captions fall back to the other available language; artist credits are preserved as supplied. Keep `category` as its existing English identifier so filtering works in both languages.

## Add official David artwork

Place approved files at:

```text
public/images/david/hero.png
public/images/david/hero-sleepy.png
public/images/david/profile.png
public/images/david/reference.png
```

The hero and profile appear automatically. `hero-sleepy.png` is a separate owner-provided image shown in **night mode**; switching to **day mode** restores `hero.png`. The navigation’s moon/sun button controls both theme and sleep together. The reference file is reserved for adding to the gallery. If you use WebP, JPEG or supplied SVG instead, update `character.images` (`hero`, `sleepyHero`, etc.) in `src/data/character.js`. Paths are relative to `public/`, without a starting slash. Update `imageAlt` and `sleepyImageAlt` to describe the supplied artwork; English alt text is in `src/data/locales/en.js`. Missing main files display neutral paw placeholders; no replacement character artwork is generated.

The sleepy image loads and decodes before a gentle crossfade and slight slide. The artwork frame stays the same size. Slow downloads keep the current image visible; missing sleepy artwork keeps the regular hero and displays a short coming-soon caption. Rapid toggles cannot let a late download override the awake state. Reduced-motion users get an immediate image switch. The supplied image files are displayed unchanged.

Images use `object-fit: contain` and preserve their full composition. The hero animates its container only. Noncritical images load lazily. The gallery credits below also apply to reference sheets.

## Add gallery images and artist credits

Put images in `public/images/gallery/`, then add entries to `src/data/gallery.js`:

```javascript
export const gallery = [
  {
    id: 'reference-sheet',
    title: 'Reference Sheet',
    category: 'Reference Sheet',
    image: 'images/david/reference.png',
    alt: 'Write an accurate description of the supplied reference sheet here.',
    description: '',
    artistName: '', // Fill with the artist’s actual preferred credit.
    artistUrl: '',  // Optional actual portfolio URL, including https://.
  },
]
```

Replace the example alt text before publishing. Supported categories: `Reference Sheet`, `Full Body`, `Headshots`, `Commissions`, `Stickers`, `Other Artwork`. IDs must be unique. Credits appear on both the gallery card and lightbox. Portfolio links open in a new tab. Leave unknown credit fields empty; never invent them.

Filters work with the supplied entries. Open images with a click or Enter. The native modal traps focus; left/right arrows navigate the current filtered collection, Escape closes, and focus returns to the original image button. Missing files have a readable fallback.

## Update music and photocards

Edit `src/data/music.js`:

- `artists`: EXO, NCT, Produce Pandas and Taylor Swift record sleeves.
- `biases`: Sehun, Kai, Jaehyun, Mark, Johnny, Jeno and KARINA. Array order is display order, not a ranking.
- `image`: optional custom image path such as `images/music/your-file.webp`; takes priority over the included logo. Missing images use the typographic fallback.
- `logo`: downloaded artist logo in `public/images/music/`, used when no custom `image` is set. The EXO, NCT, Produce Pandas and Taylor Swift logos are included, with their original sources recorded in [`public/images/music/SOURCES.md`](public/images/music/SOURCES.md). Their colors and proportions are preserved; missing files fall back to the typographic sleeves.
- `logoSource`: the public artist website from which the logo was obtained.
- `group`: optional accurate group label for a bias, if desired.
- `links`: optional real external music links, e.g. `{ label: 'My playlist', url: 'https://…' }`.
- `swiftText` and section copy: editable Vietnamese introduction.

The vinyl is decorative. It has no pretend playback controls. No songs, albums, lyrics, artist photos or concert experiences are invented or fetched. Photocards scroll horizontally with touch, a focused keyboard-scroll region, or the adjacent chevron buttons.

## Update social links

Edit `src/data/socials.js`. Facebook and Instagram entries are ready for your actual profile URLs. Empty URLs stay hidden, so the site never links to an invented account. Configured links display their platform icon and open in a new tab.

```javascript
export const socials = [
  // Add only your actual accounts:
  // { id: 'facebook', label: 'Facebook', url: 'https://your-real-url' },
  // { id: 'instagram', label: 'Instagram', url: 'https://your-real-url' },
  // { id: 'discord', label: 'Discord', username: 'your.actual.username' },
  // { id: 'other', label: 'Other platform', url: 'https://your-real-url' },
]
```

Discord copies the configured username on HTTPS or localhost. If clipboard access is blocked, the username stays visible and selectable. Only HTTP/HTTPS external links are rendered. Do not commit secrets or private contact details.

## Themes, animation and affection

The moon/sun button switches day/night mode and David’s sleep state together. At night, David uses the sleepy image, shows Zzz and pauses decorative loops; daytime restores the regular image and movement. The saved theme and live operating-system preference control this same sleep state, including after reload. `localStorage` stores only `david-theme`, the `david-language` preference and the local `david-affection` belly-rub count. The nearby reset button clears the affection count. This is a device-local counter, not a global visitor total. Blocked storage does not break the interactions.

Pet the artwork/placeholder for a message and hearts, squish David’s cheeks in day mode, give him a belly rub in night mode, or send a virtual hug in the contact section. The affection button’s label and reply follow the theme and selected language; both actions increase the same local affection counter. The hero has no separate hug or sleepy buttons. Use the navigation’s moon/sun button for the sleepy artwork and theme transition. All decorative movement respects `prefers-reduced-motion`. Mobile screens reduce decoration.

## Colors and typography

Edit `:root` in `src/styles/globals.css` for semantic day tokens and `[data-theme='night']` for night tokens. Tailwind’s `@theme` contains reusable `samoyed`, `vanilla`, `coral`, `candy`, `mint`, `midnight`, `font-heading` and `font-body` tokens. Keep navy on pastel buttons and check contrast in both themes. Fredoka handles playful headings, Nunito body copy, and Caveat short English notes. Fonts are served locally with the build.

## GitHub Pages deployment

The repository is prepared for GitHub Pages; the implementation does not enable hosting or push changes on your behalf.

1. Commit and push the project to the repository’s `main` branch.
2. Open **Settings → Pages** in the GitHub repository.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Leave **Custom domain** empty unless you own and configure a valid domain. The repository name is not a domain.
5. Open **Actions → Deploy David’s Cozy Corner** and run or rerun the workflow.
6. Use the URL returned by the deployment job and shown in Settings → Pages.

The URL format is `https://USERNAME.github.io/david-the-blue-samoyed/`; this is an expected format, not a claim that the site is already live. `.github/workflows/deploy.yml` uses official checkout, setup-node, configure-pages, upload-pages-artifact and deploy-pages actions, `npm ci`, Node 22, minimum Pages permissions and serialized deployment concurrency. It triggers on pushes to `main` and manual dispatch.

### Configure the production base

The default is `/david-the-blue-samoyed/`. For another repository name, set the **Actions repository variable** `VITE_BASE_PATH` to `/your-repository-name/`. For a user/organization root site or a configured custom domain, use `/`. Never change public asset references to hardcoded root paths; `assetUrl()` uses `import.meta.env.BASE_URL`. Vite resolves bundled fonts, JavaScript and CSS under that same base.

For a local custom build:

```powershell
$env:VITE_BASE_PATH = '/your-repository-name/'
npm.cmd run build
Remove-Item Env:VITE_BASE_PATH
```

Optionally copy `.env.example` to `.env.local` and edit the values. After deployment, configure the repository variable `VITE_SITE_URL` with the actual canonical URL and `VITE_SOCIAL_IMAGE` with an absolute HTTPS URL to an owner-approved social preview. These tags are inserted into the built HTML for crawlers. Leave them empty until real URLs are available. Rebuild/redeploy after any change. Public `VITE_` values must never contain secrets.

## Verification

```powershell
npm.cmd run build
npm.cmd test
npm.cmd run verify:production
```

Browser checks use installed Microsoft Edge via Playwright, including 320px, 390px, 768px and 1440px widths, real interactions, missing/blocked data, both theme contrast scans and gallery/artwork fixtures. Fixture images and credits exist **only inside the test’s intercepted responses**, never in production data. For another computer, install Edge or change `channel` in `playwright.config.js` and `scripts/verify-production.mjs` to your installed browser. For Playwright’s Chromium, remove `channel` and run `npx.cmd playwright install chromium` once. Browser tests start and stop their own dev server. `verify:production` checks the built repository subpath, bundles, all font URLs and favicon, then writes desktop/mobile/night screenshots into the ignored `artifacts/` folder. It starts and closes its own static server.

## Troubleshooting

| Symptom | What to check |
| --- | --- |
| Blank GitHub Pages page | Check Actions for a successful build and deployment. Select GitHub Actions as the Pages source. Open the full repository URL, including its subpath. |
| JavaScript/CSS 404 or incorrect base | Match `VITE_BASE_PATH` to the repository path, including both slashes. Redeploy; clear stale cache. Use `/` only for a root site or valid custom domain. |
| Missing images | File names are case-sensitive on GitHub Pages. Confirm files are committed in `public/images/`, data paths omit `public/` and the initial slash, and `assetUrl()` is used. Placeholders are expected before artwork is supplied. |
| `configure-pages` returns 404 | Enable Pages in Settings → Pages and select GitHub Actions. Confirm repository access, Pages availability for the repository’s visibility/plan, and the workflow permissions. Rerun the workflow. This project does not use credentials to enable Pages automatically. |
| Invalid custom domain | Remove the repository name from the Custom domain field. Leave it empty for the normal GitHub URL. Use a real domain only after ownership/DNS configuration. Remove an accidentally committed `CNAME` file if necessary. |
| PowerShell says `npm.ps1` is blocked | Use `npm.cmd` and `npx.cmd` as shown above. |
| `npm ci` fails after dependency edits | Run `npm.cmd install` locally, commit the updated lockfile with `package.json`, then retry. |
| Theme/counter does not persist | The browser may block storage. The current session still works. |
| Social preview has no image | Configure a real `VITE_SOCIAL_IMAGE`, rebuild and redeploy; social services may cache previews. |

## Artwork and artist respect

Only display owner-provided artwork under the artist’s agreed usage terms. Keep signatures and watermarks, provide real artist credits, and obtain permission before using artist/album photos or preview images. Do not send commissioned art to external AI services, use it for training, recreate it with image generation, vectorize it, extend it, remove backgrounds, or alter its pixels. This project includes only simple original decorative SVGs and neutral placeholders. Keep unoptimized originals separately; ask the artist for an approved web-ready export if needed.

## Remaining owner setup

Supply official artwork, actual artist credits, optional approved artist images, actual social accounts and optional music links. Enable GitHub Pages and publish when ready. No external services or credentials are needed for local use.
