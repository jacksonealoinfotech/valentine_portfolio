# Valentine Starry — Portfolio

React 19 · Vite 8 · TypeScript 7 · React Router 8 · Axios · CSS Modules · oxlint

```bash
cp .env.example .env.local   # then fill in values
npm install
npm run dev      # http://localhost:5173
npm run lint     # oxlint
npm run build    # type-check + production build
```

## Architecture

Feature-based. Code that belongs to one feature lives in `src/features/<feature>`;
code shared by two or more features is promoted to the top-level shared folders.

```
src/
├── app/                 # App shell — wiring only, no business logic
│   ├── router/          # createBrowserRouter + route table (lazy pages)
│   ├── providers/       # AppProviders: the one place global providers are composed
│   └── layouts/         # Route-level layouts (RootLayout: Suspense + ScrollRestoration)
├── assets/              # Bundled static files (images/, icons/, fonts/) — imported from code
├── components/
│   ├── ui/              # Design-system primitives (Container, PillLink, Tag, Reveal, Icons, ProgressBar…)
│   ├── common/          # App-aware shared pieces (PageHeader, PageLoader, RouteError)
│   └── layouts/         # Site chrome used by RootLayout (SiteHeader, SiteFooter)
├── contexts/            # Global state via Context (intro: has the splash finished?)
├── features/
│   ├── splash/          # Intro loader + SplashGate
│   ├── home/            # Hero, FeaturedWork, HomePage
│   ├── projects/        # data/ (projects + caseStudies/), cards, ProjectsPage, case-study template
│   ├── gallery/         # Graphics gallery: hero, 3D Coverflow carousel, ShowcasePanels
│   ├── about/ · contact/ · testimonials/   # placeholder pages until designed
├── hooks/               # Shared hooks (useAsync, useInView, useLockBodyScroll, useFontsReady…)
├── services/
│   ├── api/             # Axios instance (`http`), ApiError normalisation
│   └── interceptors/    # Request / response interceptors
├── config/              # env.ts — the only reader of import.meta.env
├── constants/           # Static content & route paths
├── utils/               # Pure functions (cn, clamp, easing)
├── styles/              # tokens.css (design tokens) + global.css (reset/base)
├── App.tsx
└── main.tsx
```

Folders such as `features/*/services`, `features/*/validations` or an
`auth` feature are **added when first needed**, not pre-created empty.

## Conventions

**Files & naming**
- Components: `PascalCase/` folder → `Component.tsx` + `Component.module.css` + `index.ts`.
- Hooks: `useThing.ts`. Utils/services: `camelCase.ts`. Constants: `UPPER_SNAKE` objects with `as const`.
- Route pages are `default` exports (for `lazy`); everything else uses named exports.

**Imports**
- Use the `@/` alias for cross-folder imports; relative imports only inside the same feature.
- Import a feature only through its `index.ts` (`@/features/splash`), never its internals.
- A feature may use another feature only via its public `index.ts` (e.g. home → `@/features/projects`); no cycles (`import/no-cycle` is enforced). Code needed by several features moves up to `components/`, `hooks/`, `utils/`.
- `import type` for type-only imports (enforced by lint).

**Components**
- Function components + hooks. Keep logic in hooks (`useSplashSequence`) and render in presentational components.
- Configure via props; one responsibility per component; aim for < ~150 lines.

**Styling**
- CSS Modules per component. Raw colours / sizes live **only** in `src/styles/tokens.css`; modules use `var(--token)`.
- Mobile-first breakpoints: `< 640px` mobile, `640–1023px` tablet, `≥ 1024px` desktop.
- Respect `prefers-reduced-motion` (handled globally and in `usePrefersReducedMotion`).

**Data & state**
- UI never calls Axios directly: `features/<x>/services/*.ts` call `http.get/post…` from `@/services/api`.
- All failures surface as `ApiError`; use `useAsync` to get `idle | loading | success | error` states and render each one.
- Local state first; lift to Context only when several distant components need it; add a state library only if Context stops scaling.

**Environment**
- Only `VITE_*` vars reach the browser — never put secrets in them.
- Committed: `.env.example`, `.env.development`, `.env.production` (non-secret defaults). Real values: `*.local` (git-ignored).
- Add new vars to `.env.example`, `src/vite-env.d.ts` and `src/config/env.ts`.

## Routes

| Path | Page |
| --- | --- |
| `/` | Home |
| `/projects` | All projects |
| `/projects/:slug` | Case study (Dream Cups, Hello, MT); gallery-type projects redirect to `/gallery`; unknown → 404 |
| `/gallery` | Graphics gallery (square-grid background via route `handle`) |
| `/gallery/:collection` | Collection screens: `more-designs`, `magazine`, `dream-cups-poster` (data in `features/gallery/data/collections.ts`) |
| `/about` | About / resume: hero, experience timeline, The Stack, competencies, education |
| `/contact` | Let's Connect: contact cards, digital presence links |
| `/testimonials` | Client testimonials + freelance gig feedback |
| `*` | 404 inside the site layout |

## Adding a feature (checklist)

1. `src/features/<name>/{components,pages,hooks,services}` — only the folders you need.
2. API calls in `services/<name>Service.ts` using `http`.
3. Page as a default export in `pages/`.
4. Register the route in `src/app/router/routes.tsx` with `lazy`, path in `src/constants/routes.ts`.
5. Export the feature's public API from `index.ts`.

## App flow

Splash → Home → other screens. With `APP_CONFIG.landOnHomeAfterSplash` (`src/config/app.ts`)
set to `true`, a fresh load on any URL plays the splash and then shows Home. Set it to `false`
to let deep links (e.g. a shared case-study URL) open directly after the splash.

Social links (LinkedIn, Instagram, Resume) live in `SITE.social` (`src/constants/site.ts`);
empty values show as "Coming soon" on the Contact page.

## Case studies

Each case study is pure data in `src/features/projects/data/caseStudies/*.ts`, rendered by
`CaseStudyView`. Sections are typed (`caseStudyTypes.ts`): `discovery`, `list`, `compare`,
`banner`, `screens`, `metric`, `testimonials`. To add a case study: write a new data file,
register it in `caseStudies/index.ts`, and add the project (with `detail: 'caseStudy'`) to `projects.ts`.

## Motion system

`src/styles/motion.css` + the `useReveal()` hook. Put `is-revealed` on a container when it's in
view and mark children `data-reveal="up|left|right|fade|pop|rise|draw|draw-y|wipe|wipe-up|write"`,
staggering with `style={{ '--d': '120ms' }}`. Everything respects `prefers-reduced-motion`.

## Project images

Case-study images render through `<Media>` (`src/components/ui/Media`). Without a `src`
it shows a tinted placeholder, so the layout is final before the artwork is.

1. Add the file to `src/assets/images/projects/` (e.g. `dream-cups.jpg`).
2. In `src/features/projects/data/projects.ts`: `import dreamCups from '@/assets/images/projects/dream-cups.jpg'`
3. Set `src: dreamCups` on that project's `caseStudy.media` item. Keep the `alt` text meaningful.

Case-study and gallery images work the same way: set `src` on the media item in
`data/caseStudies/*.ts` or `features/gallery/data/gallery.ts`.

Banner slots are ~2.8:1 (export ≈ 2400×860); Graphics Design tiles are ~1.38:1 (≈ 1100×800).

## Fonts

The signature uses **Corinthia** (Google Fonts) as a stand-in. To use the licensed brand
script: drop the `.woff2` into `src/assets/fonts/`, declare an `@font-face` in
`src/styles/global.css`, update `--font-script` in `tokens.css`, and update
`SPLASH_CONFIG.criticalFonts`.
# valentine_portfolio
