import { legalPages, marketingPages } from './sitePages'

export interface RouteMetadata {
  path: string
  title: string
  description: string
}

export const SITE_ORIGIN = 'https://agmarkets.co.za'
export const OPEN_GRAPH_IMAGE_URL = `${SITE_ORIGIN}/ag-markets-logo-navy.png`

const fixedRoutes: RouteMetadata[] = [
  {
    path: '/',
    title: 'AG Markets | Financial Intelligence',
    description: 'AG Markets is a financial intelligence product operated by First Charter Group (Pty) Ltd in South Africa.',
  },
  {
    path: '/pricing',
    title: 'AG Markets Pricing — Explorer, Pro and Elite',
    description: 'Terminal billing lists USD prices for Explorer, Pro, and Elite with the same current entitlements; checkout was unavailable at the time of review.',
  },
  {
    path: '/faq',
    title: 'Frequently Asked Questions | AG Markets',
    description: 'Answers about the AG Markets public website, terminal availability, pricing, and financial risk.',
  },
  {
    path: '/contact',
    title: 'Contact Information | AG Markets',
    description: 'Contact First Charter Group (Pty) Ltd for general company enquiries and view its registered company details.',
  },
]

export const publicRoutes: RouteMetadata[] = [
  ...fixedRoutes.slice(0, 1),
  ...marketingPages.map(({ path, title, description }) => ({ path, title, description })),
  ...fixedRoutes.slice(1),
  ...legalPages.map(({ path, title, description }) => ({ path, title, description })),
]

const routeMetadataByPath = new Map(publicRoutes.map((route) => [route.path, route]))
const notFoundMetadata: Omit<RouteMetadata, 'path'> = {
  title: 'Page Not Found | AG Markets',
  description: 'The requested page could not be found. Return to AG Markets to explore the public website.',
}

export function getRouteMetadata(pathname: string): RouteMetadata {
  const normalizedPath = pathname === '/'
    ? '/'
    : `/${pathname.split('/').filter(Boolean).join('/')}`

  return routeMetadataByPath.get(normalizedPath) ?? {
    path: normalizedPath,
    ...notFoundMetadata,
  }
}
