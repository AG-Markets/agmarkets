import type { ReactNode } from 'react'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { applicationConfig } from '../config/application'

export function Hero({ children }: { children: ReactNode }) {
  return (
    <section className="hero" id="home">
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="eyebrow"><span></span>AG Markets · Financial intelligence</div>
          <h1>Financial intelligence for <em>traders and investors.</em></h1>
          <p>Explore a financial technology platform taking shape around market research, AI-assisted analysis, risk intelligence and investor insight. Four Academy courses are available now; each product area is clearly labelled by status.</p>
          <div className="hero-actions">
            <Link className="button" to="/ai-intelligence">Explore the Platform <ArrowRight size={17} /></Link>
            <a className="button button-outline" href={applicationConfig.applicationUrl} target="_blank" rel="noopener noreferrer">Access Terminal</a>
          </div>
        </div>
        {children}
      </div>
    </section>
  )
}
