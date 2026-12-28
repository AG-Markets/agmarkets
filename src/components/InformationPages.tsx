import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { applicationConfig } from '../config/application'
import { companyDetails } from '../config/company'
import type { LegalPage as LegalPageContent } from '../data/sitePages'
import { annualDiscountPercent, calculateAnnualPrice, faqItems, legalNavigation, pricingPlans } from '../data/sitePages'
import { useCookieConsent } from './CookieConsentContext'

const formatUsd = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 2,
})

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
  const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'annual'>('monthly')

  return (
    <main className="information-page pricing-page" id="main-content" tabIndex={-1}>
      <PageIntro
        label="Pricing"
        heading="Clear plans. Transparent catalogue prices."
        intro="Compare the Terminal catalogue’s Explorer, Pro and Elite options. Current product entitlements are the same across plans; module availability is shown on each product page."
      />
      <section className="container pricing-billing-controls" aria-label="Billing period selection">
        <div>
          <strong>Choose a billing period</strong>
          <span>Catalogue prices displayed in USD</span>
        </div>
        <div className="pricing-period-switch" role="group" aria-label="Billing interval">
          <button
            aria-pressed={billingPeriod === 'monthly'}
            className={billingPeriod === 'monthly' ? 'pricing-period-active' : ''}
            onClick={() => setBillingPeriod('monthly')}
            type="button"
          >
            Monthly
          </button>
          <button
            aria-pressed={billingPeriod === 'annual'}
            className={billingPeriod === 'annual' ? 'pricing-period-active' : ''}
            onClick={() => setBillingPeriod('annual')}
            type="button"
          >
            Annually <span>· Save {annualDiscountPercent}%</span>
          </button>
        </div>
      </section>
      <section className="container pricing-detail-grid" aria-label="AG Markets subscription plans">
        {pricingPlans.map((plan, index) => {
          const annualPrice = calculateAnnualPrice(plan.monthlyPriceUsd)
          const annualSavings = plan.monthlyPriceUsd * 12 - annualPrice
          const price = billingPeriod === 'annual' ? annualPrice : plan.monthlyPriceUsd
          const isPaid = plan.monthlyPriceUsd > 0

          return (
            <article
              className={`pricing-detail-card${plan.name === 'Pro' ? ' pricing-detail-featured' : ''}${plan.name === 'Elite' ? ' pricing-detail-elite' : ''}`}
              key={plan.name}
            >
              <span className="pricing-tier">PLAN {String(index + 1).padStart(2, '0')}</span>
              <h2 id={`pricing-plan-${plan.name.toLowerCase()}`}>{plan.name}</h2>
              <p className="pricing-audience">{plan.audience}</p>
              <div className="pricing-price">
                <span className="pricing-price-amount">{isPaid ? formatUsd.format(price) : 'Free'}</span>
                <span className="pricing-price-frequency">
                  {isPaid ? (billingPeriod === 'annual' ? '/ year' : '/ month') : 'No payment'}
                </span>
              </div>
              {isPaid ? (
                <div className="pricing-annual-details" aria-live="polite">
                  {billingPeriod === 'annual' ? (
                    <>
                      <p>{formatUsd.format(price / 12)} monthly equivalent</p>
                      <strong>Save {formatUsd.format(annualSavings)} per year ({annualDiscountPercent}%).</strong>
                    </>
                  ) : (
                    <>
                      <p>Annual catalogue price: {formatUsd.format(annualPrice)}</p>
                      <strong>Save {formatUsd.format(annualSavings)} per year with annual billing.</strong>
                    </>
                  )}
                </div>
              ) : (
                <p className="pricing-price-detail">No subscription payment required.</p>
              )}
              <div className="pricing-card-footer">
                <a
                  className={plan.name === 'Pro' ? 'button' : 'button button-outline'}
                  href={applicationConfig.applicationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Review the ${plan.name} plan in AG Markets Terminal`}
                >Explore in Terminal <ArrowRight size={15} /></a>
              </div>
            </article>
          )
        })}
      </section>
      <section className="container pricing-comparison" aria-labelledby="pricing-comparison-heading">
        <div className="pricing-comparison__heading">
          <div className="eyebrow"><span></span>Plan comparison</div>
          <h2 id="pricing-comparison-heading">Current entitlements are consistent across tiers.</h2>
          <p>Product status—not the subscription tier—determines which modules are currently available.</p>
        </div>
        <div className="pricing-comparison__table-wrap" role="region" tabIndex={0} aria-label="Scrollable plan comparison">
          <table>
            <caption>Comparison of current Explorer, Pro and Elite plan terms</caption>
            <thead>
              <tr><th scope="col">Plan detail</th><th scope="col">Explorer</th><th scope="col">Pro</th><th scope="col">Elite</th></tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Current product entitlements</th>
                <td>Same access</td><td>Same access</td><td>Same access</td>
              </tr>
              <tr>
                <th scope="row">Billing</th>
                <td>No payment</td><td>Monthly or annual</td><td>Monthly or annual</td>
              </tr>
              <tr>
                <th scope="row">Annual reduction</th>
                <td>Not applicable</td>
                <td>{annualDiscountPercent}% below twelve monthly payments</td>
                <td>{annualDiscountPercent}% below twelve monthly payments</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
      <section className="pricing-note">
        <div className="container pricing-note-inner">
          <div>
            <h2>Review the final amount in Terminal</h2>
            <p>The plan catalogue displays USD prices. Checkout uses an approved ZAR amount when payment is available; confirm the final currency and total before proceeding.</p>
          </div>
          <ul className="pricing-billing-details">
            <li>Payment availability depends on the current checkout configuration.</li>
            <li>Review the selected plan, amount, currency, billing interval, payment provider, renewal and cancellation terms in Terminal.</li>
            <li>Module availability is listed on product pages; no additional plan-specific entitlements are represented here.</li>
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

export function TrustCentrePage() {
  const { openPreferences } = useCookieConsent()

  return (
    <main className="information-page trust-page" id="main-content" tabIndex={-1}>
      <PageIntro
        label="Trust Centre"
        heading="Clear information about AG Markets."
        intro="Learn who operates AG Markets, how the public website handles consent, what AI Analyst can and cannot do, and how to get in touch."
      />
      <div className="container trust-grid">
        <section className="trust-card" aria-labelledby="trust-ownership">
          <div className="eyebrow"><span></span>Company ownership</div>
          <h2 id="trust-ownership">Operated by First Charter Group.</h2>
          <p>AG Markets is owned by {companyDetails.legalName}, registration number {companyDetails.registrationNumber}.</p>
          <nav className="trust-links" aria-label="Company information">
            <Link to="/about">About AG Markets <ArrowRight size={15} /></Link>
            <Link to="/contact">Contact the company <ArrowRight size={15} /></Link>
          </nav>
        </section>

        <section className="trust-card" aria-labelledby="trust-privacy">
          <div className="eyebrow"><span></span>Privacy and cookies</div>
          <h2 id="trust-privacy">Your public-site consent choices.</h2>
          <p>The public website does not set cookies or use optional analytics or advertising technologies. Its consent banner records your choice in browser local storage; Accept All, Reject Non-Essential and Save Preferences currently leave only that necessary choice record. If browser storage is unavailable, the site remains usable but may ask again.</p>
          <nav className="trust-links" aria-label="Privacy policies">
            <Link to="/privacy-policy">Privacy Policy <ArrowRight size={15} /></Link>
            <Link to="/cookie-policy">Cookie Policy <ArrowRight size={15} /></Link>
          </nav>
          <button
            className="button button-outline trust-settings-button"
            type="button"
            onClick={(event) => openPreferences(event.currentTarget)}
          >
            Open Cookie Settings
          </button>
        </section>

        <section className="trust-card" aria-labelledby="trust-ai">
          <div className="eyebrow"><span></span>Responsible AI</div>
          <h2 id="trust-ai">An intended research aid, not advice.</h2>
          <p><strong>Available now:</strong> The AI Analyst conversation interface is present, but its service is unavailable and it currently generates no AI responses. A separate local, input-driven risk estimator is available; it is not AI market analysis and is not connected to live prices.</p>
          <p><strong>Product direction:</strong> AI Analyst is intended to help people explore market questions, compare interpretations and keep evidence distinct from generated analysis. These are intended capabilities, not currently available functionality. Any future output could be incomplete or wrong and should not be treated as a recommendation, trade instruction or substitute for independent judgement.</p>
          <p>AG Markets does not provide regulated financial advice. See the <Link to="/financial-disclaimer">Financial Disclaimer</Link>.</p>
        </section>

        <section className="trust-card" aria-labelledby="trust-risk">
          <div className="eyebrow"><span></span>Financial risk</div>
          <h2 id="trust-risk">Understand the limits.</h2>
          <p>Financial markets involve risk. AG Markets provides general information and education, not personalised financial advice, brokerage or trade execution.</p>
          <nav className="trust-links" aria-label="Financial disclosures">
            <Link to="/risk-disclosure">Risk Disclosure <ArrowRight size={15} /></Link>
            <Link to="/financial-disclaimer">Financial Disclaimer <ArrowRight size={15} /></Link>
          </nav>
        </section>

        <section className="trust-card trust-contact-card" aria-labelledby="trust-contact">
          <div className="eyebrow"><span></span>Contact</div>
          <h2 id="trust-contact">Raise a privacy or security concern.</h2>
          <p>Contact {companyDetails.legalName} at <a href={`mailto:${companyDetails.generalEmail}`}>{companyDetails.generalEmail}</a>. For a privacy request, include “Privacy request” in the subject line. Please do not email passwords, payment details or other sensitive information.</p>
          <Link className="button button-outline" to="/contact">Contact details <ArrowRight size={15} /></Link>
        </section>
      </div>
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
