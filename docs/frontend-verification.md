# Frontend verification — 2026-12-06

## Scope

Standalone presentation frontend (originally developed in `Only-Agents/apps/web`), based on the supplied vanlent.dev production assets. Backend, signing, contracts, ENS records and payment services were not modified. No financial transactions were performed. Preview: http://localhost:4173 (loopback only).

## Evidence collected

- Initial repository baseline: `pnpm check` passed formatting, build, lint, typecheck and 108 tests across 13 test files.
- Adapted repository: full `pnpm check` passed after adding the frontend. Final full run passed all 108 tests, formatting, lint, typecheck and builds. The final menu/content adaptation was additionally rebuilt, syntax/Flight-validated, linted and format-checked.
- `npm run build` in this standalone repository includes a generated-JavaScript syntax check and verification of all eight Next Flight streams. This catches corrupted bundled JavaScript and byte-length-framed hydration data before delivery.
- Microsoft Edge/Playwright desktop viewport: 1440×900. Compared live reference and local screenshots at scroll Y = 0, 2100, 8000, 10500, 13500 and 15750. Grid spacing and pinned section placement match the reference at these samples. This is a visual inspection, not a claim of exhaustive pixel equality.
- Desktop section bounds: hero 0–1350, work 1350–6750, capabilities 6750–12150, about 12150–15750, footer 15750–16650.
- Live shader orb and its section-specific transformations render. Project videos play inside the existing mockup/reveal components. Gears, counters, ticker and review/principle carousel retain their upstream motion implementation.
- Theme switch changed the document theme to dark. Project selection switched to the Data Agent. Direct `/work/fairlsd` showed adapted text and animated case gallery with no captured page errors or HTTP errors.
- Returning from the Research Agent case using Back to agents restored `/` and the Explore control, with no captured page errors.
- Client-side Explore navigation returned HTTP 200 `text/x-component` Flight data and displayed the Research Agent case page. Earlier static HTML fallback was replaced with proper route-specific HTML and Flight responses.
- Clipboard tested using real browser clipboard permissions: choosing PACK and clicking Copy command produced `pnpm buy PACK`; success text appeared.
- Mobile viewport: 390×844, touch/mobile emulation. Document width 390, scroll width 390: no horizontal page overflow. Screenshots inspected for hero, work, capabilities, about and footer. Token selection produced `pnpm buy SAUCE`. Mobile page run captured no page/HTTP errors.
- Original archive remains unchanged; recovered files and generated media are separate.

## Local test artifacts

The workspace's sibling `frontend/scripts/browser/` directory contains Playwright scripts, and `frontend/artifacts/screenshots/{reference,local}/` contains PNG evidence, including `compare.cjs`, `scroll-test.cjs`, `mobile.cjs`, `case.cjs`, `navigation.cjs`, `final-interactions.cjs`, `reference-*.png`, `local-*.png`, `mobile-*.png`, `case-direct.png` and `footer-verified.png`. Text reports are in `frontend/artifacts/reports/`; extracted reference inspection files are in `frontend/analysis/`. These are development artifacts, not screenshots used to implement the UI. Playwright is installed under `frontend/tools`; Edge was already installed. Some earlier scripts record failures found during development; their existence alone is not proof of final success.

## Intentional differences and limitations

- OnlyAgents text, branding, links and abstract animated media replace personal portfolio content. Testimonials became documented principles; counters became two agents, four tokens and two test networks.
- The original contact form slot now provides token selection and CLI setup guidance. This frontend does not implement wallet checkout or connect to an undeployed production API.
- Both language positions currently use English OnlyAgents content. Dutch localization remains unimplemented.
- The archive contains compiled Next.js output, not original React/TSX sources or source maps. The implementation preserves the real animation runtime with a readable build adapter and separated content; it does not claim to recover the author's component source.
- Debug-style transform/clip captions visible on the reference were deliberately retained.
- Full timing equality across GPUs, all screen sizes, accessibility modes and every interaction has not been proven. Software rendering can significantly delay startup during automated testing.
- Static hosting must support the supplied image and Flight-route behavior; use the included preview server locally. No public deployment was performed.

See the root `README.md` for setup and content-editing instructions.

Final mobile-menu check: opened the menu at 390�844, selected About, and observed scrollY 3551 at the About section; no captured browser errors. The last screenshot showed a wrapped Get started label; it was shortened to Start in the final build. Menu copy now reads Agents / Capabilities / About / Start, and contact labels read Project status / Source code. Interactive overlay containers are no longer hidden from accessibility APIs. Original archive SHA-256: `57B587AB7BFFD7EF728724FF52E135D36DF031D880ADEB2CB5E1D1FF6565869D`.
