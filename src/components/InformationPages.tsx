import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { applicationConfig } from '../config/application'
import { companyDetails } from '../config/company'
import type { LegalPage as LegalPageContent } from '../data/sitePages'
import { faqItems, legalNavigation, pricingPlans } from '../data/sitePages'

type BillingPeriod = 'monthly' | 'annual'

const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })

function roundToCents(value: number) {
  return Math.round((value + Number.EPSILON) * 100) / 100
}

function PageIntro({ label, heading, intro }: { label: string; heading: string; intro: string }) {
  return (
    <div className="container info-page-intro">
      <nav className="breadcrumbs" aria-label="Breadcrumb"><Link to="/">Home</Link><span aria-hidden="true">/</span><span>{label}</span></nav>
      <div className="eyebrow"><span></span>{label}</div>
      <h1>{heading}</h1>
      <p>{intro}</p>
    </div>
  )
}

export function PricingPage() {
  const [billingPeriod, setBillingPeriod] = useState<BillingPeriod>('monthly')

  return (
    <main className="information-page pricing-page" id="main-content" tabIndex={-1}>
      <PageIntro
        label="Membership"
        heading="Published prices for Explorer, Pro, and Elite."
        intro="Explorer is free. Pro is $15 per month or $126 per year, and Elite is $25 per month or $210 per year. Annual billing is 30% below twelve monthly payments. Terminal configuration currently grants the same feature entitlements across plans; module availability varies."
      />
      <div className="container pricing-billing">
        <div className="pricing-billing-copy">
          <strong>Choose your billing period</strong>
          <p>Save 30% when you choose annual billing.</p>
        </div>
        <div className="pricing-period-switch" role="group" aria-label="Select billing period">
          <button
            type="button"
            className={billingPeriod === 'monthly' ? 'pricing-period-active' : ''}
            aria-pressed={billingPeriod === 'monthly'}
            onClick={() => setBillingPeriod('monthly')}
          >
            Monthly
          </button>
          <button
            type="button"
            className={billingPeriod === 'annual' ? 'pricing-period-active' : ''}
            aria-pressed={billingPeriod === 'annual'}
            onClick={() => setBillingPeriod('annual')}
          >
            Annually <span>Save 30%</span>
          </button>
        </div>
      </div>
      <section className="container pricing-detail-grid" aria-label="AG Markets subscription plans">
        {pricingPlans.map((plan, index) => {
          const isFree = plan.monthlyPrice === 0
          const annualPrice = roundToCents(plan.monthlyPrice * 12 * 0.7)
          const annualSavings = roundToCents(plan.monthlyPrice * 12 - annualPrice)
          const effectiveMonthlyPrice = roundToCents(annualPrice / 12)
          const displayedPrice = isFree
            ? 'Free'
            : usd.format(billingPeriod === 'annual' ? annualPrice : plan.monthlyPrice)

          return (
            <article
              className={`pricing-detail-card${plan.name === 'Pro' ? ' pricing-detail-featured' : ''}${plan.name === 'Elite' ? ' pricing-detail-elite' : ''}`}
              key={plan.name}
            >
              <span className="pricing-tier">PLAN {String(index + 1).padStart(2, '0')}</span>
              <h2 id={`pricing-plan-${plan.name.toLowerCase()}`}>{plan.name}</h2>
              <p className="pricing-audience">{plan.audience}</p>
              <div className="pricing-price">
                <span className="pricing-price-amount">{displayedPrice}</span>
                {!isFree && <span className="pricing-price-frequency">{billingPeriod === 'annual' ? 'billed annually' : '/ month'}</span>}
              </div>
              {isFree ? (
                <p className="pricing-price-detail">No subscription payment required.</p>
              ) : billingPeriod === 'annual' ? (
                <div className="pricing-annual-details">
                  <p>{usd.format(effectiveMonthlyPrice)}/month effective</p>
                  <strong>Save {usd.format(annualSavings)} per year</strong>
                </div>
              ) : (
                <p className="pricing-price-detail">Monthly subscription, billed monthly.</p>
              )}
              <p className="pricing-entitlements">Terminal configuration currently grants the same feature entitlements across plans; availability varies by module.</p>
              <div className="pricing-card-footer">
                <a
                  className={plan.name === 'Pro' ? 'button' : 'button button-outline'}
                  href={applicationConfig.applicationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Access AG Markets Terminal for ${plan.name}`}
                >Access Terminal <ArrowRight size={15} /></a>
              </div>
            </article>
          )
        })}
      </section>
      <section className="pricing-note">
        <div className="container pricing-note-inner">
          <div>
            <h2>Billing and availability</h2>
            <p>These are terminal list prices, not confirmation of live checkout.</p>
          </div>
          <ul className="pricing-billing-details">
            <li>Explorer is free.</li>
            <li>Terminal billing supports monthly and annual intervals; annual prices are 30% below twelve monthly payments.</li>
            <li>The terminal contains account billing and checkout interfaces, but live checkout availability and payment-provider readiness have not been verified.</li>
            <li>Renewal may be recurring or prepaid with manual renewal depending on provider and account configuration. Confirm the billing mode, cancellation, tax, and payment terms in the terminal before purchase.</li>
            <li>This public website does not process payments. The same configured feature entitlements apply to Explorer, Pro, and Elite; module availability varies independently of plan.</li>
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
        intro="These answers explain the public website, the AG Markets terminal, current module availability, and published prices."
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
        intro="First Charter Group (Pty) Ltd is the South African parent company and operator of AG Markets. Use the official company email below for general enquiries."
      />
      <section className="container contact-layout">
        <div className="contact-card">
          <div className="eyebrow"><span></span>General enquiries</div>
          <h2>{companyDetails.legalName}</h2>
          <p><strong>CIPC Registration No.</strong><br />{companyDetails.registrationNumber}</p>
          <p><strong>Registered business address</strong><br />{companyDetails.registeredAddress}</p>
          <p><strong>General company enquiries</strong><br /><a href={`mailto:${companyDetails.generalEmail}`}>{companyDetails.generalEmail}</a></p>
          <p className="contact-unavailable">This general enquiries address has not been confirmed as the Information Officer's email.</p>
        </div>
        <div className="contact-details">
          <h2>What this page can help with</h2>
          <div><strong>AG Markets</strong><p>AG Markets is a financial intelligence product operated by {companyDetails.legalName}.</p></div>
          <div><strong>Website feedback</strong><p>Use the general company enquiries email for product questions or website feedback.</p></div>
          <div><strong>Terminal access</strong><p>Access the separate AG Markets terminal for account services. This public website does not provide login, account support, or password recovery.</p><a href={applicationConfig.applicationUrl} target="_blank" rel="noopener noreferrer">Access AG Markets Terminal <ArrowRight size={15} /></a></div>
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
          <nav className="legal-nav" aria-label="Website policies"><strong>Website policies</strong>{legalNavigation.map((item) => <Link key={item.path} to={item.path} className={item.path === page.path ? 'legal-current' : ''}>{item.label}</Link>)}</nav>
        </aside>
        <article className="legal-content">
          <div className="draft-banner" role="note">
            <strong>Draft policy — not approved or adopted</strong>
            <span>This page is not ready for publication as a final policy. Confirm the items below and obtain qualified legal review before relying on it.</span>
          </div>
          <p><strong>Operator:</strong> AG Markets is a financial intelligence product operated by {companyDetails.legalName} in South Africa.</p>
          <div className="legal-operator-details">
            <p><strong>Legal company name:</strong> {companyDetails.legalName}</p>
            <p><strong>CIPC Registration No.:</strong> {companyDetails.registrationNumber}</p>
            <p><strong>Registered business address:</strong> {companyDetails.registeredAddress}</p>
            <p><strong>General company enquiries:</strong> <a href={`mailto:${companyDetails.generalEmail}`}>{companyDetails.generalEmail}</a></p>
            <p>The general enquiries email is not represented as the Information Officer's email.</p>
          </div>
          <dl className="legal-metadata">
            <div><dt>Version</dt><dd>{page.version}</dd></div>
            <div><dt>Prepared</dt><dd>{page.prepared}</dd></div>
            <div><dt>Effective date</dt><dd>{page.effectiveDate}</dd></div>
          </dl>
          {page.sections.map((section) => (
            <section key={section.title}><h2>{section.title}</h2>{section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</section>
          ))}
          <section className="legal-blockers" aria-labelledby="legal-blockers-heading">
            <h2 id="legal-blockers-heading">Items to resolve before adoption</h2>
            <ul>{page.publicationBlockers.map((blocker) => <li key={blocker}>{blocker}</li>)}</ul>
          </section>
          <section className="legal-sources" aria-labelledby="legal-sources-heading">
            <h2 id="legal-sources-heading">Official sources and guidance</h2>
            <ul>{page.sources.map((source) => <li key={source.href}><a href={source.href} target="_blank" rel="noopener noreferrer">{source.label}</a></li>)}</ul>
          </section>
          <p className="legal-last-updated">{page.version} · Prepared {page.prepared} · Effective date not set</p>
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
