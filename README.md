# brrow

Blank Node + React (Vite) + TypeScript scaffold.

## Development

- Install dependencies: `yarn` or `yarn install`
- Start full dev (client + server): `yarn dev`
- Start client only: `yarn dev:client`
- Start server only (TypeScript): `yarn dev:server`

Note: this project uses ESM (`package.json` includes `"type": "module"`) and TypeScript on the server — Node 18+ is recommended.

## Build / Production

- Build client + server: `yarn build`
- Start built server: `yarn start`

API: `GET /api/health`

---

## Styling — Tailwind configuration 🔧

- Location: `client/tailwind.config.cjs` and `client/src/index.css`.
- Key customizations in `tailwind.config.cjs`:
  - `content` points to `index.html` and `src/**/*` so Tailwind purges unused styles.
  - `darkMode: 'class'` — theme toggling is controlled by adding/removing the `dark` class on `<html>`.
  - `theme.extend` adds:
    - `fontFamily` entries (`Inter` for body, `Poppins` for display/brand).
    - a small `fade-in-up` animation for subtle entrance effects.
- How to use: apply Tailwind utility classes in components (examples already in `client/src`). Theme toggle updates `document.documentElement.classList` so `dark:` utilities work.
- Rebuild CSS (production): `yarn build:client` (Vite + PostCSS + Tailwind produce `dist` files).

## Tests — Vitest + React Testing Library ✅

- Files & config:
  - Vitest config: `client/vitest.config.ts` (root set to `client`, `jsdom` environment).
  - Test setup: `client/src/setupTests.ts` (adds `@testing-library/jest-dom`).
  - Example test: `client/src/components/Health.test.tsx` — verifies `/api/health` UI behaviour.
- Run tests locally:
  - `yarn test` — interactive/dev mode (Vitest)
  - `yarn test:ci` — run once (used by CI)
- CI: `.github/workflows/ci.yml` runs install → build → `yarn test:ci` on push/PR to `main`.

---

## Next steps

- ✅ Extend Tailwind with custom color tokens — added `brand`, `accent`, and `muted` (see `client/tailwind.config.cjs` and examples on the Home page).
- Add accessibility tests (axe + Vitest) — open
- Add end-to-end tests (Playwright) — open
- Deploy demo (Vercel / GitHub Pages) — open

If you'd like, I can implement any of the open items above — tell me which one to do next.
