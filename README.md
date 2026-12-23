# AG Markets Public Website

The AG Markets public website provides product information and educational and company information. AG Markets is a financial intelligence product operated by First Charter Group (Pty) Ltd in South Africa. Account access and product workspaces are in the separate terminal at `https://terminal.agmarkets.co.za`; module availability varies.

## Routes

The site uses React Router for its independent public pages. `npm run build` type-checks and builds the client app, then statically renders all 18 public routes into `dist/` with route-specific page content, title, description, canonical URL, and Open Graph metadata. The browser hydrates those pages to preserve client-side navigation. Unknown paths use the single-page-app fallback and show a custom not-found page.

For Cloudflare Pages, use `npm run build` with `dist` as the output directory. The build emits route-specific `.html` and `path/index.html` files plus route-only rewrites in `dist/_redirects`; no wildcard rewrite can shadow route pages or assets. Cloudflare Pages' built-in SPA fallback handles unmatched paths because the output has no top-level `404.html`. Other hosts need their own equivalent rewrite or fallback configuration.

## Application integration

The verified terminal destination is centralized in [`src/config/application.ts`](src/config/application.ts). The public website links to the terminal for account access but does not implement authentication, registration, support, or payment processing.

The canonical domain and sitemap are prepared for `https://agmarkets.co.za`; this repository cannot confirm domain ownership, DNS, TLS, deployment, or search indexing. Policy pages remain drafts and require verified operational processing details, Information Officer/privacy contact arrangements, and professional legal review before adoption.

## Development

- `npm run dev` starts the local Vite development server.
- `npm run build` type-checks, builds, and pre-renders the website.
- `npm run lint` runs Oxlint.
