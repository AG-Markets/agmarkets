# AG Markets Public Website

The AG Markets public website provides product information and education. AG Markets is a financial intelligence product operated by First Charter Group (Pty) Ltd in South Africa. The separate terminal has an AI Analyst prototype without a connected AI model or live market-data provider, a Market Intelligence interface reporting data and AI unavailable, four available Academy courses, and other modules that are not yet available. Its billing page lists plan prices and shared current entitlements, but checkout was unavailable at the time reviewed.

## Routes

The site uses React Router for its independent public pages. `npm run build` type-checks and builds the client app, then statically renders all 18 public routes into `dist/` with route-specific page content, title, description, canonical URL, and Open Graph metadata. Each non-root route is emitted as both a root-level `.html` file and a directory `index.html`; Cloudflare Pages serves these as clean URLs and applies its native extensionless URL behavior. The browser hydrates those pages to preserve client-side navigation.

For Cloudflare Pages, use `npm run build` as the build command and `dist` as the publish directory. No environment variables are required. The build intentionally does not generate `dist/_redirects`: Pages serves the prerendered `.html` and `index.html` files directly, and its own clean-URL handling avoids conflicting rewrites and preserves route-specific metadata. Do not add a rewrite from a clean route to its `.html` file or a redirect between slashless and trailing-slash variants; Pages already normalizes its HTML paths.

The preferred public URL format is slashless: for example, `/about` is canonical. The sitemap and prerendered canonicals use that same format. The directory `index.html` copy also serves `/about/` with the same slashless canonical URL. Other static hosts must support clean URLs for root-level `.html` pages and directory index files.

## Application integration

The verified terminal destination is centralized in [`src/config/application.ts`](src/config/application.ts). The public website links to the terminal for account access but does not implement authentication, registration, support, or payment processing.

The canonical domain and sitemap are prepared for `https://agmarkets.co.za`; this repository cannot confirm domain ownership, DNS, TLS, deployment, or search indexing. Legal policies describe the public website and do not replace qualified review or service-specific terms for the separate terminal.

## Development

- `npm run dev` starts the local Vite development server.
- `npm run build` type-checks, builds, and pre-renders the website.
- `npm run lint` runs Oxlint.
