import type { ReactNode } from 'react'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { applicationConfig } from '../config/application'

export function Hero({ children }: { children: ReactNode }) {
  return (
    <section className="hero" id="home">
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="eyebrow"><span></span>Market research with risk in view</div>
          <h1>Financial intelligence for <em>considered decisions.</em></h1>
          <p>AG Markets is a financial intelligence platform operated by First Charter Group (Pty) Ltd. This website explains the platform; the AG Markets Terminal is the customer environment for account access and available modules.</p>
          <div className="hero-actions">
            <a className="button" href={applicationConfig.applicationUrl} target="_blank" rel="noopener noreferrer">Access Terminal <ArrowRight size={17} /></a>
            <Link className="button button-outline" to="/ai-intelligence">Explore the platform</Link>
          </div>
          <p className="hero-note">Four Academy courses are available in the Terminal. AI Analyst currently returns no AI response, Market Intelligence data sources are unavailable, and several other modules remain in development.</p>
        </div>
        {children}
      </div>
    </section>
  )
}
