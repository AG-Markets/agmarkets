export { marketingPages } from './marketingPages'
export type { MarketingPage } from './marketingPages'

export interface LegalPage {
  path: string
  label: string
  title: string
  description: string
  eyebrow: string
  heading: string
  intro: string
  lastUpdated: string
  sections: { title: string; paragraphs: string[] }[]
  sources: { label: string; href: string }[]
}

const legalPolicyUpdatedOn = '26 December 2026'
const cookiePolicyUpdatedOn = '27 December 2026'

const legalSources = {
  popia: {
    label: 'Protection of Personal Information Act 4 of 2013 — Information Regulator',
    href: 'https://inforegulator.org.za/acts/',
  },
  popiaRegulations2025: {
    label: 'POPIA Regulations amendment, Notice 6126, Government Gazette 52523 (17 April 2025)',
    href: 'https://www.justice.gov.za/legislation/notices/2025/20250417-gg52523gon6126-POPIA-Regulations-Amendment.pdf',
  },
  regulatorPopia: {
    label: 'Information Regulator: POPIA information and guidance',
    href: 'https://inforegulator.org.za/popia/',
  },
  cpa: {
    label: 'Consumer Protection Act 68 of 2008 — South African Government',
    href: 'https://www.gov.za/documents/consumer-protection-act',
  },
  ecta: {
    label: 'Electronic Communications and Transactions Act 25 of 2002 — South African Government',
    href: 'https://www.gov.za/documents/electronic-communications-and-transactions-act',
  },
  fais: {
    label: 'Financial Advisory and Intermediary Services Act 37 of 2002 — South African Government',
    href: 'https://www.gov.za/documents/financial-advisory-and-intermediary-services-act',
  },
  fscaSearch: {
    label: 'FSCA search for authorised Financial Services Providers',
    href: 'https://www.fsca.co.za/Entity-Persons-Search/?iframe_target=financial-services-providers',
  },
}

export const legalPages: LegalPage[] = [
  {
    path: '/privacy-policy',
    label: 'Privacy Policy',
    title: 'Privacy Policy | AG Markets',
    description: 'How First Charter Group (Pty) Ltd handles personal information across agmarkets.co.za and the AG Markets Terminal.',
    eyebrow: 'Privacy',
    heading: 'Privacy Policy',
    intro: 'This policy explains how First Charter Group (Pty) Ltd handles personal information on the AG Markets public website and in the AG Markets Terminal customer environment.',
    lastUpdated: legalPolicyUpdatedOn,
    sections: [
      {
        title: 'Responsible party and scope',
        paragraphs: [
          'AG Markets is the financial intelligence platform operated by First Charter Group (Pty) Ltd (registration number 2026/022549/07), STAND NO. 20, SASELAMANI, LIMPOPO, 0928, SOUTH AFRICA. The company is responsible for personal information processed for the platform.',
          'This policy covers both agmarkets.co.za, the corporate, marketing and informational website, and terminal.agmarkets.co.za, the operational customer environment where users register, verify an email address, sign in, manage an account and access platform modules. It also covers enquiries sent to firstchartergroup@gmail.com.',
        ],
      },
      {
        title: 'Registration, authentication and profile information',
        paragraphs: [
          'The Terminal registration form requests your first name, last name, email address and password. The names are sent as Supabase Auth user metadata. The account profile contains the account identifier, first name, last name, email address, and record-creation and update timestamps. The profile record does not contain a password.',
          'The password is submitted to Supabase Authentication for account creation and sign-in; AG Markets does not place it in the profile record or its own browser-storage keys. Supabase Auth handles email confirmation, sign-in, session restoration and password-recovery requests. Email verification is required before access to private workspaces. Confirmation and recovery messages use the email-delivery configuration for the service.',
          'The public website does not provide account registration or sign-in. If you email the company, it receives your sender address, message and any information you choose to include so it can respond and handle the enquiry. Do not email passwords, payment credentials or unnecessary sensitive financial information.',
        ],
      },
      {
        title: 'Browser storage and product activity',
        paragraphs: [
          'The Terminal uses the Supabase client’s default browser session persistence, which stores authentication session data in local storage. It also uses session storage for a short-lived password-recovery flow marker. These are browser storage mechanisms, not cookies.',
          'The Terminal saves AG AI Analyst conversation history, including questions and any responses, in user-specific local storage on the device. Academy lesson progress and the collapsed-sidebar preference are also stored locally. Signing out does not automatically clear this content; you can remove it by clearing the site’s browser storage. The public marketing website does not intentionally use browser storage.',
          'When you submit a question in AI Analyst, the question and recent conversation context are sent to the Terminal API. The current AI service returns unavailable and provides no AI response; questions are not sent to OpenAI. Market Intelligence has no connected live market-data or research provider.',
        ],
      },
      {
        title: 'Billing information and future features',
        paragraphs: [
          'When paid checkout is enabled and you start a transaction, billing records may include your account identifier, plan, billing interval, payment provider, amount, currency, payment or subscription status, provider references and transaction timestamps. Payment details requested on a hosted checkout are processed by the selected provider under its own privacy terms. AG Markets does not request card numbers in its Terminal profile.',
          'No analytics or advertising integration was identified in the reviewed website or Terminal application code. This source review does not establish whether production infrastructure or provider-side services collect additional information. Any new feature or processing purpose should be assessed and disclosed before activation.',
        ],
      },
      {
        title: 'Service providers, security and international processing',
        paragraphs: [
          'The websites are served through Cloudflare. The Terminal uses Supabase Authentication and a Supabase profile database. PayFast and Ozow are payment providers where offered in Terminal checkout. Profile database access rules are designed to limit each profile to its account owner.',
          'The account profile does not include visitor IP addresses or browser fingerprints. The Terminal API produces limited operational event/error logs and request identifiers. Cloudflare, Supabase, email and payment providers may separately process connection or transaction information to deliver their services. Provider logging, retention and processing locations depend on their service settings; information may be processed outside South Africa. No specific data-residency location is promised in this policy.',
        ],
      },
      {
        title: 'Purposes, lawful grounds, retention and deletion',
        paragraphs: [
          'Personal information is used to create and administer accounts, verify email addresses, authenticate users, restore sessions, recover passwords, provide account and learning features, answer enquiries, protect the service, and meet applicable legal obligations. Depending on the purpose and circumstances, processing may be necessary to take steps at your request or perform an account service, comply with law, rely on consent, or pursue a legitimate interest where permitted by POPIA.',
          'Browser-stored session data, conversations, course progress and preferences remain until cleared through the browser or application. Account and profile information is retained while needed to provide the account and for any applicable legal obligation. There is no self-service account-deletion control; contact the company to request account closure or exercise a privacy right. Records may be retained where lawfully required.',
          'Profile access rules limit account holders to their own profile records. No security certification or absolute security guarantee is made. Use a private, updated device, protect your password and sign out on shared devices. No online transmission or storage system can be guaranteed completely secure.',
        ],
      },
      {
        title: 'Privacy requests and complaints',
        paragraphs: [
          'Subject to POPIA and other applicable law, you may request access to your personal information, correction or deletion where legally available, object to certain processing, and withdraw consent where consent is the applicable ground. Requests may be subject to identity checks and lawful exceptions. You may complain to South Africa’s Information Regulator through its official channels linked below.',
          'For a privacy request, email firstchartergroup@gmail.com with “Privacy request” in the subject, or write to the company at the registered address above.',
        ],
      },
      {
        title: 'Children and account eligibility',
        paragraphs: [
          'The Terminal registration form does not request a date of birth or check a user’s age. If you believe a child’s personal information has been submitted, contact the company at the address above.',
        ],
      },
      {
        title: 'Policy updates',
        paragraphs: [
          'This policy may be updated when the platform, providers or applicable law change. The current version and its revision date will appear on this page. Material changes should be communicated through an appropriate channel.',
        ],
      },
    ],
    sources: [legalSources.popia, legalSources.popiaRegulations2025, legalSources.regulatorPopia],
  },
  {
    path: '/terms',
    label: 'Terms and Conditions',
    title: 'Terms and Conditions | AG Markets',
    description: 'Terms for AG Markets and the operational Terminal customer environment.',
    eyebrow: 'Terms',
    heading: 'Terms and Conditions',
    intro: 'These terms apply to AG Markets and the Terminal customer environment operated by First Charter Group (Pty) Ltd. The public website explains the platform; account registration and platform access take place in the Terminal.',
    lastUpdated: legalPolicyUpdatedOn,
    sections: [
      {
        title: 'Accounts, eligibility and verification',
        paragraphs: [
          'AG Markets is the platform; agmarkets.co.za is its corporate, marketing and informational website, and terminal.agmarkets.co.za is the operational customer environment. By creating or using a Terminal account, you agree to these terms and the Privacy Policy. If you do not agree, do not create or use an account.',
          'Provide accurate first name, last name and email details, keep them current, choose a password that meets the displayed requirements, and verify your email address. Email verification confirms control of that email address; it is not identity-document or financial-services verification. The registration form does not check age. You must be legally able to enter an agreement; contact the company if you are uncertain about account eligibility.',
          'Keep your password and active sessions secure, do not share access, and notify the company promptly if you suspect unauthorized use. The Terminal supports password recovery and sign-out. You remain responsible for activity through your account except where applicable law provides otherwise.',
        ],
      },
      {
        title: 'Terminal access, modules and acceptable use',
        paragraphs: [
          'The Terminal provides account access and available platform modules. Four Academy courses are available: Introduction to Forex Trading, Candlestick Fundamentals, Introduction to Risk Management, and Introduction to Investing. AI Analyst currently returns no AI response; Market Intelligence data and research sources are unavailable. Risk Intelligence, Trading Tools, Investor Intelligence and Performance Analytics are in development. A module link or plan entitlement does not mean an unavailable service is operational.',
          'Use the platform only lawfully and do not interfere with its operation, attempt unauthorized access, introduce malicious code, misuse another user’s information, or infringe intellectual-property or other rights. Do not use any output as a substitute for independent verification, professional judgement or advice. The Terminal does not connect to a brokerage or execute trades.',
        ],
      },
      {
        title: 'Plans, subscriptions and payments',
        paragraphs: [
          'The reviewed Terminal plan catalogue lists Explorer as free and Pro and Elite as paid plans. The plan access flags in the reviewed implementation are the same across all three plans; those flags do not make preview or development modules operational. Production pricing and entitlements have not been independently confirmed.',
          'The reviewed Terminal code supports PayFast and Ozow integrations and gates checkout on environment configuration. This does not confirm that checkout is enabled in production. The public website does not accept payment. Before authorizing a Terminal checkout, verify the exact plan, amount, currency, billing period, payment provider, whether payment is prepaid or recurring, and the renewal and cancellation terms displayed for that transaction. Do not proceed if the plan catalogue and checkout details conflict.',
          'Payment details entered on a hosted checkout are processed by the selected provider under its terms. Terminal billing records may include account, plan, interval, provider, amount, currency, payment/subscription status, provider references and timestamps. Any applicable refund terms must be displayed with the offer; these terms do not promise a refund or exclude statutory rights.',
        ],
      },
      {
        title: 'Intellectual property and third-party services',
        paragraphs: [
          'AG Markets names, marks, software, design, educational content and other materials are owned by or licensed to the relevant rights holder. These terms grant only the limited right to access the platform for its intended use and do not transfer intellectual-property ownership. Third-party names and marks remain with their owners.',
          'The Terminal relies on third-party services for authentication and database functionality and may, when enabled, direct you to a payment provider. Those services have their own terms and privacy policies. The operator does not control third-party services and is not responsible for their independent acts, subject to rights that applicable law preserves.',
        ],
      },
      {
        title: 'Availability, suspension and termination',
        paragraphs: [
          'Access may be interrupted for maintenance, security, provider outages or other operational reasons. The operator may suspend or restrict an account where reasonably necessary to protect users, comply with law, investigate misuse or address a material breach. Where appropriate and lawful, the user will be notified.',
          'You may stop using the service and request account closure through the company; the Terminal does not currently provide a self-service account-deletion control. The operator may update these terms and will publish the revised version and date here. Material changes to account or paid-service terms should be presented through an appropriate channel before they take effect.',
        ],
      },
      {
        title: 'Disclaimers, liability and disputes',
        paragraphs: [
          'AG Markets is positioned as a financial intelligence platform. The reviewed Terminal implementation provides account access and four Academy courses; its AI response and Market Intelligence research data are unavailable, and other listed modules are in development or unavailable. The platform does not provide personal financial advice, portfolio management, brokerage, custody, dealing or trade execution. General information and educational outputs may be incomplete or incorrect and are not guaranteed to be current or suitable for you.',
          'To the extent permitted by law, the operator is not liable for indirect loss or decisions made solely in reliance on general information. Nothing in these terms excludes liability, a consumer right or a remedy that applicable law does not permit to be excluded or limited.',
          'These terms are governed by the laws of South Africa, subject to mandatory legal protections and applicable jurisdictional rules. First raise a dispute with the company at firstchartergroup@gmail.com so the parties can attempt to resolve it; this does not prevent either party from using a lawful complaint or dispute-resolution process.',
        ],
      },
    ],
    sources: [legalSources.cpa, legalSources.ecta, legalSources.fais],
  },
  {
    path: '/risk-disclosure',
    label: 'Risk Disclosure',
    title: 'Risk Disclosure | AG Markets',
    description: 'General disclosure of market, data and technology risks when using AG Markets information and educational material.',
    eyebrow: 'Risk Disclosure',
    heading: 'Financial markets involve risk.',
    intro: 'Using AG Markets Terminal for financial research does not remove market, information, technology or decision-making risk. This disclosure is general and cannot describe every risk of every instrument or strategy.',
    lastUpdated: legalPolicyUpdatedOn,
    sections: [
      {
        title: 'Market volatility, instruments and leverage',
        paragraphs: [
          'Financial markets can move sharply, gap or become illiquid. Foreign exchange, contracts for difference (CFDs), equities, indices, commodities and other instruments each have distinct market, issuer, counterparty and liquidity risks. Their mention does not mean AG Markets offers, arranges or recommends them.',
          'Leverage magnifies exposure and can magnify losses. Depending on the instrument and contract, you may lose some or all of the capital committed and, in some cases, more than the amount initially deposited. Understand the terms and risks of any instrument with its provider before acting.',
        ],
      },
      {
        title: 'Data, research and information risks',
        paragraphs: [
          'Information can be incomplete, inaccurate, stale, delayed or unavailable. In the reviewed Terminal implementation, Market Intelligence reports that its data and research sources are unavailable, and no live market-data feed is connected. Production configuration has not been independently verified. If sources are connected, their coverage, timing, methodology and third-party dependencies may affect completeness and accuracy.',
          'Past performance, historical patterns, estimates and projections are not reliable indicators of future results. Charts, example prices and scenarios on the public website may be hypothetical and are not executable quotes, guaranteed levels or predictions.',
        ],
      },
      {
        title: 'Technology, third-party and automated-output risks',
        paragraphs: [
          'Internet, device, hosting, authentication or provider failures can interrupt access, delay or corrupt information, or prevent an action from completing. A display or request confirmation is not proof that a third party completed a transaction. The Terminal does not connect to a brokerage or execute trades.',
          'The reviewed AI Analyst implementation returns no AI-generated answer because its service provider is unavailable; production configuration has not been independently verified. If AI features are enabled, generated text may be inaccurate, incomplete, biased or unrelated to current conditions; it may not be independently verified and must not be treated as a signal, recommendation or trade instruction. No automated or algorithmic trading output is provided in the reviewed implementation.',
          'If third-party market or research data is added, outages, licensing limits, errors, changes in coverage and delays at those providers may affect Terminal information. Users should independently confirm important information with current authoritative sources.',
        ],
      },
      {
        title: 'No suitability assessment or performance promise',
        paragraphs: [
          'AG Markets information does not assess your objectives, financial position, knowledge, experience or risk tolerance. No performance, accuracy, profitability or investment result is guaranteed. Consider whether any financial decision is appropriate for you and seek independent professional advice where needed.',
        ],
      },
      {
        title: 'No order execution or regulatory representation',
        paragraphs: [
          'The Terminal does not provide brokerage connectivity or execute trades. Company registration does not establish that AG Markets or First Charter Group (Pty) Ltd holds a financial-services licence or regulatory authorisation. No such licence or authorisation is represented by this website or Terminal.',
        ],
      },
      {
        title: 'Important limitation',
        paragraphs: [
          'This disclosure is not exhaustive and does not replace the terms of a product or independent professional advice. Nothing in it excludes a right or remedy that applicable law does not permit to be excluded.',
        ],
      },
    ],
    sources: [legalSources.fais, legalSources.fscaSearch, legalSources.cpa],
  },
  {
    path: '/financial-disclaimer',
    label: 'Financial Disclaimer',
    title: 'Financial Disclaimer | AG Markets',
    description: 'AG Markets provides general financial information and education, not personalised advice, brokerage or trade execution.',
    eyebrow: 'Financial Disclaimer',
    heading: 'Information, not individual advice.',
    intro: 'AG Markets is a financial intelligence platform. Public website material is general information and education; Terminal availability varies by module. Nothing here replaces individual professional advice.',
    lastUpdated: legalPolicyUpdatedOn,
    sections: [
      {
        title: 'Research and education, not personal financial advice',
        paragraphs: [
          'AG Markets is a financial intelligence platform. Information on agmarkets.co.za and in AG Markets Terminal is general, is not tailored to your objectives, financial circumstances, needs, knowledge or experience, and is not personal financial, investment, tax, legal or other professional advice. The reviewed Terminal AI and Market Intelligence research services are unavailable.',
          'Nothing is a recommendation or instruction to buy, sell, hold or transact. You are responsible for assessing decisions and should obtain advice from an appropriately qualified independent professional where needed.',
        ],
      },
      {
        title: 'No portfolio management, brokerage or trade execution',
        paragraphs: [
          'AG Markets does not provide discretionary portfolio management, hold or safeguard client assets, act as a broker, connect to brokerage accounts or execute orders through the Terminal. The Terminal’s account profile is not an investment portfolio or brokerage account.',
          'Company registration is not evidence of a financial-services licence or regulatory approval. This policy does not represent that AG Markets or First Charter Group (Pty) Ltd is licensed or authorised by the Financial Sector Conduct Authority or another regulator. Whether a future service is regulated depends on its actual activity and applicable law.',
        ],
      },
      {
        title: 'Examples, calculators and information quality',
        paragraphs: [
          'Public-site calculators use hypothetical visitor inputs and simplified formulas. Their results may omit contract specifications, fees, taxes, financing charges, slippage, liquidity, currency conversion and other material factors. They are educational illustrations, not personalised recommendations or instructions.',
          'The reviewed Terminal implementation marks four Academy courses as available. AI Analyst does not generate responses, Market Intelligence data sources are unavailable, and several other modules are placeholders or in development. Production deployment may differ. Information and calculations may be incomplete, delayed or wrong. Verify important facts independently; no output guarantees accuracy or a market result.',
        ],
      },
      {
        title: 'No performance promise',
        paragraphs: [
          'Past, simulated, hypothetical or illustrative results are not a promise of future performance or profitability. Financial markets involve risk and losses can occur.',
        ],
      },
      {
        title: 'Liability and statutory rights',
        paragraphs: [
          'The operator does not guarantee that information is complete, current, uninterrupted or error-free. To the extent permitted by law, the operator is not responsible for decisions made solely in reliance on general information. Nothing in this disclaimer excludes or limits a right or remedy that applicable law does not permit to be excluded or limited.',
        ],
      },
      {
        title: 'Changes',
        paragraphs: [
          'This disclaimer may be updated when the platform or services change. The latest version and its last-updated date will appear on this page.',
        ],
      },
    ],
    sources: [legalSources.fais, legalSources.fscaSearch, legalSources.cpa, legalSources.ecta],
  },
  {
    path: '/cookie-policy',
    label: 'Cookie Policy',
    title: 'Cookie Policy | AG Markets',
    description: 'How AG Markets uses the essential browser storage required to remember cookie preferences.',
    eyebrow: 'Cookies',
    heading: 'Cookie Policy',
    intro: 'This policy explains cookies and browser storage used by the AG Markets public website and the separate Terminal customer environment.',
    lastUpdated: cookiePolicyUpdatedOn,
    sections: [
      {
        title: 'Public website cookies and tracking',
        paragraphs: [
          'Cookies are small text files stored by a website in a browser. Similar technologies can store or retrieve information in a browser or device.',
          'The public website does not set cookies or load analytics, advertising or optional preference technologies. Its consent preference centre stores a versioned choice in browser local storage under the key agmarkets:cookie-consent. The record contains the policy version and confirms that strictly necessary storage is active; it does not contain a name or contact detail. No automatic expiry is set.',
          'Strictly necessary storage is used to remember whether you have made a choice and to avoid showing the initial consent prompt on every visit. No optional functional, analytics or marketing technologies are currently active, so those categories are not offered. Accept All, Reject Non-Essential and Save Preferences currently leave only the necessary consent record in place. If optional technologies are introduced, their categories and consent behavior must be reviewed before activation.',
          'If browser storage is blocked, the site remains available, but the choice may not be retained and the prompt may appear again. Hosting and security providers may separately process connection data to deliver the site; their processing is outside the preference centre.',
        ],
      },
      {
        title: 'Terminal authentication and essential storage',
        paragraphs: [
          'The Terminal does not intentionally set or read browser cookies. Supabase Authentication session data is persisted in browser local storage so a sign-in can survive page reloads and be restored. A temporary password-recovery marker is kept in session storage. These are storage entries, not cookies.',
          'The Terminal also stores the sidebar preference, Academy lesson progress and AI Analyst conversation history in local storage on your device. Conversation entries can include questions and responses. These are functional, user-specific records, not analytics or advertising trackers. The application does not automatically clear this information on sign-out.',
          'You can inspect or remove these entries using your browser’s site-data controls. Removing authentication storage signs you out; removing progress, preferences or conversation history deletes those local records. Storage behavior may vary by browser and device.',
        ],
      },
      {
        title: 'Third-party services',
        paragraphs: [
          'The reviewed Terminal code uses Supabase Authentication. PayFast and Ozow integration code is present, but production checkout activation has not been verified; a provider may use cookies or storage on its own hosted service. Those third-party practices are governed by the provider’s notices. No analytics or advertising integration was identified in the reviewed application code; production infrastructure may differ. The current AI endpoint does not provide an AI response and is not connected to OpenAI.',
        ],
      },
      {
        title: 'Changes to this policy',
        paragraphs: [
          'Storage and cookie behavior may change when the platform or its providers change. This policy will be updated if AG Markets begins using additional cookies, analytics or advertising technologies, or if applicable requirements change.',
        ],
      },
    ],
    sources: [legalSources.popia, legalSources.ecta, legalSources.regulatorPopia],
  },
]

export const faqItems = [
  { question: 'What is AG Markets?', answer: 'AG Markets is a financial intelligence platform for traders and investors, operated by First Charter Group (Pty) Ltd.' },
  { question: 'What can I use today?', answer: 'AG Academy has four introductory courses. The Terminal also includes an input-driven risk estimator. AI Analyst does not generate model replies; Market Radar has no connected live data, news or AI providers. Risk Intelligence, Trading Tools, Investor Intelligence and Performance Analytics are in development.' },
  { question: 'Does AI Analyst provide market analysis?', answer: 'No. The conversation interface is present, but no AI provider is connected and no model response is generated. Do not rely on an interface preview as analysis or a trading signal.' },
  { question: 'Does Market Radar show live prices or news?', answer: 'No live market feed, news provider or AI research service is connected. The workspace is a preview, not a source of current market information.' },
  { question: 'Which Academy courses are available?', answer: 'Introduction to Forex Trading, Candlestick Fundamentals, Introduction to Risk Management, and Introduction to Investing. Additional courses are marked coming soon.' },
  { question: 'Can I calculate position size or place a trade?', answer: 'The AI Analyst includes a local risk estimator that uses values you enter and supports a linear exposure model. It is not connected to market prices or a brokerage. AG Markets does not place or execute trades.' },
  { question: 'How much does AG Markets cost?', answer: 'The Terminal catalogue displays Explorer at no charge, Pro at USD 15 per month and Elite at USD 25 per month. Annual billing is calculated at 30% below twelve monthly payments. Current product entitlements are the same across all plans. Checkout requires approved ZAR pricing and configured payment availability; confirm the final amount, currency and terms in Terminal before authorising payment.' },
  { question: 'How do I create or recover an account?', answer: 'The Terminal includes registration, email verification, sign-in and password-recovery flows. Verify your email before accessing protected workspaces. Account access depends on the authentication service being available.' },
  { question: 'Does AG Markets provide personal financial advice?', answer: 'No. AG Markets offers general financial information and education, not advice tailored to your circumstances, portfolio management or brokerage services. Consider independent qualified advice when needed.' },
  { question: 'How can I make a privacy request?', answer: 'Email firstchartergroup@gmail.com with “Privacy request” in the subject, or write to First Charter Group at its registered business address.' },
  { question: 'How can I contact AG Markets?', answer: 'Email firstchartergroup@gmail.com for company, product or general enquiries.' },
]

export const pricingPlans = [
  {
    name: 'Explorer',
    monthlyPriceUsd: 0,
    audience: 'No subscription payment required.',
  },
  {
    name: 'Pro',
    monthlyPriceUsd: 15,
    audience: 'Current Terminal catalogue amount.',
  },
  {
    name: 'Elite',
    monthlyPriceUsd: 25,
    audience: 'Current Terminal catalogue amount.',
  },
] as const

export const annualDiscountPercent = 30

export function calculateAnnualPrice(monthlyPriceUsd: number): number {
  return Number((monthlyPriceUsd * 12 * (1 - annualDiscountPercent / 100)).toFixed(2))
}

export const productNavigation = [
  { label: 'AI Intelligence', path: '/ai-intelligence' },
  { label: 'AG AI Analyst', path: '/ai-analyst' },
  { label: 'AG Market Radar', path: '/market-radar' },
  { label: 'AG Risk Intelligence', path: '/risk-intelligence' },
  { label: 'Trading Tools', path: '/trading-tools' },
  { label: 'Investor Intelligence', path: '/investor-intelligence' },
  { label: 'Performance Analytics', path: '/performance-analytics' },
  { label: 'AG Academy', path: '/academy' },
]

export const companyNavigation = [
  { label: 'Technology Centre', path: '/technology' },
  { label: 'Pricing', path: '/pricing' },
  { label: 'About', path: '/about' },
  { label: 'FAQ', path: '/faq' },
  { label: 'Contact', path: '/contact' },
]

export const legalNavigation = [
  { label: 'Privacy Policy', path: '/privacy-policy' },
  { label: 'Terms and Conditions', path: '/terms' },
  { label: 'Risk Disclosure', path: '/risk-disclosure' },
  { label: 'Financial Disclaimer', path: '/financial-disclaimer' },
  { label: 'Cookie Policy', path: '/cookie-policy' },
]
