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
    description: 'Explore AG Markets, a financial intelligence platform for traders and investors across research, risk, investment insight and education.',
  },
  {
    path: '/pricing',
    title: 'Plans and Pricing | AG Markets',
    description: 'Compare Explorer, Pro and Elite catalogue prices, annual billing and current plan entitlements.',
  },
  {
    path: '/faq',
    title: 'Frequently Asked Questions | AG Markets',
    description: 'Find answers about AG Markets product availability, Academy courses, accounts, pricing and financial information.',
  },
  {
    path: '/contact',
    title: 'Contact First Charter Group | AG Markets',
    description: 'Contact First Charter Group (Pty) Ltd for company, product and privacy enquiries about AG Markets.',
  },
  {
    path: '/trust',
    title: 'Trust Centre | AG Markets',
    description: 'Learn about AG Markets company ownership, website privacy and cookies, AI Analyst availability, financial risk and contact details.',
  },
  {
    path: '/technology',
    title: 'AG Markets Technology Centre | AG Markets',
    description: 'Explore AG Markets’ planned technology architecture, AI and market intelligence development, risk analysis and current product availability.',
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
