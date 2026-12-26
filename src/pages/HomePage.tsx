import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Hero } from '../components/Hero'
import { AGTradingAnimation } from '../components/AGTradingAnimation'
import { applicationConfig } from '../config/application'

const productSummaries = [
  { path: '/ai-analyst', title: 'AG AI Analyst', focus: 'The conversation interface is present, but its AI service returns no response in the reviewed implementation.' },
  { path: '/market-radar', title: 'AG Market Radar', focus: 'The Market Intelligence workspace has no connected live-data or research provider.' },
  { path: '/risk-intelligence', title: 'AG Risk Intelligence', focus: 'The Terminal marks this module unavailable; the public page explains risk concepts.' },
  { path: '/trading-tools', title: 'AG Trading Tools', focus: 'The Terminal marks this module unavailable; public calculators are hypothetical demonstrations.' },
  { path: '/investor-intelligence', title: 'AG Investor Intelligence', focus: 'The Terminal marks this module unavailable; no portfolio data is connected.' },
  { path: '/performance-analytics', title: 'AG Performance Analytics', focus: 'The Terminal marks this module unavailable; no performance reporting is provided.' },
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
          <p>First Charter Group (Pty) Ltd operates AG Markets. This website provides company and product information and general financial education; the Terminal provides account access and modules that are currently available.</p>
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
              <h2 id="home-methodology-heading">Start with evidence, assumptions and downside.</h2>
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
            <p>The public website explains AG Markets. The Terminal is a separate customer environment for account access and modules available in the deployed service.</p>
            <a className="button" href={applicationConfig.applicationUrl} target="_blank" rel="noopener noreferrer">Access Terminal <ArrowRight size={15} /></a>
          </div>
          <aside className="home-principles home-terminal-status" aria-label="Terminal availability">
            <div><span>STATUS</span><div><strong>Reviewed Terminal code</strong><p>Several modules are unavailable or in development. Checkout is environment-gated; production availability has not been independently verified.</p></div></div>
          </aside>
        </div>
      </section>

      <section className="home-positioning home-academy" aria-labelledby="home-academy-heading">
        <div className="container home-positioning-grid">
          <div>
            <div className="eyebrow"><span></span>AG Academy</div>
            <h2 id="home-academy-heading">Four beginner courses are marked available.</h2>
          </div>
          <p>The reviewed Terminal implementation lists Introduction to Forex Trading, Candlestick Fundamentals, Introduction to Risk Management, and Introduction to Investing. Confirm availability in the deployed Terminal. <Link to="/academy">Review course details <ArrowRight size={14} /></Link></p>
        </div>
      </section>

      <section className="home-membership home-final-cta" aria-labelledby="home-final-heading">
        <div className="container home-membership-inner">
          <div>
            <div className="eyebrow"><span></span>Continue exploring</div>
            <h2 id="home-final-heading">Review the platform and its current status.</h2>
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
