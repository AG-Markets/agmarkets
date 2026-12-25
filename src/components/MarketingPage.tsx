import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { AGTradingAnimation } from './AGTradingAnimation'
import { FinancialDemonstrations } from './FinancialDemonstrations'
import type { MarketingPage as MarketingPageContent } from '../data/sitePages'
import { applicationConfig } from '../config/application'
import { companyDetails } from '../config/company'

const productAvailability: Record<string, string> = {
  '/ai-intelligence': 'The terminal labels its AI Analyst and Market Intelligence areas as prototypes. The AI Analyst has no connected model or live market-data provider; Market Intelligence reports that data and AI are unavailable.',
  '/ai-analyst': 'The Terminal includes a conversation interface and local illustrative risk calculator; its current AI service is unavailable and returns no model response.',
  '/market-radar': 'The research interface loads, but the terminal reports data and AI unavailable, with no verified market insights, alerts, news, or sentiment data.',
  '/risk-intelligence': 'The terminal explicitly says this workspace is not available yet; its page is a product placeholder with no live services or financial data.',
  '/trading-tools': 'The terminal explicitly says this workspace is not available yet. This public website has limited educational calculators, not production trading tools.',
  '/investor-intelligence': 'The terminal explicitly says this workspace is not available yet; its page is a product placeholder with no live services or financial data.',
  '/performance-analytics': 'The terminal explicitly says this workspace is not available yet; its page is a product placeholder with no live services or financial data.',
  '/academy': 'Four beginner courses are available in the Terminal: Introduction to Forex Trading, Candlestick Fundamentals, Introduction to Risk Management, and Introduction to Investing.',
}

export function MarketingPage({ page }: { page: MarketingPageContent }) {
  const isAbout = page.path === '/about'
  const nextPath = page.path === '/academy' ? '/investor-intelligence' : '/academy'
  const nextLabel = page.path === '/academy' ? 'Explore Investor Intelligence' : 'Study the AG Academy lessons'
  const approachLabel = page.path === '/academy' ? 'Explore the learning approach' : 'Explore the intended approach'

  return (
    <main className={`marketing-page marketing-page-${page.variant}`} id="main-content" tabIndex={-1}>
      <section className="page-hero">
        <div className="container page-hero-grid">
          <div className="page-hero-copy">
            <nav className="breadcrumbs" aria-label="Breadcrumb">
              <Link to="/">Home</Link><span aria-hidden="true">/</span><span>{page.label}</span>
            </nav>
            <div className="eyebrow"><span></span>{page.eyebrow}</div>
            <h1>{page.heading}</h1>
            <p className="page-intro">{page.intro}</p>
            {page.intendedAudience && <p className="page-audience"><strong>Intended for:</strong> {page.intendedAudience}</p>}
            <div className="page-actions">
              <a className="button" href="#page-process">{approachLabel} <ArrowRight size={16} /></a>
            </div>
            {isAbout ? (
              <p className="preview-notice">AG Markets is the financial intelligence platform operated by First Charter Group (Pty) Ltd in South Africa. This public website explains the platform; customer accounts and available modules are accessed in AG Markets Terminal.</p>
            ) : (
              <p className="preview-notice" role="status">{productAvailability[page.path]} This website explains AG Markets; account access and available modules are in the Terminal. Public examples are hypothetical.</p>
            )}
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
                <span className="company-detail">CIPC Registration No. {companyDetails.registrationNumber}</span>
                <span className="company-detail">Registered address: {companyDetails.registeredAddress}</span>
                <a href={`mailto:${companyDetails.generalEmail}`}>{companyDetails.generalEmail}</a>
              </div>
            </aside>
          ) : (
            <aside className="page-preview" aria-label={`${page.label} illustrative overview`}>
              <div className="preview-topline">
                <div><small>ILLUSTRATIVE EXAMPLE</small><strong>{page.exampleTitle}</strong></div>
                <span className="preview-status">HYPOTHETICAL</span>
              </div>
              <p className="preview-copy">{page.example}</p>
              {page.path === '/ai-analyst' && <AGTradingAnimation variant="analyst" size="compact" />}
              <p className="preview-footnote">Hypothetical example only; it does not show live market data or terminal functionality.</p>
            </aside>
          )}
        </div>
      </section>

      <section className="page-section page-problem">
        <div className="container page-two-column">
          <div>
            <div className="eyebrow"><span></span>The challenge</div>
            <h2>{page.problemTitle}</h2>
          </div>
          <p className="page-body-copy">{page.problem}</p>
        </div>
      </section>

      <section className="page-section page-process" id="page-process">
        <div className="container">
          <div className="page-section-heading">
            <div className="eyebrow"><span></span>How it is intended to work</div>
            <h2>{page.approachTitle}</h2>
            <p>{page.approach}</p>
          </div>
          <ol className="process-list">
            {page.steps.map((step, index) => (
              <li key={step.title}>
                <span className="process-index">{String(index + 1).padStart(2, '0')}</span>
                <div><h3>{step.title}</h3><p>{step.copy}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="page-section page-features">
        <div className="container">
          <div className="page-section-heading">
            <div className="eyebrow"><span></span>Product overview</div>
            <h2>{isAbout ? 'Principles guiding AG Markets.' : 'Product concepts and intended use.'}</h2>
            {!isAbout && <p>See the availability notice above for the current terminal status. Descriptions below explain intended use and do not imply that a capability is available.</p>}
          </div>
          <ul className="page-capability-list">
            {page.features.map((feature) => (
              <li key={feature.title}>
                <h3>{feature.title}</h3>
                <p>{feature.copy}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {page.education && !isAbout && (
        <section className="page-section page-education">
          <div className="container">
            <div className="page-section-heading">
              <div className="eyebrow"><span></span>Financial education</div>
              <h2>{page.path === '/academy' ? 'Seven foundations for informed learning.' : 'The concepts behind this subject.'}</h2>
              <p>General educational information only. Examples are hypothetical and are not recommendations or predictions.</p>
            </div>
            <div className="education-grid">
              {page.education.map((lesson) => (
                <article className="education-card" key={lesson.title}>
                  <h3>{lesson.title}</h3>
                  <p>{lesson.copy}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <FinancialDemonstrations path={page.path} />

      <section className="page-next-steps">
        <div className="container">
          <p>Continue exploring</p>
          <Link to={nextPath}>{nextLabel}<ArrowRight size={16} /></Link>
          <Link to="/pricing">View plan information<ArrowRight size={16} /></Link>
        </div>
      </section>
    </main>
  )
}
