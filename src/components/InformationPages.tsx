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
        label="Pricing"
        heading="Plans and payment information."
        intro="The plan catalogue lists Explorer as free and Pro and Elite as paid. Paid prices and plan differences are not listed here; review the full offer before purchase."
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
              <p className="pricing-price-detail">{plan.name === 'Explorer' ? 'Listed as a free option.' : 'Confirm the amount and terms before payment.'}</p>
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
            <h2>Confirm the offer before you pay</h2>
            <p>Review the complete transaction details in AG Markets Terminal before authorising a payment.</p>
          </div>
          <ul className="pricing-billing-details">
            <li>Confirm the selected plan, amount, currency, billing interval, payment provider, renewal and cancellation terms.</li>
            <li>Do not proceed if the amount or currency shown in the offer differs from the checkout.</li>
            <li>Plan-specific features are not outlined on this page; product availability is shown on each product page.</li>
            <li>Any refund or cancellation terms must be reviewed with the offer before purchase.</li>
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
        heading="Answers for your next step."
        intro="Find out what is available, how to access AG Markets and where to check plan and account details."
      />
      <section className="container faq-layout">
        <aside className="faq-aside"><h2>Explore the platform</h2><p>See what each intelligence area is designed to do and check its current availability.</p><Link to="/ai-intelligence">Explore AI Intelligence <ArrowRight size={15} /></Link></aside>
        <div className="faq-list">
          {faqItems.map((item, index) => (
            <details className="faq-item" key={item.question} open={index === 0}>
              <summary><span>{item.question}</span><span className="faq-plus" aria-hidden="true">+</span></summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </section>
      <section className="faq-contact"><div className="container"><h2>Need more information?</h2><p>Contact First Charter Group for product, company or privacy enquiries.</p><Link className="button button-outline" to="/contact">Contact First Charter Group</Link></div></section>
    </main>
  )
}

export function ContactPage() {
  return (
    <main className="information-page contact-page" id="main-content" tabIndex={-1}>
      <PageIntro
        label="Contact"
        heading="Contact First Charter Group."
        intro="For company, product or privacy enquiries, contact the operator of AG Markets using the details below."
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
          <h2>How can we help?</h2>
          <div><strong>Product and company enquiries</strong><p>Send your enquiry to the company email listed here.</p><a href={`mailto:${companyDetails.generalEmail}`}>{companyDetails.generalEmail} <ArrowRight size={15} /></a></div>
          <div><strong>Privacy requests</strong><p>Use “Privacy request” in the subject line so your message can be directed appropriately.</p></div>
          <div><strong>Account access</strong><p>For registration, sign-in or password recovery, visit AG Markets Terminal.</p><a href={applicationConfig.applicationUrl} target="_blank" rel="noopener noreferrer">Access Terminal <ArrowRight size={15} /></a></div>
          <p className="contact-boundary">Do not send passwords, payment details or sensitive financial information by email.</p>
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
