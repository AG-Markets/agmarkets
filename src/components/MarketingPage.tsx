import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { FinancialDemonstrations } from './FinancialDemonstrations'
import type { MarketingPage as MarketingPageContent } from '../data/sitePages'
import { applicationConfig } from '../config/application'
import { companyDetails } from '../config/company'

const productAvailability: Record<string, string> = {
  '/ai-intelligence': 'AI Analyst has no available AI response. Market Intelligence has no connected live market-data or research provider.',
  '/ai-analyst': 'The conversation interface is present, but its AI service is unavailable. The local risk calculator is illustrative, not account-connected.',
  '/market-radar': 'The Market Intelligence workspace reports that data and AI are unavailable. It shows no verified live market insights or alerts.',
  '/risk-intelligence': 'The Terminal marks this workspace as not available yet. No live risk service or financial data is provided.',
  '/trading-tools': 'The Terminal marks this workspace as not available yet. Public calculators are hypothetical learning demonstrations, not production tools.',
  '/investor-intelligence': 'The Terminal marks this workspace as not available yet. It does not connect to investment accounts or provide portfolio data.',
  '/performance-analytics': 'The Terminal marks this workspace as not available yet. It does not provide trading-history or performance reporting.',
  '/academy': 'The reviewed Terminal implementation marks four beginner courses as available. Confirm course availability in the current Terminal deployment.',
}

const pageEducation: Record<string, { eyebrow: string; heading: string; intro: string }> = {
  '/ai-intelligence': {
    eyebrow: 'Research principles',
    heading: 'Separate source material from generated interpretation.',
    intro: 'AI can help organise information, but a fluent answer is not evidence. Verify sources, dates and assumptions.',
  },
  '/ai-analyst': {
    eyebrow: 'Analysis concepts',
    heading: 'Use more than one lens to examine a market.',
    intro: 'Technical observations and fundamental context answer different questions; neither establishes what price will do next.',
  },
  '/market-radar': {
    eyebrow: 'Market context',
    heading: 'A market move needs a timeframe and a source.',
    intro: 'Volatility, scheduled events and price structure describe different conditions. None is a directional forecast on its own.',
  },
  '/risk-intelligence': {
    eyebrow: 'Risk concepts',
    heading: 'Understand the assumptions behind a risk estimate.',
    intro: 'Position size, contract terms, execution and correlated exposure can all change the loss a scenario implies.',
  },
  '/trading-tools': {
    eyebrow: 'Calculation concepts',
    heading: 'A formula is only as useful as its inputs.',
    intro: 'Check units, account currency, instrument specifications and costs before interpreting any hypothetical result.',
  },
  '/investor-intelligence': {
    eyebrow: 'Portfolio concepts',
    heading: 'Look at exposures, not just the number of holdings.',
    intro: 'Allocation, liquidity, concentration and shared risk drivers matter when considering a portfolio as a whole.',
  },
  '/performance-analytics': {
    eyebrow: 'Performance concepts',
    heading: 'Read trading measures in context.',
    intro: 'A metric describes a defined sample. It cannot establish future results, and its meaning depends on consistent data and definitions.',
  },
  '/academy': {
    eyebrow: 'Courses marked available',
    heading: 'Four beginner courses in the Terminal.',
    intro: 'These course titles and descriptions are taken from the reviewed Terminal implementation; deployment availability may differ.',
  },
}

const pageActions: Record<string, string> = {
  '/ai-intelligence': 'Review the current AI and data status',
  '/ai-analyst': 'Explore analysis concepts',
  '/market-radar': 'Explore market context',
  '/risk-intelligence': 'Review risk concepts',
  '/trading-tools': 'Explore calculation concepts',
  '/investor-intelligence': 'Explore portfolio concepts',
  '/performance-analytics': 'Review performance concepts',
  '/academy': 'See the course list',
}

const relatedPages: Record<string, { path: string; label: string }> = {
  '/ai-intelligence': { path: '/ai-analyst', label: 'Review the AI Analyst status' },
  '/ai-analyst': { path: '/market-radar', label: 'Read about Market Radar' },
  '/market-radar': { path: '/risk-intelligence', label: 'Explore risk concepts' },
  '/risk-intelligence': { path: '/trading-tools', label: 'Explore calculation concepts' },
  '/trading-tools': { path: '/risk-intelligence', label: 'Read about risk concepts' },
  '/investor-intelligence': { path: '/performance-analytics', label: 'Explore performance measures' },
  '/performance-analytics': { path: '/investor-intelligence', label: 'Read about portfolio concepts' },
  '/academy': { path: '/about', label: 'About the company and platform' },
  '/about': { path: '/contact', label: 'Company contact information' },
}

export function MarketingPage({ page }: { page: MarketingPageContent }) {
  const isAbout = page.path === '/about'
  const education = pageEducation[page.path]
  const relatedPage = relatedPages[page.path]

  return (
    <main className={`marketing-page marketing-page-${page.variant}`} id="main-content" tabIndex={-1}>
      <section className="page-hero">
        <div className="container page-hero-grid">
          <div className="page-hero-copy">
            <nav className="breadcrumbs" aria-label="Breadcrumb">
              <Link to="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">{page.label}</span>
            </nav>
            <div className="eyebrow"><span></span>{page.eyebrow}</div>
            <h1>{page.heading}</h1>
            <p className="page-intro">{page.intro}</p>
            {page.intendedAudience && <p className="page-audience"><strong>Intended for:</strong> {page.intendedAudience}</p>}
            <div className="page-actions">
              <a className="button" href={isAbout ? '#about-services' : '#page-content'}>
                {isAbout ? 'How the services differ' : pageActions[page.path]} <ArrowRight size={16} />
              </a>
            </div>
          </div>
          {isAbout ? (
            <aside className="about-summary" aria-label="The roles of the public website and terminal">
              <div>
                <span>PUBLIC WEBSITE</span>
                <strong>Product information, educational material, and illustrative examples.</strong>
                <Link to="/">https://agmarkets.co.za</Link>
              </div>
              <div>
                <span>AG MARKETS TERMINAL</span>
                <strong>Operational customer environment for registration, email verification, sign-in, account management and available modules.</strong>
                <a href={applicationConfig.applicationUrl} target="_blank" rel="noopener noreferrer">https://terminal.agmarkets.co.za</a>
              </div>
              <div>
                <span>REGISTERED COMPANY DETAILS</span>
                <strong>{companyDetails.legalName}</strong>
                <span className="company-detail">Company registration number: {companyDetails.registrationNumber}</span>
                <span className="company-detail">Registered address: {companyDetails.registeredAddress}</span>
                <a href={`mailto:${companyDetails.generalEmail}`}>{companyDetails.generalEmail}</a>
              </div>
            </aside>
          ) : (
            <aside className="page-preview" aria-label={`${page.label} availability in the reviewed Terminal implementation`}>
              <div className="preview-topline">
                <div><small>TERMINAL STATUS · SOURCE REVIEW</small><strong>{page.label}</strong></div>
                <span className="preview-status">{page.path === '/academy' ? 'COURSES' : 'STATUS'}</span>
              </div>
              <p className="preview-copy">{productAvailability[page.path]}</p>
              <p className="preview-footnote">This status reflects reviewed source code; production configuration and deployment have not been independently verified.</p>
            </aside>
          )}
        </div>
      </section>

      {isAbout ? (
        <section className="page-section page-features" id="about-services">
          <div className="container">
            <div className="page-section-heading">
              <div className="eyebrow"><span></span>Two distinct services</div>
              <h2>Company information here. Customer access in the Terminal.</h2>
              <p>AG Markets is operated by {companyDetails.legalName}. The public website and the Terminal have different purposes.</p>
            </div>
            <ul className="page-capability-list">
              <li><h3>agmarkets.co.za</h3><p>Company and product information, general financial education, and clearly labelled hypothetical demonstrations. It does not provide customer accounts or process payments.</p></li>
              <li><h3>terminal.agmarkets.co.za</h3><p>Customer account access and currently available modules. Module availability varies; the linked product pages state what the reviewed Terminal implementation supports.</p></li>
            </ul>
            <p className="page-body-copy">For company details and general enquiries, visit the <Link to="/contact">Contact page</Link>.</p>
          </div>
        </section>
      ) : page.education && education ? (
        <section className="page-section page-education">
          <div className="container">
            <div className="page-section-heading">
              <div className="eyebrow"><span></span>{education.eyebrow}</div>
              <h2 id="page-content">{education.heading}</h2>
              <p>{education.intro} General education only; not a recommendation or prediction.</p>
            </div>
            <div className="education-grid">
              {page.education.slice(0, page.path === '/academy' ? 4 : 3).map((lesson) => (
                <article className="education-card" key={lesson.title}>
                  <h3>{lesson.title}</h3>
                  <p>{lesson.copy}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {!isAbout && <FinancialDemonstrations path={page.path} />}

      <section className="page-next-steps">
        <div className="container">
          <p>{isAbout ? 'Company information' : 'Related information'}</p>
          {relatedPage && <Link to={relatedPage.path}>{relatedPage.label}<ArrowRight size={16} /></Link>}
          <Link to={isAbout ? '/contact' : '/pricing'}>{isAbout ? 'Contact First Charter Group' : 'View plan information'}<ArrowRight size={16} /></Link>
        </div>
      </section>
    </main>
  )
}
