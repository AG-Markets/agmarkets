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
          <p>AG Markets is a financial intelligence product operated by First Charter Group (Pty) Ltd. Explore the public website for product information and education, and access the separate terminal for account-based product experiences.</p>
          <div className="hero-actions">
            <Link className="button" to="/ai-intelligence">Explore AG Intelligence <ArrowRight size={17} /></Link>
            <Link className="button button-outline" to="/academy">Explore AG Academy</Link>
          </div>
          <p className="hero-note">Product availability varies: some terminal modules are previews or in development, and live market data and AI services are not connected.</p>
        </div>
        {children}
      </div>
    </section>
  )
}
