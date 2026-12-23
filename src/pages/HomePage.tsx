import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Hero } from '../components/Hero'
import { AGTradingAnimation } from '../components/AGTradingAnimation'

const productSummaries = [
  { path: '/ai-intelligence', title: 'AI Intelligence', focus: 'Explore the terminal research interface; connected market and AI sources are not yet available.' },
  { path: '/ai-analyst', title: 'AG AI Analyst', focus: 'Use the conversation workspace preview; no live AI provider is connected.' },
  { path: '/market-radar', title: 'AG Market Radar', focus: 'Explore research sections; live market data, news and calendar sources are not connected.' },
  { path: '/risk-intelligence', title: 'AG Risk Intelligence', focus: 'A terminal module in development; no operational workspace is available yet.' },
  { path: '/trading-tools', title: 'Trading Tools', focus: 'A terminal module in development; this public site has limited educational calculators.' },
  { path: '/investor-intelligence', title: 'Investor Intelligence', focus: 'A terminal module in development; no operational workspace is available yet.' },
  { path: '/performance-analytics', title: 'Performance Analytics', focus: 'A terminal module in development; no operational workspace is available yet.' },
  { path: '/academy', title: 'AG Academy', focus: 'Four beginner courses are available in the terminal; additional courses are coming soon.' },
]

const methodology = [
  { title: 'Market information', copy: 'Identify the instrument, timeframe, source, and event; separate observations from assumptions.' },
  { title: 'AI-assisted analysis', copy: 'The terminal has an AG AI Analyst conversation workspace, but no live AI provider is connected and no AI response is generated.' },
  { title: 'Risk intelligence', copy: 'Risk Intelligence is a terminal placeholder in development; this public website offers hypothetical educational examples only.' },
  { title: 'Informed decisions', copy: 'A person weighs objectives, uncertainty, and alternatives. No tool removes risk or guarantees an outcome.' },
]

export function HomePage() {
  return (
    <main className="home-page" id="main-content" tabIndex={-1}>
      <Hero><AGTradingAnimation variant="home" size="large" /></Hero>
      <section className="home-positioning">
        <div className="container home-positioning-grid">
          <div><div className="eyebrow"><span></span>About the project</div><h2>Market context, analysis, and risk in one clear view.</h2></div>
          <p>AG Markets is a financial intelligence product operated by First Charter Group (Pty) Ltd in South Africa. The separate terminal provides account access and product workspaces; availability varies by module. This public website provides product information and education, and its examples are hypothetical rather than connected to live markets or brokerage accounts.</p>
        </div>
      </section>
      <section className="home-methodology" aria-labelledby="home-methodology-heading">
        <div className="container">
          <div className="home-section-heading">
            <div><div className="eyebrow"><span></span>AG Markets methodology</div><h2 id="home-methodology-heading">A disciplined path from information to a decision.</h2></div>
            <p>A research methodology, not a promise of connected live data, AI output, or trading functionality.</p>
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
          <div className="home-section-heading"><div><div className="eyebrow"><span></span>Product ecosystem</div><h2>Distinct modules, with availability shown clearly.</h2></div><p>Some terminal workspaces are previews or in development. Live market-data and AI services are not connected; AG Academy currently has four available beginner courses.</p></div>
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
          <div><div className="eyebrow"><span></span>Built around clear boundaries</div><h2>Website explains.<br /><em>Terminal is separate.</em></h2><p>This public website provides product information, education, and limited educational calculators. The operational terminal is a separate application with account access; some product modules remain previews or in development, and live data services are not connected.</p><Link className="text-link" to="/about">How AG Markets is structured <ArrowRight size={15} /></Link></div>
          <div className="home-principles">
            <div><span>01</span><div><strong>Understand</strong><p>Learn what each product is intended to do.</p></div></div>
            <div><span>02</span><div><strong>Evaluate</strong><p>Review examples that are explicitly illustrative.</p></div></div>
            <div><span>03</span><div><strong>Access the terminal</strong><p>Use the terminal for account access and to review the current status of its product modules.</p></div></div>
          </div>
        </div>
      </section>
      <section className="home-membership">
        <div className="container home-membership-inner"><div><div className="eyebrow"><span></span>Published pricing</div><h2>See the confirmed plan prices.</h2><p>Terminal plan configuration lists Explorer as free, Pro at $15 monthly or $126 annually, and Elite at $25 monthly or $210 annually. The public website does not process payments; production checkout status has not been verified.</p></div><Link className="button button-outline" to="/pricing">View pricing <ArrowRight size={15} /></Link></div>
      </section>
    </main>
  )
}
