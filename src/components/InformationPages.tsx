import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { applicationConfig } from '../config/application'
import { companyDetails } from '../config/company'
import type { LegalPage as LegalPageContent } from '../data/sitePages'
import { faqItems, legalNavigation, pricingPlans } from '../data/sitePages'

function PageIntro({ label, heading, intro }: { label: string; heading: string; intro: string }) {
  return (
    <div className="container info-page-intro">
      <nav className="breadcrumbs" aria-label="Breadcrumb"><Link to="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">{label}</span></nav>
      <div className="eyebrow"><span></span>{label}</div>
      <h1>{heading}</h1>
      <p>{intro}</p>
    </div>
  )
}

export function PricingPage() {
  return (
    <main className="information-page pricing-page" id="main-content" tabIndex={-1}>
      <PageIntro
        label="Plans"
        heading="Plan options in AG Markets Terminal."
        intro="AG Markets is the financial intelligence platform. Its Terminal is the customer environment for account access, available modules and any enabled billing. This public website does not process payments."
      />
      <section className="container pricing-detail-grid" aria-label="AG Markets subscription plans">
        {pricingPlans.map((plan, index) => {
          return (
            <article
              className={`pricing-detail-card${plan.name === 'Pro' ? ' pricing-detail-featured' : ''}${plan.name === 'Elite' ? ' pricing-detail-elite' : ''}`}
              key={plan.name}
            >
              <span className="pricing-tier">PLAN {String(index + 1).padStart(2, '0')}</span>
              <h2 id={`pricing-plan-${plan.name.toLowerCase()}`}>{plan.name}</h2>
              <p className="pricing-audience">{plan.audience}</p>
              <div className="pricing-price">
                <span className="pricing-price-amount">{plan.priceLabel}</span>
              </div>
              <p className="pricing-price-detail">{plan.name === 'Explorer' ? 'Catalogue listing; production availability is unverified.' : 'Paid amount and currency are not published pending confirmation.'}</p>
              <div className="pricing-card-footer">
                <a
                  className={plan.name === 'Pro' ? 'button' : 'button button-outline'}
                  href={applicationConfig.applicationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Access AG Markets Terminal"
                >Access Terminal <ArrowRight size={15} /></a>
              </div>
            </article>
          )
        })}
      </section>
      <section className="pricing-note">
        <div className="container pricing-note-inner">
          <div>
            <h2>Review terms before payment</h2>
            <p>Paid checkout, where enabled, is handled in AG Markets Terminal.</p>
          </div>
          <ul className="pricing-billing-details">
            <li>Explorer is listed as free in the Terminal plan catalogue.</li>
            <li>The reviewed Terminal catalogue displays USD-denominated prices, while its checkout configuration expects ZAR amounts. Production settings are unverified; do not proceed if the catalogue and checkout differ.</li>
            <li>Before authorizing payment, confirm the plan, amount, currency, interval, provider, renewal and cancellation terms in the Terminal checkout.</li>
            <li>Plan access flags in the reviewed implementation are the same across Explorer, Pro and Elite; unavailable modules are not made operational by a plan.</li>
            <li>The current plan entries do not unlock modules marked as previews or in development.</li>
            <li>This informational website does not accept payment or create a Terminal subscription.</li>
          </ul>
        </div>
      </section>
    </main>
  )
}

export function FaqPage() {
  return (
    <main className="information-page faq-page" id="main-content" tabIndex={-1}>
      <PageIntro
        label="Help & information"
        heading="Questions about AG Markets?"
        intro="These answers explain the public website, the AG Markets Terminal, current module availability and plan information."
      />
      <section className="container faq-layout">
        <aside className="faq-aside"><h2>Start with the product pages</h2><p>Each product page explains its terminal status and distinguishes implemented experiences from illustrative concepts.</p><Link to="/ai-intelligence">Explore AI Intelligence <ArrowRight size={15} /></Link></aside>
        <div className="faq-list">
          {faqItems.map((item, index) => (
            <details className="faq-item" key={item.question} open={index === 0}>
              <summary><span>{item.question}</span><span className="faq-plus" aria-hidden="true">+</span></summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </section>
      <section className="faq-contact"><div className="container"><h2>Still looking for an answer?</h2><p>First Charter Group (Pty) Ltd operates AG Markets. Use the official company email on the Contact page for general enquiries.</p><Link className="button button-outline" to="/contact">Contact information</Link></div></section>
    </main>
  )
}

export function ContactPage() {
  return (
    <main className="information-page contact-page" id="main-content" tabIndex={-1}>
      <PageIntro
        label="Contact"
        heading="Contact First Charter Group."
        intro="First Charter Group (Pty) Ltd is the South African company operating AG Markets. Use the official company email below for general enquiries."
      />
      <section className="container contact-layout">
        <div className="contact-card">
          <div className="eyebrow"><span></span>General enquiries</div>
          <h2>{companyDetails.legalName}</h2>
          <p><strong>Company registration number</strong><br />{companyDetails.registrationNumber}</p>
          <p><strong>Registered business address</strong><br />{companyDetails.registeredAddress}</p>
          <p><strong>General company enquiries</strong><br /><a href={`mailto:${companyDetails.generalEmail}`}>{companyDetails.generalEmail}</a></p>
          <p className="contact-unavailable">For a privacy request, use “Privacy request” in the subject line.</p>
        </div>
        <div className="contact-details">
          <h2>What this page can help with</h2>
          <div><strong>AG Markets</strong><p>AG Markets is the financial intelligence platform operated by {companyDetails.legalName}. This website explains the platform; customer accounts and available modules are in AG Markets Terminal.</p></div>
          <div><strong>Website feedback</strong><p>Use the general company enquiries email for product questions or website feedback.</p></div>
          <div><strong>Terminal access</strong><p>Register, verify your email, sign in, recover your password and access available modules in the AG Markets Terminal. This public website is for company, product and educational information.</p><a href={applicationConfig.applicationUrl} target="_blank" rel="noopener noreferrer">Access AG Markets Terminal <ArrowRight size={15} /></a></div>
          <p className="contact-boundary">Do not send passwords, payment details, or sensitive financial information through an unverified channel.</p>
        </div>
      </section>
    </main>
  )
}

export function LegalPage({ page }: { page: LegalPageContent }) {
  return (
    <main className="information-page legal-page" id="main-content" tabIndex={-1}>
      <PageIntro label={page.eyebrow} heading={page.heading} intro={page.intro} />
      <div className="container legal-layout">
        <aside className="legal-aside-stack">
          <nav className="legal-nav" aria-label="AG Markets policies"><strong>AG Markets policies</strong>{legalNavigation.map((item) => <Link key={item.path} to={item.path} className={item.path === page.path ? 'legal-current' : ''} aria-current={item.path === page.path ? 'page' : undefined}>{item.label}</Link>)}</nav>
        </aside>
        <article className="legal-content">
          <p><strong>Operator:</strong> AG Markets is the financial intelligence platform operated by {companyDetails.legalName} in South Africa. This website provides information; AG Markets Terminal is the customer environment.</p>
          <div className="legal-operator-details">
            <p><strong>Legal company name:</strong> {companyDetails.legalName}</p>
            <p><strong>Company registration number:</strong> {companyDetails.registrationNumber}</p>
            <p><strong>Registered business address:</strong> {companyDetails.registeredAddress}</p>
            <p><strong>General company enquiries:</strong> <a href={`mailto:${companyDetails.generalEmail}`}>{companyDetails.generalEmail}</a></p>
            <p><strong>Public website:</strong> <a href="https://agmarkets.co.za">agmarkets.co.za</a></p>
            <p><strong>AG Markets Terminal:</strong> <a href={applicationConfig.applicationUrl} target="_blank" rel="noopener noreferrer">terminal.agmarkets.co.za</a></p>
          </div>
          {page.sections.map((section) => (
            <section key={section.title}><h2>{section.title}</h2>{section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</section>
          ))}
          <section className="legal-sources" aria-labelledby="legal-sources-heading">
            <h2 id="legal-sources-heading">Related legislation and guidance</h2>
            <ul>{page.sources.map((source) => <li key={source.href}><a href={source.href} target="_blank" rel="noopener noreferrer">{source.label}</a></li>)}</ul>
          </section>
          <p className="legal-last-updated">Last updated: {page.lastUpdated}</p>
        </article>
      </div>
    </main>
  )
}

export function NotFoundPage() {
  return (
    <main className="information-page not-found-page" id="main-content" tabIndex={-1}>
      <div className="container not-found-content">
        <div className="eyebrow"><span></span>404 · Page not found</div>
        <h1>This page is not part of the AG Markets website.</h1>
        <p>Check the address or return to the homepage to explore the platform and its product pages.</p>
        <Link className="button" to="/">Back to Home <ArrowRight size={16} /></Link>
      </div>
    </main>
  )
}
