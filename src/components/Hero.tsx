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
          <h1>Financial intelligence, <em>with availability in focus.</em></h1>
          <p>AG Markets presents financial education and distinct product areas for traders and investors. The current status of each Terminal module is stated on its page.</p>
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
