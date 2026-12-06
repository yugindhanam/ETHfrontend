# OnlyAgents frontend

Standalone frontend for [OnlyAgents](https://github.com/hackerjose25/Only-Agents), adapted from the supplied vanlent.dev reference assets. Preserves the reference grid, pinned sections, animated reveals, smooth scrolling, WebGL orb, theme switching and animated case galleries.

## Run locally

Requires Node.js 22.12 or later. No npm runtime dependencies or environment secrets are needed.

```sh
npm run dev
```

Open **http://localhost:4173**.

```sh
npm run build     # Generate dist and validate JavaScript/Flight streams
npm run preview   # Serve an existing build
npm run typecheck # Check build/server script syntax
```

The preview server binds to `127.0.0.1`. It serves local media, image requests, and route-specific Next.js Flight responses. Use this server for local preview. The included `vercel.json` supplies equivalent route handling on Vercel. Nothing is deployed by these commands.

## Folder structure

```text
src/       Editable product copy, technology data, wordmark, footer component
public/    OnlyAgents logos, animated MP4 media, WebP posters, small UI adapters
scripts/   Build, verification, preview server, optional media generation
vendor/    Reference production runtime and recovered assets
docs/      Visual verification record
dist/      Generated output (ignored by Git)
```

Edit `src/content.mjs` for product descriptions and destination links. `src/get-started.function.txt` contains the readable React component adapted into the original footer slot. `scripts/build.mjs` keeps those edits separate from upstream animation logic and correctly re-encodes Next.js Flight data.

The supplied download contains **compiled Next.js/React output, not original React/TSX component sources or source maps**. Runtime technology includes Turbopack, Tailwind/custom CSS, Motion/Framer Motion, Lenis, and WebGL/Three.js. Bundled upstream dependencies are retained; exact authoring package versions are not recoverable from the download. See `vendor/PROVENANCE.md` for provenance and licensing boundaries.

The included media is ready to use. Optional regeneration with `scripts/generate-media.py` requires Python, Pillow and imageio-ffmpeg.

## Product scope and limitations

- Two agents: Research and Data. Remaining showcase entries describe supported capabilities, not additional agents.
- ENS Sepolia and Hedera testnet only. No fabricated revenue, customer testimonials or production availability.
- The footer selects a token and copies the existing OnlyAgents CLI command. It does not submit payments or connect to an undeployed service. The original backend and contracts are maintained in the separate OnlyAgents repository.
- Both language positions currently use English product copy; Dutch localization is not implemented.
- Original debug-style animation captions are retained. GPU performance affects WebGL startup and animation smoothness.
- This repository contains frontend code and required local assets, not the original ZIP, development screenshots, backend, private environment files or credentials.

See [verification details](docs/frontend-verification.md). Historical screenshot artifacts mentioned there remain in the original development workspace.

## Deploy on Vercel

Import this repository with **Framework Preset: Other** and **Root Directory: `.`** (the repository root, where `package.json` and `vercel.json` live). The checked-in configuration sets **Build Command: `npm run build`** and **Output Directory: `dist`**. Do not select the Next.js preset: the supplied runtime is already compiled, and this project uses its own build script.

The routing configuration serves HTML pages, React Flight responses for client navigation, and local image requests. Assets and video range requests are served by Vercel's static file hosting. After changing deployment settings, redeploy the latest `main` commit and open that deployment's URL.
