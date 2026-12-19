# L.A.B +　AI×仕事の実践講座　1月ミニLP

Cloudflare Pages deployment of the LP previously hosted at
https://ai-web-creator.netlify.app/.

Source baseline: `diamond0307-ctrl/AI_creator` commit
`81ce39dba6d6b04276ffbd97cc8fbb807dbf8c81`.
The original repository, Netlify site, and Cloudflare `ai-creator` project are independent and unchanged.

## Local build

```sh
npm ci
npm test
npm run build
npm run preview
```

Vite builds React and the prerender script generates the initial HTML.
The January 2027 edition serves `public/january/` only. Previous campaign assets remain in the source tree.
Only `dist/` is uploaded. There is no Worker script, server function, database,
or runtime secret. Unknown paths return 404; this LP has no client-side path router.

## Deployment status

The production URL is
https://ai-lab-session.pages.dev/.
GitHub automatic deployments are connected to this repository's `main` branch.
Every push runs the existing tests and production build before deployment.
When changing the hostname, add it to the existing Meta Pixel traffic allowlist
and verify live PageView, Lead, and LineClick delivery before reporting completion.

## Cloudflare GitHub integration

- Repository: `diamond0307-ctrl/nomad-ai-lab`
- Pages project: `ai-lab-session`
- Production branch: `main`
- Root directory: `/`
- Build command: `npm test && npm run build`
- Build output directory: `dist`
- Deployment: native Cloudflare Pages GitHub integration
- Preview builds: disabled
- Build/runtime variables: none required
- Public URL: https://ai-lab-session.pages.dev/

The owner selected Cloudflare Pages and this hostname on 2026-11-09.
The GitHub repository remains `diamond0307-ctrl/nomad-ai-lab`.
The previous Worker `lab-ai` remains online at
https://lab-ai.art-4-being0801.workers.dev/, with its automatic builds disabled.
The separate `ai-creator` Worker and original Netlify site are unchanged.

Cloudflare Pages installs dependencies from the lockfile and deploys
when commits are pushed to this repository's `main` branch. Build authentication
is managed in Cloudflare; no Cloudflare API token is stored in this repository.
Wrangler is pinned in the lockfile. `.env*`, `.dev.vars*`, `.wrangler/`, build
output, and dependency directories are ignored.

`public/404.html` preserves genuine 404 responses for unknown paths instead of
Pages' default single-page-app fallback. No redirect or tracking logic is changed.

## Preserved attribution

The hero, scrolling mobile and final LINE CTAs use the existing centralized handler:

| Landing parameters | Route | Destination |
| --- | --- | --- |
| `utm_medium=paid_social` (highest priority) | `paid_social` | `https://lin.ee/ytZkQYq` |
| `utm_source=instagram&utm_medium=social` | `instagram_social` | `https://lin.ee/zJ3C7o9` |
| No UTM, `fbclid` alone, or other UTM | `other_or_unknown` | `https://lin.ee/zJ3C7o9` |

GA4 `G-BFVWD1W4SZ` sends `page_view` and `line_click`.
Meta Pixel `1040951598718706` sends `PageView`, `Lead`, and `LineClick`.
These browser-visible measurement identifiers are not secrets.
CTA events measure outbound clicks; they do not prove completed LINE friend additions.
