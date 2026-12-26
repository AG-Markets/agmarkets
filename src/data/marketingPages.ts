export type PageVariant = 'split' | 'editorial' | 'dark' | 'legal'

export interface MarketingPage {
  path: string
  label: string
  title: string
  description: string
  eyebrow: string
  heading: string
  intro: string
  contentHeading: string
  contentIntro: string
  contentSections: { title: string; copy: string }[]
  availability?: { label: string; note: string }
  variant: PageVariant
}

export const marketingPages: MarketingPage[] = [
  {
    path: '/ai-intelligence',
    label: 'AI Intelligence',
    title: 'AI Intelligence | AG Markets',
    description: 'Explore AG Markets’ AI-assisted research vision: structured questions, sourced evidence and clear analytical uncertainty.',
    eyebrow: 'AG Intelligence',
    heading: 'Intelligence begins with better questions.',
    intro: 'AG Markets is developing a financial intelligence platform for traders and investors, bringing AI-assisted research and market context into a more considered analytical workflow.',
    contentHeading: 'A research layer built around evidence.',
    contentIntro: 'The AI Intelligence product area is designed to help turn broad market questions into focused, reviewable research.',
    contentSections: [
      { title: 'Frame the question', copy: 'Define the instrument, timeframe and decision context before exploring possible explanations.' },
      { title: 'Keep evidence distinct', copy: 'The product direction is to separate source material from generated interpretation and make uncertainty visible.' },
      { title: 'Verify before acting', copy: 'AI can support exploration, but it is not independent evidence, a forecast guarantee or personal financial advice.' },
    ],
    availability: { label: 'In development', note: 'AI responses and live market-data services are not currently connected.' },
    variant: 'split',
  },
  {
    path: '/ai-analyst',
    label: 'AG AI Analyst',
    title: 'AI Analyst | AG Markets',
    description: 'Discover the AG AI Analyst conversational research experience and its focus on market questions, context and uncertainty.',
    eyebrow: 'AG AI Analyst',
    heading: 'A clearer conversation with the market.',
    intro: 'AG AI Analyst is designed around conversational research: ask a focused question, examine relevant context and compare possible interpretations.',
    contentHeading: 'Analytical assistance, with the question in focus.',
    contentIntro: 'A useful analyst experience should help users explore a topic without confusing fluent language with verified market evidence.',
    contentSections: [
      { title: 'Explore a market question', copy: 'The conversation workspace is intended to support research into instruments, market structure and financial concepts.' },
      { title: 'Compare interpretations', copy: 'A considered answer should distinguish observation from inference and make room for competing explanations.' },
      { title: 'Check the inputs', copy: 'The Terminal interface currently generates no AI response. Its local risk estimator is a separate input-driven calculation and does not provide market analysis.' },
    ],
    availability: { label: 'AI service unavailable', note: 'The conversation interface is present, but it does not generate model replies. A local, input-driven risk estimator is available.' },
    variant: 'editorial',
  },
  {
    path: '/market-radar',
    label: 'AG Market Radar',
    title: 'Market Radar | AG Markets',
    description: 'Explore AG Market Radar’s focus on market monitoring, sourced information and a clearer view of relevant events.',
    eyebrow: 'AG Market Radar',
    heading: 'See the market in context.',
    intro: 'AG Market Radar is the market-awareness and research area of AG Markets, designed to organise instrument, event and news context around the markets that matter to you.',
    contentHeading: 'Attention is valuable. Spend it deliberately.',
    contentIntro: 'A useful monitoring workflow gives a market move a source, a timeframe and a reason to investigate further.',
    contentSections: [
      { title: 'Focus the watch', copy: 'Organise selected markets and themes around a defined research question rather than an undifferentiated stream of updates.' },
      { title: 'Put movement in context', copy: 'Volatility, price structure and scheduled events describe different conditions; none is a directional forecast on its own.' },
      { title: 'Know what is connected', copy: 'The workspace is a preview. Live prices, news, calendar information and AI research are not currently connected.' },
    ],
    availability: { label: 'Workspace preview', note: 'Market-data, news and AI providers are not connected; no live feed is shown.' },
    variant: 'dark',
  },
  {
    path: '/risk-intelligence',
    label: 'Risk Intelligence',
    title: 'Risk Intelligence | AG Markets',
    description: 'Explore risk assessment principles, position sizing and exposure awareness with clearly labelled hypothetical calculations.',
    eyebrow: 'AG Risk Intelligence',
    heading: 'Make downside part of the decision.',
    intro: 'AG Risk Intelligence is focused on risk assessment: understanding exposure, testing position assumptions and considering how a scenario could affect capital.',
    contentHeading: 'A risk estimate is only as sound as its assumptions.',
    contentIntro: 'Use the interactive examples below to explore how inputs affect a hypothetical position. They are educational demonstrations, not account-connected tools.',
    contentSections: [
      { title: 'Position sizing', copy: 'A sizing estimate depends on the risk budget, stop distance, contract structure and value assigned to each price movement.' },
      { title: 'Exposure awareness', copy: 'Leverage, correlated positions, liquidity and execution costs can change the risk implied by a simple calculation.' },
      { title: 'Interpret the result carefully', copy: 'The Terminal Risk Intelligence module is in development. No account-linked risk assessment or live exposure service is available.' },
    ],
    availability: { label: 'In development', note: 'Hypothetical risk calculators are available on this page; no Terminal risk service is connected.' },
    variant: 'dark',
  },
  {
    path: '/trading-tools',
    label: 'Trading Tools',
    title: 'Trading Tools | AG Markets',
    description: 'Explore practical trading calculations through hypothetical examples, with inputs and assumptions made explicit.',
    eyebrow: 'AG Trading Tools',
    heading: 'Useful calculations start with clear inputs.',
    intro: 'AG Trading Tools is focused on practical quantitative calculations that make the relationship between assumptions and results easier to inspect.',
    contentHeading: 'Understand the arithmetic before relying on a number.',
    contentIntro: 'The example below demonstrates pip-value arithmetic using hypothetical values. Check the instrument specification and account currency before applying any formula.',
    contentSections: [
      { title: 'State the units', copy: 'A calculation is meaningful only when the price movement, quantity and value-per-unit use compatible definitions.' },
      { title: 'Include the conditions', copy: 'Contract size, fees, conversion, spread and execution can change a result; a simplified estimate does not capture every trading cost.' },
      { title: 'Keep execution separate', copy: 'The AG Trading Tools Terminal module is in development. The example on this page does not connect to an account, quote feed or order system.' },
    ],
    availability: { label: 'In development', note: 'This page includes a hypothetical pip-value demonstration; no Terminal trading-tools module is available.' },
    variant: 'split',
  },
  {
    path: '/investor-intelligence',
    label: 'Investor Intelligence',
    title: 'Investor Intelligence | AG Markets',
    description: 'Explore investment research through allocation, concentration and portfolio context using a hypothetical interactive example.',
    eyebrow: 'AG Investor Intelligence',
    heading: 'Look beyond the individual holding.',
    intro: 'AG Investor Intelligence is centred on structured investment research: understanding allocation, concentration and the exposures that holdings may share.',
    contentHeading: 'Portfolio context starts with the whole.',
    contentIntro: 'Use the illustrative allocation below to see how hypothetical weights contribute to a portfolio mix. It is not connected to investment holdings.',
    contentSections: [
      { title: 'Examine concentration', copy: 'Holdings can share exposure to a sector, issuer, currency or economic driver even when their names are different.' },
      { title: 'Consider allocation in context', copy: 'Time horizon, liquidity needs, costs and personal circumstances all affect how an allocation should be assessed.' },
      { title: 'Distinguish research from advice', copy: 'The Investor Intelligence Terminal module is in development. AG Markets does not connect to investment accounts or assess suitability.' },
    ],
    availability: { label: 'In development', note: 'The allocation example is hypothetical; no investment accounts or portfolio data are connected.' },
    variant: 'editorial',
  },
  {
    path: '/performance-analytics',
    label: 'Performance Analytics',
    title: 'Performance Analytics | AG Markets',
    description: 'Learn how to interpret trading-performance measures across a defined sample, including return, drawdown and consistency.',
    eyebrow: 'Performance Analytics',
    heading: 'Measure outcomes in context.',
    intro: 'AG Performance Analytics focuses on the discipline of reviewing a defined sample of activity—not drawing conclusions from a single headline result.',
    contentHeading: 'A metric needs a method and a meaningful sample.',
    contentIntro: 'Return, drawdown and consistency answer different questions. Their interpretation depends on complete data, comparable periods and consistent definitions.',
    contentSections: [
      { title: 'Look beyond one number', copy: 'Win rate alone says nothing about the size of wins and losses. Review outcome distribution, exposure and drawdown together.' },
      { title: 'Keep comparisons consistent', copy: 'The date range, costs, open positions, deposits and withdrawals can all affect reported performance.' },
      { title: 'Use history as evidence, not a promise', copy: 'The Terminal Performance Analytics module is in development and does not provide trading-history reports. Past results do not guarantee future outcomes.' },
    ],
    availability: { label: 'In development', note: 'No trading history is connected and no performance reports are currently provided.' },
    variant: 'split',
  },
  {
    path: '/academy',
    label: 'AG Academy',
    title: 'AG Academy | AG Markets',
    description: 'Build financial knowledge with AG Academy’s introductory courses in forex, candlestick analysis, risk management and investing.',
    eyebrow: 'AG Academy',
    heading: 'Build knowledge, one foundation at a time.',
    intro: 'AG Academy offers structured beginner learning in currency markets, candlestick analysis, risk management and investing.',
    contentHeading: 'Four courses. A stronger foundation.',
    contentIntro: 'Each course pairs clear explanations with practical examples to help learners build financial vocabulary and understand the limits of market analysis.',
    contentSections: [
      { title: 'Introduction to Forex Trading', copy: 'Learn currency pairs, quotes, market structure, orders, leverage and the risks of foreign-exchange trading.' },
      { title: 'Candlestick Fundamentals', copy: 'Understand open, high, low and close; explore candle structure and why chart patterns need context.' },
      { title: 'Introduction to Risk Management', copy: 'Study position sizing, stop-loss limitations, drawdown, exposure and disciplined planning.' },
      { title: 'Introduction to Investing', copy: 'Explore ownership, bonds and funds, diversification, investment horizons and risk.' },
    ],
    availability: { label: 'Available', note: 'Four introductory courses are available in AG Academy; additional courses are marked coming soon.' },
    variant: 'editorial',
  },
  {
    path: '/about',
    label: 'About',
    title: 'About AG Markets | First Charter Group',
    description: 'Meet AG Markets, the financial intelligence platform operated by First Charter Group (Pty) Ltd, and discover its purpose.',
    eyebrow: 'About AG Markets',
    heading: 'Financial intelligence, built around better questions.',
    intro: 'AG Markets is a financial intelligence platform operated by First Charter Group (Pty) Ltd, with a focus on market understanding, analytical discipline and financial education.',
    contentHeading: 'A considered approach to financial technology.',
    contentIntro: 'AG Markets is shaped by the belief that useful technology should make evidence easier to examine and uncertainty harder to ignore.',
    contentSections: [
      { title: 'Our purpose', copy: 'Make financial-market research and learning more structured, approachable and useful to traders and investors.' },
      { title: 'Our perspective', copy: 'Technology can organise information and clarify assumptions. It cannot remove market risk or replace human judgement.' },
      { title: 'Our direction', copy: 'Bring market intelligence, analytical tools, risk awareness, investment research and education into a coherent product experience—clearly distinguishing available services from work in development.' },
    ],
    variant: 'editorial',
  },
]
