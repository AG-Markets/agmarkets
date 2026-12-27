import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Hero } from '../components/Hero'
import { AGTradingAnimation } from '../components/AGTradingAnimation'
import { AIIntelligenceWorkflow, GlobalNetworkIllustration } from '../components/IntelligenceShowcases'
import { ScrollReveal } from '../components/ScrollReveal'
import { applicationConfig } from '../config/application'

const productSummaries = [
  { path: '/ai-intelligence', title: 'AI Intelligence', focus: 'A research framework for questions, evidence and analytical uncertainty.', status: 'In development' },
  { path: '/ai-analyst', title: 'AG AI Analyst', focus: 'A conversational research interface; AI responses are not available yet.', status: 'Preview' },
  { path: '/market-radar', title: 'AG Market Radar', focus: 'Market monitoring and research context; no live feed is connected.', status: 'Preview' },
  { path: '/risk-intelligence', title: 'Risk Intelligence', focus: 'Position sizing, exposure and downside assumptions.', status: 'In development' },
  { path: '/trading-tools', title: 'Trading Tools', focus: 'Practical calculations with clear inputs and units.', status: 'In development' },
  { path: '/investor-intelligence', title: 'Investor Intelligence', focus: 'Investment research through allocation and portfolio context.', status: 'In development' },
  { path: '/performance-analytics', title: 'Performance Analytics', focus: 'A disciplined view of performance measures and historical outcomes.', status: 'In development' },
  { path: '/academy', title: 'AG Academy', focus: 'Four introductory courses in forex, candlesticks, risk and investing.', status: 'Available' },
]

const researchPrinciples = [
  { title: 'Define the question', copy: 'Set the instrument, timeframe and decision context before interpreting a move.' },
  { title: 'Check the evidence', copy: 'Identify the source, timestamp and assumptions behind each observation.' },
  { title: 'Model the downside', copy: 'Consider volatility, leverage, liquidity and what could invalidate an idea.' },
  { title: 'Keep judgement human', copy: 'Tools can organise analysis; suitability and decisions remain personal.' },
]

export function HomePage() {
  return (
    <main className="home-page" id="main-content" tabIndex={-1}>
      <Hero><AGTradingAnimation variant="home" size="large" /></Hero>

      <section className="home-products" aria-labelledby="home-products-heading">
        <ScrollReveal className="container">
          <div className="home-section-heading">
            <div>
              <div className="eyebrow"><span></span>The platform</div>
              <h2 id="home-products-heading">One intelligence platform. Distinct ways to explore.</h2>
            </div>
            <p>From conversational research to portfolio context, each product area has a defined role—and a clear indication of what is available.</p>
          </div>
          <div className="home-product-list">
            {productSummaries.map(({ path, title, focus, status }, index) => (
              <Link className="home-product-item" to={path} key={path}>
                <span className="home-product-number">{String(index + 1).padStart(2, '0')}</span>
                <span className="home-product-copy">
                  <strong>{title}</strong>
                  <span>{focus}</span>
                </span>
                <span className={`home-product-status${status === 'Available' ? ' is-available' : ''}`}>{status}</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            ))}
          </div>
        </ScrollReveal>
      </section>

      <section className="home-intelligence-vision" aria-labelledby="home-intelligence-heading">
        <ScrollReveal className="container">
          <div className="home-section-heading">
            <div>
              <div className="eyebrow"><span></span>Intelligence architecture · planned</div>
              <h2 id="home-intelligence-heading">A connected view of market evidence and risk.</h2>
            </div>
            <p>AG Markets’ product direction brings market context, analytical processing and risk review into one considered intelligence workflow.</p>
          </div>
          <div className="home-vision-grid">
            <AIIntelligenceWorkflow />
            <GlobalNetworkIllustration />
          </div>
        </ScrollReveal>
      </section>

      <section className="home-positioning home-academy" aria-labelledby="home-academy-heading">
        <ScrollReveal className="container home-positioning-grid">
          <div>
            <div className="eyebrow"><span></span>AG Academy · Available</div>
            <h2 id="home-academy-heading">A stronger foundation for every market question.</h2>
          </div>
          <div>
            <p>Four beginner courses take learners through currency markets, candlestick analysis, risk management and investing.</p>
            <ul className="home-course-list">
              <li>Introduction to Forex Trading</li>
              <li>Candlestick Fundamentals</li>
              <li>Introduction to Risk Management</li>
              <li>Introduction to Investing</li>
            </ul>
            <Link to="/academy">Explore AG Academy <ArrowRight size={14} /></Link>
          </div>
        </ScrollReveal>
      </section>

      <section className="home-methodology" aria-labelledby="home-methodology-heading">
        <ScrollReveal className="container">
          <div className="home-section-heading">
            <div>
              <div className="eyebrow"><span></span>A considered approach</div>
              <h2 id="home-methodology-heading">Good analysis makes its assumptions visible.</h2>
            </div>
            <p>Financial intelligence is not certainty. It is a clearer way to examine evidence, competing explanations and possible downside.</p>
          </div>
          <ol className="methodology-flow">
            {researchPrinciples.map((step, index) => (
              <li key={step.title}>
                <span className="methodology-index">0{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.copy}</p>
              </li>
            ))}
          </ol>
        </ScrollReveal>
      </section>

      <section className="home-membership home-final-cta" aria-labelledby="home-final-heading">
        <ScrollReveal className="container home-membership-inner">
          <div>
            <div className="eyebrow"><span></span>AG Markets Terminal</div>
            <h2 id="home-final-heading">Explore the intelligence platform.</h2>
            <p>Continue into AG Markets and discover the available tools and learning resources.</p>
          </div>
          <div className="home-final-actions">
            <Link className="button" to="/ai-intelligence">Explore the Platform <ArrowRight size={15} /></Link>
            <a className="button button-outline" href={applicationConfig.applicationUrl} target="_blank" rel="noopener noreferrer">Access Terminal</a>
          </div>
        </ScrollReveal>
      </section>
    </main>
  )
}
