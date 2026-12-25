import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Hero } from '../components/Hero'
import { AGTradingAnimation } from '../components/AGTradingAnimation'

const productSummaries = [
  { path: '/ai-intelligence', title: 'AI Intelligence', focus: 'The AI Analyst interface is a prototype; no AI model or live market-data provider is connected.' },
  { path: '/ai-analyst', title: 'AG AI Analyst', focus: 'A conversation interface and illustrative risk calculator are available; AI responses are not.' },
  { path: '/market-radar', title: 'AG Market Radar', focus: 'The research interface loads, but its data and AI services are unavailable.' },
  { path: '/risk-intelligence', title: 'AG Risk Intelligence', focus: 'The terminal marks this workspace as not yet available.' },
  { path: '/trading-tools', title: 'Trading Tools', focus: 'The terminal marks this workspace as not yet available; this site has educational calculators.' },
  { path: '/investor-intelligence', title: 'Investor Intelligence', focus: 'The terminal marks this workspace as not yet available.' },
  { path: '/performance-analytics', title: 'Performance Analytics', focus: 'The terminal marks this workspace as not yet available.' },
  { path: '/academy', title: 'AG Academy', focus: 'Four beginner courses are available, each with six lessons.' },
]

const methodology = [
  { title: 'Market information', copy: 'Identify the instrument, timeframe, source, and event; separate observations from assumptions.' },
  { title: 'AI-assisted analysis', copy: 'The terminal shows an AI Analyst conversation prototype, but no AI model or live market-data provider is connected, so it generates no model responses.' },
  { title: 'Risk intelligence', copy: 'The terminal marks Risk Intelligence as not yet available; this public website offers hypothetical educational examples only.' },
  { title: 'Informed decisions', copy: 'A person weighs objectives, uncertainty, and alternatives. No tool removes risk or guarantees an outcome.' },
]

export function HomePage() {
  return (
    <main className="home-page" id="main-content" tabIndex={-1}>
      <Hero><AGTradingAnimation variant="home" size="large" /></Hero>
      <section className="home-positioning">
        <div className="container home-positioning-grid">
          <div><div className="eyebrow"><span></span>About the project</div><h2>Market context, analysis, and risk in one clear view.</h2></div>
          <p>AG Markets is a financial intelligence product operated by First Charter Group (Pty) Ltd in South Africa. The separate terminal has a public sign-in page; account-only functionality has not been independently verified. This public website provides product information and education, and its examples are hypothetical rather than connected to live markets or brokerage accounts.</p>
        </div>
      </section>
      <section className="home-methodology" aria-labelledby="home-methodology-heading">
        <div className="container">
          <div className="home-section-heading">
            <div><div className="eyebrow"><span></span>AG Markets methodology</div><h2 id="home-methodology-heading">A disciplined path from information to a decision.</h2></div>
            <p>A research methodology, not a claim that live data, AI output, or trading functionality is available.</p>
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
          <p className="methodology-note">Illustrative methodology · AI assistance is not a substitute for source verification, independent judgement, or professional advice.</p>
        </div>
      </section>
      <section className="home-products">
        <div className="container">
          <div className="home-section-heading"><div><div className="eyebrow"><span></span>Product ecosystem</div><h2>Distinct modules, with availability shown clearly.</h2></div><p>The AI Analyst and Market Intelligence screens are prototypes without connected AI or live-data services. Four Academy courses are available; Risk Intelligence, Investor Intelligence, Trading Tools, and Performance Analytics are not yet available.</p></div>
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
      <section className="home-approach">
        <div className="container home-approach-grid">
          <div><div className="eyebrow"><span></span>Built around clear boundaries</div><h2>Website explains.<br /><em>Terminal is separate.</em></h2><p>This public website provides product information, education, and limited educational calculators. The separate terminal provides a prototype AI Analyst and Market Intelligence interface, four beginner Academy courses, and product placeholders for modules still in development.</p><Link className="text-link" to="/about">How AG Markets is structured <ArrowRight size={15} /></Link></div>
          <div className="home-principles">
            <div><span>01</span><div><strong>Understand</strong><p>Learn what each product is intended to do.</p></div></div>
            <div><span>02</span><div><strong>Evaluate</strong><p>Review examples that are explicitly illustrative.</p></div></div>
            <div><span>03</span><div><strong>Access the terminal</strong><p>Open the separate terminal’s public sign-in page and review publicly available product information.</p></div></div>
          </div>
        </div>
      </section>
      <section className="home-membership">
        <div className="container home-membership-inner"><div><div className="eyebrow"><span></span>Published pricing</div><h2>Review the listed plan prices.</h2><p>Terminal billing lists prices in USD: Explorer free, Pro at $15 monthly or $126 annually, and Elite at $25 monthly or $210 annually, with the same current product entitlements across plans. Checkout was unavailable due to a temporary authentication issue when reviewed.</p></div><Link className="button button-outline" to="/pricing">View pricing <ArrowRight size={15} /></Link></div>
      </section>
    </main>
  )
}
