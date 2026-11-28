import type { ReactNode } from 'react'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export function Hero({ children }: { children: ReactNode }) {
  return (
    <section className="hero" id="home">
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="eyebrow"><span></span>Market research with risk in view</div>
          <h1>Financial intelligence for <em>considered decisions.</em></h1>
          <p>AG Markets is a planned platform connecting market context, AI-assisted analysis, risk awareness, and financial education. This public website explains the product vision; it is not the operational application.</p>
          <div className="hero-actions">
            <Link className="button" to="/ai-intelligence">Explore AG Intelligence <ArrowRight size={17} /></Link>
            <Link className="button button-outline" to="/academy">Explore AG Academy</Link>
          </div>
          <p className="hero-note">All product demonstrations are illustrative. No live market data or trading service is provided here.</p>
        </div>
        {children}
      </div>
    </section>
  )
}
