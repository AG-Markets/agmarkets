# Internal legal and operational confirmations

This report is for company and South African legal review. It is not a public website page and should not be published as a website asset.

## Confirmed from available implementation

- The public site and Terminal are separate services. The Terminal supports registration with first name, last name, email and password; email confirmation; sign-in; password recovery; session restoration; and sign-out.
- Terminal authentication uses Supabase Authentication. The `profiles` migration defines account ID, first name, last name, email and timestamps, with row-level security intended to restrict profile access to its owner. Passwords are not profile fields.
- The Supabase client persists authentication sessions in browser local storage. A recovery-flow marker uses session storage. Academy progress, AI Analyst conversation history and a sidebar preference are also stored in local storage and are not cleared on sign-out.
- The active AI endpoint uses an unavailable provider; the OpenAI adapter is not connected to that endpoint. Market Intelligence currently has no connected live-data or research provider. Four Academy courses are available. Risk Intelligence, Trading Tools, Investor Intelligence and Performance Analytics are unavailable or in development.
- PayFast and Ozow checkout code exists, but checkout is disabled by default in the repository configuration. The repository documentation says the billing migration has not been applied to a database. This does not establish the current production configuration.
- No analytics or advertising integration was found in the website or Terminal application code. Both production root URLs returned HTTP 200 through Cloudflare and did not return a `Set-Cookie` header in the checked response. These observations do not establish all production provider-side logging, cookies, or response behavior.

## Confirm before publication or activation

### Company and privacy governance

- Verify the company name, CIPC registration number and address against current company records.
- Confirm whether an Information Officer or Deputy Information Officer has been appointed, the person’s authority, and the correct contact and escalation process. Ensure requests sent to the published general email are routed and handled appropriately.
- Confirm the account eligibility and minimum-age policy, including whether minors may register and what happens if a minor’s information is submitted.
- Approve a retention schedule for accounts, profiles, authentication records, email enquiries, application/security logs, billing records and locally stored user content. Confirm the account-closure and deletion process and any legal retention exceptions.
- Confirm the lawful basis for each processing purpose, the privacy-request workflow, identity checks, objection/withdrawal handling, complaint escalation and breach-response process.

### Production services and data handling

- Verify the production Supabase project, region, enabled authentication methods, email-confirmation and password-recovery configuration, deployed profile schema, row-level security, backups, logs, retention and deletion behavior.
- Identify the actual authentication email-delivery provider and confirm the messages, metadata, delivery logs, provider retention, processing locations and any international-transfer safeguards.
- Confirm what Cloudflare logs or security features are enabled for each domain, what request data is retained, retention periods, processing locations and applicable transfer safeguards.
- Confirm whether the supplied Gmail address is the actual mailbox, who can access it, whether messages are forwarded or shared, and the email provider’s retention and processing arrangements.
- Confirm any production analytics, monitoring, error-reporting, advertising, or other third-party integrations not visible in the reviewed application code.
- If AI, market data, research feeds or other modules are activated, identify each provider, data sent to it, purpose, location, retention, licensing restrictions and user disclosures before enabling the feature.

### Plans, payments and commercial terms

- Verify whether billing is enabled in production, whether the billing database migration is deployed, which checkout providers are live and approved, and whether PayFast recurring payments or Ozow recurring payments are enabled.
- Resolve the discrepancy between the Terminal catalogue’s USD price presentation and the billing backend’s ZAR configuration. Confirm the approved price, currency, tax treatment and availability of every plan before publishing amounts.
- Confirm what each plan actually entitles a customer to, whether plans differ, and whether current checkout accurately enforces those entitlements.
- Approve the billing interval, renewal, cancellation timing, failed-payment handling, refunds, chargebacks, receipts/invoices, taxes and consumer disclosures. Ensure the exact terms are shown before payment and match provider behavior.
- Confirm how payment-provider data is collected, what is stored by AG Markets, and the processors’ applicable notices and terms.

### South African legal review

- Obtain South African legal review of the Privacy Policy, Terms, Risk Disclosure, Financial Disclaimer and Cookie Policy, including POPIA roles and notices, Information Officer requirements, international transfers, retention and user rights.
- Obtain advice on the actual and planned services under FAIS and other financial-services laws. Confirm that product descriptions, public calculators, future AI/data features and marketing do not imply regulated activities, personalised advice, authorisation or guarantees.
- Review the eligibility wording, paid-plan presentation, cancellation/refund language, liability terms, governing law, dispute procedure and consumer/e-commerce disclosures for compliance and enforceability.

## Public-site changes made

The five policy pages now cover both `agmarkets.co.za` and `terminal.agmarkets.co.za`, describe verified account and storage behavior, distinguish current functions from unavailable or future features, and avoid asserting live payment activation, fixed paid prices, analytics use, regulatory authorisation or a named Information Officer. The pricing page directs users to the Terminal for any enabled checkout terms. Revisit these pages when any item above is confirmed or a service changes.
