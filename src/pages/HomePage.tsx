import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Hero } from '../components/Hero'
import { AGTradingAnimation } from '../components/AGTradingAnimation'

const productSummaries = [
  { path: '/ai-intelligence', title: 'AI Intelligence', focus: 'Organise research questions, market context, and assumptions for review.' },
  { path: '/ai-analyst', title: 'AG AI Analyst', focus: 'Study technical, fundamental, and scenario-based analysis concepts.' },
  { path: '/market-radar', title: 'AG Market Radar', focus: 'Monitor volatility, trends, and events across selected markets.' },
  { path: '/risk-intelligence', title: 'AG Risk Intelligence', focus: 'Examine position assumptions, potential loss, and portfolio exposure.' },
  { path: '/trading-tools', title: 'Trading Tools', focus: 'Learn about planning calculations, risk/reward, and trade journals.' },
  { path: '/investor-intelligence', title: 'Investor Intelligence', focus: 'Consider allocation, concentration, time horizon, and diversification.' },
  { path: '/performance-analytics', title: 'Performance Analytics', focus: 'Understand expectancy, historical outcomes, and drawdown measures.' },
  { path: '/academy', title: 'AG Academy', focus: 'Learn market terminology, analysis, risk, psychology, and investing.' },
]

const methodology = [
  { title: 'Market information', copy: 'Identify the instrument, timeframe, source, and event; separate observations from assumptions.' },
  { title: 'AI-assisted analysis', copy: 'The planned AI layer may help organise evidence and compare scenarios. Its output can be incomplete or wrong and must be checked.' },
  { title: 'Risk intelligence', copy: 'Consider position size, downside, volatility, and wider exposure before acting.' },
  { title: 'Informed decisions', copy: 'A person weighs objectives, uncertainty, and alternatives. No tool removes risk or guarantees an outcome.' },
]

export function HomePage() {
  return (
    <main className="home-page" id="main-content" tabIndex={-1}>
      <Hero><AGTradingAnimation variant="home" size="large" /></Hero>
      <section className="home-positioning">
        <div className="container home-positioning-grid">
          <div><div className="eyebrow"><span></span>About the project</div><h2>Market context, analysis, and risk in one clear view.</h2></div>
          <p>AG Markets is a planned financial-intelligence platform for people who want to examine markets with more context. Its vision is to bring research, risk awareness, investing concepts, and education into one coherent experience. This public website explains that vision; its examples are educational and hypothetical, not connected to live markets or brokerage accounts.</p>
        </div>
      </section>
      <section className="home-methodology" aria-labelledby="home-methodology-heading">
        <div className="container">
          <div className="home-section-heading">
            <div><div className="eyebrow"><span></span>AG Markets methodology</div><h2 id="home-methodology-heading">A disciplined path from information to a decision.</h2></div>
            <p>A product vision for structured research—not an operational workflow on this public website.</p>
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
          <div className="home-section-heading"><div><div className="eyebrow"><span></span>Product ecosystem comparison</div><h2>Distinct roles, designed to complement one another.</h2></div><p>These are planned product concepts. Their relationships are conceptual; no integrations or application functionality are currently available.</p></div>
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
          <div><div className="eyebrow"><span></span>Built around clear boundaries</div><h2>Website explains.<br /><em>Application is separate.</em></h2><p>This public website provides product information, education, and limited educational calculators. It is not a trading terminal, general-purpose trading calculator, or monitoring dashboard; the separate AG Markets application is not available through this project.</p><Link className="text-link" to="/about">How AG Markets is structured <ArrowRight size={15} /></Link></div>
          <div className="home-principles">
            <div><span>01</span><div><strong>Understand</strong><p>Learn what each product is intended to do.</p></div></div>
            <div><span>02</span><div><strong>Evaluate</strong><p>Review examples that are explicitly illustrative.</p></div></div>
            <div><span>03</span><div><strong>Stay informed</strong><p>Check official AG Markets channels for application availability updates.</p></div></div>
          </div>
        </div>
      </section>
      <section className="home-membership">
        <div className="container home-membership-inner"><div><div className="eyebrow"><span></span>Published pricing</div><h2>See the confirmed plan prices.</h2><p>Plan entitlements, registration, and subscription checkout are not configured. No plan can currently be purchased through this website.</p></div><Link className="button button-outline" to="/pricing">View pricing <ArrowRight size={15} /></Link></div>
      </section>
    </main>
  )
}
