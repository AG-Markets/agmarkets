import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { FinancialDemonstrations } from './FinancialDemonstrations'
import { ScrollReveal } from './ScrollReveal'
import type { MarketingPage as MarketingPageContent } from '../data/sitePages'
import { applicationConfig } from '../config/application'
import { companyDetails } from '../config/company'

export function MarketingPage({ page }: { page: MarketingPageContent }) {
  const isAbout = page.path === '/about'

  return (
    <main className={`marketing-page marketing-page-${page.variant}`} id="main-content" tabIndex={-1}>
      <section className="page-hero">
        <div className="container page-hero-grid">
          <div className="page-hero-copy">
            <nav className="breadcrumbs" aria-label="Breadcrumb">
              <Link to="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">{page.label}</span>
            </nav>
            <div className="eyebrow"><span></span>{page.eyebrow}</div>
            <h1>{page.heading}</h1>
            <p className="page-intro">{page.intro}</p>
            <div className="page-actions">
              <a className="button" href={applicationConfig.applicationUrl} target="_blank" rel="noopener noreferrer">
                Access Terminal <ArrowRight size={16} />
              </a>
              {isAbout ? (
                <Link className="button button-outline" to="/contact">Contact the company</Link>
              ) : (
                <a className="button button-outline" href="#page-content">Explore this area</a>
              )}
            </div>
          </div>
          {isAbout ? (
            <aside className="about-summary" aria-label="Company information">
              <div>
                <span>OPERATOR</span>
                <strong>{companyDetails.legalName}</strong>
                <span className="company-detail">Company registration number: {companyDetails.registrationNumber}</span>
                <span className="company-detail">Registered address: {companyDetails.registeredAddress}</span>
                <a href={`mailto:${companyDetails.generalEmail}`}>{companyDetails.generalEmail}</a>
              </div>
            </aside>
          ) : page.availability ? (
            <aside className="page-preview" aria-label={`${page.label} availability`}>
              <div className="preview-topline">
                <div><small>PRODUCT AVAILABILITY</small><strong>{page.availability.label}</strong></div>
                <span className="preview-status">{page.availability.label === 'Available' ? 'READY' : 'STATUS'}</span>
              </div>
              <p className="preview-copy">{page.availability.note}</p>
            </aside>
          ) : null}
        </div>
      </section>

      <section className="page-section page-features" id="page-content">
        <ScrollReveal className="container">
          <div className="page-section-heading">
            <div className="eyebrow"><span></span>{isAbout ? 'Company perspective' : page.label}</div>
            <h2>{page.contentHeading}</h2>
            <p>{page.contentIntro}</p>
          </div>
          <ul className="page-capability-list">
            {page.contentSections.map((section) => (
              <li key={section.title}>
                <h3>{section.title}</h3>
                <p>{section.copy}</p>
              </li>
            ))}
          </ul>
          {isAbout && <p className="page-body-copy">For company and product enquiries, visit the <Link to="/contact">Contact page</Link>.</p>}
        </ScrollReveal>
      </section>

      {!isAbout && page.path !== '/academy' && <FinancialDemonstrations path={page.path} />}
    </main>
  )
}
