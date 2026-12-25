import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Hero } from '../components/Hero'
import { AGTradingAnimation } from '../components/AGTradingAnimation'
import { applicationConfig } from '../config/application'

const productSummaries = [
  { path: '/ai-analyst', title: 'AG AI Analyst', focus: 'The Terminal interface is available; its AI service is unavailable and currently generates no analysis.' },
  { path: '/market-radar', title: 'AG Market Radar', focus: 'The research interface is present, but no live-market-data provider is connected.' },
  { path: '/risk-intelligence', title: 'AG Risk Intelligence', focus: 'In development; the Terminal module is not yet available.' },
  { path: '/trading-tools', title: 'AG Trading Tools', focus: 'The Terminal module is in development; public-site calculators are hypothetical learning examples.' },
  { path: '/investor-intelligence', title: 'AG Investor Intelligence', focus: 'In development; the Terminal module is not yet available.' },
  { path: '/performance-analytics', title: 'AG Performance Analytics', focus: 'In development; the Terminal module is not yet available.' },
]

const methodology = [
  { title: 'Establish context', copy: 'Define the instrument, timeframe, source and relevant event before interpreting a move.' },
  { title: 'Separate evidence from inference', copy: 'Distinguish what is observed from the explanation attached to it.' },
  { title: 'Consider adverse outcomes', copy: 'Account for volatility, leverage, liquidity and what could invalidate an idea.' },
  { title: 'Retain responsibility', copy: 'Tools can organise questions; suitability and decisions remain personal.' },
]

export function HomePage() {
  return (
    <main className="home-page" id="main-content" tabIndex={-1}>
      <Hero><AGTradingAnimation variant="home" size="large" /></Hero>

      <section className="home-positioning" id="platform" aria-labelledby="home-platform-heading">
        <div className="container home-positioning-grid">
          <div>
            <div className="eyebrow"><span></span>The platform</div>
            <h2 id="home-platform-heading">A platform with distinct purposes.</h2>
          </div>
          <p>Operated by First Charter Group (Pty) Ltd, AG Markets is an evolving financial intelligence platform for traders and investors. Its modules are intended to address distinct needs—from market research to financial education—and current availability is stated below.</p>
        </div>
      </section>

      <section className="home-products" aria-labelledby="home-products-heading">
        <div className="container">
          <div className="home-section-heading">
            <div>
              <div className="eyebrow"><span></span>Platform capabilities</div>
              <h2 id="home-products-heading">Distinct roles. Clear availability.</h2>
            </div>
            <p>Explore each area to understand its purpose and current status. An interface or product concept does not mean every service behind it is operational.</p>
          </div>
          <div className="home-product-list">
            {productSummaries.map(({ path, title, focus }, index) => (
              <Link className="home-product-item" to={path} key={path}>
                <span className="home-product-number">{String(index + 1).padStart(2, '0')}</span>
                <span className="home-product-copy"><strong>{title}</strong><span>{focus}</span></span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="home-methodology" aria-labelledby="home-methodology-heading">
        <div className="container">
          <div className="home-section-heading">
            <div>
              <div className="eyebrow"><span></span>A considered approach</div>
              <h2 id="home-methodology-heading">Good decisions start with better questions.</h2>
            </div>
            <p>Market research is not a search for certainty. It is a way to test assumptions, understand what remains unknown and make risk visible.</p>
          </div>
          <ol className="methodology-flow">
            {methodology.map((step, index) => (
              <li key={step.title}>
                <span className="methodology-index">0{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.copy}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="home-approach home-terminal" aria-labelledby="home-terminal-heading">
        <div className="container home-approach-grid">
          <div>
            <div className="eyebrow"><span></span>Customer environment</div>
            <h2 id="home-terminal-heading">The AG Markets Terminal.</h2>
            <p>The public website introduces AG Markets and its platform. The Terminal is the customer-facing environment where customers access their accounts and currently available modules.</p>
            <a className="button" href={applicationConfig.applicationUrl} target="_blank" rel="noopener noreferrer">Access Terminal <ArrowRight size={15} /></a>
          </div>
          <aside className="home-principles home-terminal-status" aria-label="Terminal availability">
            <div><span>STATUS</span><div><strong>Current availability</strong><p>Some modules remain in development. Subscription checkout is not enabled by default.</p></div></div>
          </aside>
        </div>
      </section>

      <section className="home-positioning home-academy" aria-labelledby="home-academy-heading">
        <div className="container home-positioning-grid">
          <div>
            <div className="eyebrow"><span></span>AG Academy</div>
            <h2 id="home-academy-heading">Knowledge for a clearer view of the markets.</h2>
          </div>
          <p>Explore foundational lessons in forex, technical analysis, risk management and investing. AG Academy provides educational resources designed to help users develop their understanding of financial markets. <Link to="/academy">Explore AG Academy <ArrowRight size={14} /></Link></p>
        </div>
      </section>

      <section className="home-membership home-final-cta" aria-labelledby="home-final-heading">
        <div className="container home-membership-inner">
          <div>
            <div className="eyebrow"><span></span>Continue exploring</div>
            <h2 id="home-final-heading">Explore AG Markets.</h2>
          </div>
          <div className="home-final-actions">
            <Link className="button" to="/about">Explore the Platform <ArrowRight size={15} /></Link>
            <a className="button button-outline" href={applicationConfig.applicationUrl} target="_blank" rel="noopener noreferrer">Access Terminal</a>
          </div>
        </div>
      </section>
    </main>
  )
}
