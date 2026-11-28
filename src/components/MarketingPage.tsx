import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { AGTradingAnimation } from './AGTradingAnimation'
import { FinancialDemonstrations } from './FinancialDemonstrations'
import type { MarketingPage as MarketingPageContent } from '../data/sitePages'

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
            <p className="preview-notice">This product is a planned application concept. Previews are illustrative; interactive educational examples on this website are limited and are not application services.</p>
          </div>
          {isAbout ? (
            <aside className="about-summary" aria-label="The roles of the website and future application">
              <div><span>THIS WEBSITE</span><strong>Product information, educational material, and illustrative examples.</strong></div>
              <div><span>SEPARATE APPLICATION</span><strong>Planned operational features; not available through this project.</strong></div>
            </aside>
          ) : (
            <aside className="page-preview" aria-label={`${page.label} illustrative overview`}>
              <div className="preview-topline">
                <div><small>ILLUSTRATIVE EXAMPLE</small><strong>{page.exampleTitle}</strong></div>
                <span className="preview-status">HYPOTHETICAL</span>
              </div>
              <p className="preview-copy">{page.example}</p>
              <dl className="preview-metrics">
                {page.metrics.map((metric) => (
                  <div key={metric.label}><dt>{metric.label}</dt><dd>{metric.value}</dd></div>
                ))}
              </dl>
              {page.path === '/ai-analyst' && <AGTradingAnimation variant="analyst" size="compact" />}
              <p className="preview-footnote">No live market data or application functionality.</p>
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
            <div className="eyebrow"><span></span>Designed for real questions</div>
            <h2>{isAbout ? 'Principles guiding the product vision.' : 'Questions this product concept is intended to help explore.'}</h2>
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
          <Link to="/pricing">View published pricing<ArrowRight size={16} /></Link>
        </div>
      </section>
    </main>
  )
}
