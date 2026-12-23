# AG Markets Public Website

The AG Markets public website provides product information and educational and company information. AG Markets is a financial intelligence product operated by First Charter Group (Pty) Ltd in South Africa. Account access and product workspaces are in the separate terminal at `https://terminal.agmarkets.co.za`; module availability varies.

## Routes

The site uses React Router for its independent public pages. `npm run build` type-checks and builds the client app, then statically renders all 18 public routes into `dist/` with route-specific page content, title, description, canonical URL, and Open Graph metadata. The browser hydrates those pages to preserve client-side navigation. Unknown paths use the single-page-app fallback and show a custom not-found page.

For Netlify, use `npm run build` as the build command and `dist` as the publish directory. No environment variables are required. The build emits route-specific `.html` and `path/index.html` files and generates `dist/_redirects` with explicit rewrites for all public routes, followed by an SPA fallback for unmatched paths. The fallback is last so it cannot take precedence over a prerendered route or existing asset.

For Cloudflare Pages, use the same build command and output directory. The generated `dist/_redirects` file contains route-specific rewrites followed by the SPA fallback. Other static hosts need equivalent support for these redirects and fallback behavior.

## Application integration

The verified terminal destination is centralized in [`src/config/application.ts`](src/config/application.ts). The public website links to the terminal for account access but does not implement authentication, registration, support, or payment processing.

The canonical domain and sitemap are prepared for `https://agmarkets.co.za`; this repository cannot confirm domain ownership, DNS, TLS, deployment, or search indexing. Policy pages remain drafts and require verified operational processing details, Information Officer/privacy contact arrangements, and professional legal review before adoption.

## Development

- `npm run dev` starts the local Vite development server.
- `npm run build` type-checks, builds, and pre-renders the website.
- `npm run lint` runs Oxlint.
