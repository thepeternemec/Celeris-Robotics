# Celeris Robotics website and pitch

- Public website: https://celeris-robotics.vercel.app/
- Pitch deck: https://celeris-robotics.vercel.app/pitch

This directory contains the production website, the eleven-slide browser pitch,
self-hosted fonts, and original SVG diagrams. It is a static site: no build step,
package installation, application server, database, or API keys are required.

## Run locally

From the repository root:

```sh
python3 -m http.server 4173 --directory website
```

Open http://localhost:4173/ and http://localhost:4173/pitch/.
The pitch supports keyboard navigation, slide selection, speaker notes,
fullscreen presentation, and printing to PDF.

## Deploy

The existing Vercel project is `celeris-robotics` in the `peter-ee6e` team.
Use these project settings:

- Git repository: `thepeternemec/Celeris-Robotics`
- Production branch: `main`
- Root directory: `website`
- Framework: Other
- Build command: none
- Install command: none
- Output directory: `.`

`vercel.json` in this directory configures clean URLs and response headers.
The root directory keeps the research source, scripts, and assets outside the
public website. Never deploy the repository root as the static output.

For an intentional CLI deployment, first link this directory to that existing
project and inspect the resolved team and project, then deploy:

```sh
cd website
npx vercel link --yes --scope peter-ee6e --project celeris-robotics
npx vercel project inspect --non-interactive --scope peter-ee6e
npx vercel deploy --prod --yes --scope peter-ee6e
```

Do not commit `.vercel/` or `.env*` files created by the CLI.

## Content and data

The pilot brief form creates a local text download. It does not submit inquiries
or send data to a backend. The pitch's `noindex` metadata is not access control.

The 4.3× motion-time result versus a VLA baseline is user-supplied and scoped to
one simulated task. It is not attributed to Apple and has not been independently
reproduced in this website project. Fully on-premises policy processing is the
user-specified Celeris product positioning. This website does not implement a
robot runtime or verify its capabilities.

The research source and its Apple attribution remain at the repository root.
The website's self-hosted fonts include their SIL Open Font License
notices in `assets/`. The robot and workcell SVG illustrations are original
Celeris website assets; no Odin demonstration footage or credentials are reused.

## Design system

The shared specification is [DESIGN.md](../DESIGN.md), adapted from the supplied
[Vercel reference](../DESIGN-vercel.md) for a fully black-and-white Celeris site.
`design-tokens.css` contains the monochrome tokens; `styles.css` defines shared
components and the browser pitch; `landing.css` defines the landing layout.
Geist Sans and Geist Mono are self-hosted variable WOFF2 fonts from Vercel's
`geist` 1.9.2 package, under the included SIL Open Font License in `assets/`.
The wordmark remains CELERIS ROBOTICS on one line. Artwork uses authored neutral
fills and strokes, with no global grayscale filter.

`motion.css` and `motion.js` provide the shared landing/pitch choreography.
The robot is an original inline SVG with articulated links and an illustrative
pick-and-place sequence, not a replay of the 4.3× result. It pauses offscreen,
in background tabs, on user request, and for reduced motion. No animation
library, remote media, or runtime dependency is used.
