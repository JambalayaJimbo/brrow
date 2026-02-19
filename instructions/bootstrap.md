# brrow — bootstrap (for agents)

A concise, technical onboarding for future agents working on this SPA + Express template. Focus: architecture, conventions, testing, CI protections, and component patterns (Radix + Tailwind). Use this as the canonical reference for changes, tests, and automated contributions.

---

## Quick facts

- Purpose: minimal, modern SPA template (React + Vite + TypeScript) with an Express API **and** strong testing + accessibility checks.
- Where to run: development via `yarn dev` (client + server concurrently). Production: `yarn build` then `node server/dist/index.js`.
- Primary goals: composable UI primitives (Radix), predictable Tailwind tokens, robust unit + a11y tests, CI guards against regressions.

---

## Quick start (commands)

- Install deps: `yarn`
- Start both dev servers: `yarn dev`
- Client only: `yarn dev:client` (Vite)
- Server only: `yarn dev:server` (ts-node-dev)
- Build (client + server): `yarn build`
- Preview client build: `yarn preview:client`
- Run production server: `node server/dist/index.js`
- Run unit tests: `yarn test`
- Run CI-style tests (single run): `yarn test:ci`

---

## Project layout (high level)

- client/
  - src/ — React app, components, pages, tests
  - index.html, index.css — Tailwind entry
  - vite.config.ts, tailwind.config.cjs
- server/
  - src/index.ts — Express (TS, ESM), serves /api and built SPA
- .github/workflows/ci.yml — CI (build + test + CSS guard)
- package.json — scripts for dev/build/test/start

See `client/src` for component/test patterns and `server/src` for server routing.

---

## Key technologies

- Frontend: React (TS) + Vite
- Styling: Tailwind CSS (v4) with custom color tokens
- UI primitives: Radix UI (Dialog, Dropdown, NavigationMenu, Toast)
- Server: Express (TypeScript, ESM)
- Testing: Vitest + @testing-library/react + jest-axe (accessibility)
- CI: GitHub Actions (build + test + CSS assertions)

---

## Important implementation details & patterns

- Tailwind token set: `brand`, `accent`, `muted` defined in `client/tailwind.config.cjs`.
  - Use classes like `bg-brand-600`, `text-accent-600`, `bg-muted-700`.
  - A small plugin currently emits a minimal set of utilities to guard against scanner misses.
  - CI includes a grep assertion to ensure these selectors exist in compiled CSS.

- Radix + composition rules:
  - Use `asChild` to let Radix primitives use your `Link`/`Button` components.
  - Any interactive component that may be passed into `asChild` MUST forward its ref (`React.forwardRef`). Examples: `Button`, `Logo`.
  - Keep native semantics (use `<button>` for actions) so accessibility remains correct.

- Server is ESM+TS
  - `server/src/index.ts` uses `fileURLToPath(import.meta.url)` to obtain __dirname equivalents.
  - Dev server: `ts-node-dev -P server/tsconfig.json server/src/index.ts` (script `dev:server`).

- Vite dev proxy
  - Vite is configured to proxy `/api` requests to the Express server during development (see `client/vite.config.ts`).

---

## Testing — implemented (detailed) ✅

This repository emphasizes unit + accessibility tests. Follow these conventions for all new UI work.

What is already implemented
- Test runner: **Vitest** (`client/vitest.config.ts`) — test environment: `jsdom`.
- Testing utilities: `@testing-library/react`, `@testing-library/jest-dom`.
- Accessibility: **jest-axe** integrated into `client/src/setupTests.ts` and used for smoke/a11y tests.
- Test files pattern: `client/src/**/*.test.{ts,tsx}`.
- CI runs tests with `yarn test:ci`.

Accessibility tests
- Files: see `client/src/accessibility.test.tsx` for examples.
- Pattern: render component, perform any interactions, then call `axe(container)` and assert `expect(results).toHaveNoViolations()`.
- Keep tests focused (smoke checks for a11y violations on components and small page fragments).

Unit / component tests
- Use `render()` + `screen` + `userEvent` to exercise interactive behavior.
- Prefer testing public behavior and accessibility attributes over internal implementation.
- Example unit test (routing + nav): `App.test.tsx` uses `MemoryRouter` to validate client-side routing.

CI-level protections
- CI workflow builds the client and server, then runs unit + a11y tests.
- Additional guard: the CI workflow asserts compiled CSS contains critical theme selectors with:
  - grep -E '\\.(bg-brand-600|text-accent-600|bg-muted-700)' client/dist/assets/*.css
- This prevents Tailwind tokenizer regressions from slipping into main.

How to write new tests (recommended checklist)
1. Write a unit test that asserts the component renders and basic interactions work.
2. Add a small a11y smoke test using `jest-axe` for the same component.
3. Run `yarn test` locally and ensure `yarn test:ci` would pass.
4. Add tests for edge-cases (error states, keyboard-only navigation) when relevant.

Suggested additions
- Add Playwright E2E (recommended next step) for user flows.
- Add coverage thresholds and fail CI if thresholds drop.

---

## Example snippets

Accessibility smoke test (pattern used in repo):

```tsx
import { render, screen } from '@testing-library/react';
import { axe } from 'jest-axe';

const { container } = render(<MyComponent />);
expect(await axe(container)).toHaveNoViolations();
```

Button component forwarding refs (pattern):

```tsx
const Button = React.forwardRef<HTMLButtonElement, Props>(function Button(props, ref) {
  return <button ref={ref} {...props} />;
});
```

CI CSS guard (in `.github/workflows/ci.yml`):

```bash
# verify Tailwind generated the custom token utilities we rely on
grep -E '\.(bg-brand-600|text-accent-600|bg-muted-700)' client/dist/assets/*.css || (echo "Compiled CSS missing required theme selectors" && exit 1)
```

---

## Conventions for contributors / agents

- Component placement: `client/src/components/` for shared UI primitives; `client/src/pages/` for route-level pages.
- Tests: colocate `*.test.tsx` next to the component.
- Accessibility: every interactive component should have at least one a11y smoke test.
- Styling: prefer Tailwind token classes (do not inline color hex values). If you add new tokens, modify `client/tailwind.config.cjs`.
- Radix integration: implement `asChild` + forward refs on custom interactive components.

---

## CI / PR checklist (must pass before merge)

1. yarn build (client + server)
2. unit tests (`yarn test:ci`) — all passing
3. accessibility smoke tests — no violations
4. CSS token check (CI grep) — selectors present
5. Linting / formatting (run ESLint / Prettier locally)
6. Optional: run E2E / Playwright if the PR touches end-to-end flows

---

## Troubleshooting / gotchas

- Tailwind scanner can miss tokens generated dynamically — plugin + explicit utilities are present as a safeguard. If you change token names, update both `tailwind.config.cjs` and the CI CSS assertions.
- ESM server: `__dirname` is not available — use `fileURLToPath(import.meta.url)`.
- `ts-node-dev` must be invoked with the server `tsconfig` (`-P server/tsconfig.json`) to match module settings.
- When composing Radix primitives, ensure components forward refs so `asChild` works correctly.

---

## Recommended next work items (priority)

1. Add Playwright E2E tests for core flows (navigation, theme toggle, dialog) — high priority.
2. Add CI accessibility step (axe CLI) to run a11y checks independently in CI.
3. Add coverage thresholds to Vitest + CI.
4. Remove the Tailwind plugin fallback once token scanner is 100% reliable and CI guard exists.

---

## Changelog — major work already implemented

- Full client + server scaffold (TypeScript, Vite, Express) ✔️
- Tailwind + custom color tokens + theme toggle ✔️
- Radix UI primitives wired and `Button`/`Logo` updated to forward refs ✔️
- Vitest unit tests + jest-axe accessibility smoke tests ✔️
- CI workflow with build/test and compiled-CSS guard ✔️

---

## Contact / handoff notes for agents

- Keep tests and accessibility as first-class features.
- Follow component patterns: forward refs, preserve native semantics, single responsibility.
- If you change Tailwind tokens or component APIs, update tests + CI guards immediately.

---

License: MIT
