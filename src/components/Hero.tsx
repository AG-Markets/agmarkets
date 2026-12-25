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
          <h1>Financial intelligence, <em>with context before conviction.</em></h1>
          <p>For traders and investors seeking market context, risk awareness and a stronger foundation in financial knowledge.</p>
          <div className="hero-actions">
            <Link className="button" to="/about">Explore the Platform <ArrowRight size={17} /></Link>
            <a className="button button-outline" href={applicationConfig.applicationUrl} target="_blank" rel="noopener noreferrer">Access Terminal</a>
          </div>
        </div>
        {children}
      </div>
    </section>
  )
}
