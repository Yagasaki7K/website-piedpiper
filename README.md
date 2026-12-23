# Pied Piper

> Making the world a better place through compression.

An open-source landing page for **Pied Piper**, the fictional compression company from HBO's *Silicon Valley*. It recreates the classic startup pitch — middle-out compression, a Weissman score of 5.2, a few confident pivots, and the team that built it all from a house in Palo Alto — as a fast, responsive, single-page website.

This project was built to move the page off a website builder and into code: no page-builder badge, no lock-in, just a small React app that can be deployed anywhere static files are served.

## Highlights

- **Hero with a working pitch** — TechCrunch Disrupt winner badge, the original headline, and an "Ask Pied Piper to compress anything" prompt that answers in character and puts you on the beta list.
- **Interactive compression demo** — an animated green waveform and live stats that flip a 2.4 GB raw 3D video file down to 462 MB at a Weissman score of 5.2, lossless, and back again.
- **Product section** — one algorithm, every file: Middle-out, Weissman 5.2, and Lossless cards.
- **Pivots section** — the platform, the box, and PiperNet, each of which made sense in the room.
- **Team section** — Richard, Gilfoyle, Dinesh, Jared, Erlich, and Big Head, with their roles and one-line bios.
- **Sticky header** — Pied Piper wordmark, Product / Pivots / Team navigation, and a Join the beta button that confirms with "You're on the list".
- **Fully responsive** — cards collapse to a single column and the navigation simplifies on small screens.

## Tech stack

| Layer | Choice |
| --- | --- |
| Build tool | [Vite](https://vite.dev/) |
| UI | [React](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/) |
| Styling | [styled-components](https://styled-components.com/), with a single `LandingDetails` root component, nested selectors mirroring the JSX, and colors driven by global CSS variables |
| Icons | [lucide-react](https://lucide.dev/) |
| Package manager | [Bun](https://bun.sh/) |

## Getting started

Install dependencies and start the dev server:

```bash
bun install
bun run dev
```

Then open the local URL Vite prints in your terminal.

### Available scripts

| Command | What it does |
| --- | --- |
| `bun run dev` | Start the Vite development server with hot reload |
| `bun run build` | Type-check with TypeScript and build for production into `dist/` |
| `bun run preview` | Preview the production build locally |

## Project structure

```text
website-piedpiper/
├── .github/
│   └── workflows/
│       └── bun-update.yaml   # Daily automated dependency updates
├── src/
│   ├── App.tsx               # The whole landing page: header, hero, demo, sections, footer
│   ├── global.ts             # Global styles and CSS color variables
│   └── main.tsx              # React entry point
├── index.html                # Page shell, title, meta description, favicon
├── package.json
├── tsconfig.json
└── vite.config.ts
```

The page is intentionally a single component tree. All copy lives in small data arrays at the bottom of `src/App.tsx` (`productCards`, `pivotCards`, `teamCards`), so editing a card is a one-line change.

## Deployment

The build output is a static site, so it deploys anywhere:

```bash
bun run build
```

Upload the generated `dist/` folder to any static host — Vercel, Netlify, Cloudflare Pages, GitHub Pages, or a plain web server. No environment variables, server, or database are required.

## Automated dependency updates

`.github/workflows/bun-update.yaml` runs daily (and on demand from the Actions tab) and delegates to a shared reusable workflow that keeps Bun dependencies up to date automatically.

## Contributing

Issues and pull requests are welcome. Keep the copy in the spirit of the show, keep the layout faithful to the original landing page, and make sure `bun run build` passes before opening a pull request.

## Disclaimer

Pied Piper, its team, and its technology are fictional, from the HBO series *Silicon Valley*. This is an unofficial fan-made parody project, created for fun and as an open-source landing page exercise. It is not affiliated with, endorsed by, or connected to HBO or Warner Bros. Discovery, and no real compression algorithm — middle-out or otherwise — is included.

## License

Released under the [MIT License](LICENSE).
