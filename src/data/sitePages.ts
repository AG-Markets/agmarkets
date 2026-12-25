export type PageVariant = 'split' | 'editorial' | 'dark' | 'legal'

export interface MarketingPage {
  path: string
  label: string
  title: string
  description: string
  eyebrow: string
  heading: string
  intro: string
  intendedAudience?: string
  variant: PageVariant
  problemTitle: string
  problem: string
  approachTitle: string
  approach: string
  steps: { title: string; copy: string }[]
  features: { title: string; copy: string }[]
  exampleTitle: string
  example: string
  metrics: { label: string; value: string }[]
  benefits: string[]
  education?: { title: string; copy: string }[]
}

export const marketingPages: MarketingPage[] = [
  {
    path: '/ai-intelligence',
    label: 'AI Intelligence',
    title: 'AI Intelligence | AG Markets',
    description: 'The terminal AI Analyst is a prototype without a connected AI model or live data; Market Intelligence reports data and AI unavailable.',
    eyebrow: 'AG Intelligence',
    heading: 'More context for every market decision.',
    intro: 'The terminal exposes an AI Analyst conversation prototype and a Market Intelligence research interface. The AI Analyst reports that no AI model or live market-data provider is connected; Market Intelligence reports that data and AI are unavailable and shows no verified insights.',
    intendedAudience: 'People who research markets across multiple sources and want to organise questions, assumptions, and alternative explanations.',
    variant: 'split',
    problemTitle: 'Information is abundant. Useful context is harder to find.',
    problem: 'Traders and investors often move between headlines, charts, notes, and portfolio views. The result can be fragmented research, overlooked assumptions, and decisions made without a clear record of why.',
    approachTitle: 'A research workflow, not an oracle.',
    approach: 'The planned experience is designed to organise questions and evidence into understandable summaries. AI can support exploration, but people remain responsible for verifying information and making decisions.',
    steps: [
      { title: 'Frame the question', copy: 'Set an instrument, timeframe, or market theme and state what you want to understand.' },
      { title: 'Bring context together', copy: 'Review relevant technical, fundamental, and risk considerations in a single research flow.' },
      { title: 'Assess the scenario', copy: 'Compare possible interpretations, note uncertainty, and decide what needs independent verification.' },
    ],
    features: [
      { title: 'Market explanations', copy: 'Plain-language summaries intended to make market structure and drivers easier to examine.' },
      { title: 'Cross-market context', copy: 'A planned way to connect related assets, events, and themes without losing the original question.' },
      { title: 'Risk-aware prompts', copy: 'Guided analysis that makes assumptions, invalidation, and uncertainty part of the discussion.' },
      { title: 'Research continuity', copy: 'A future home for reviewing research questions and the reasoning behind them.' },
    ],
    exampleTitle: 'Illustrative research brief',
    example: 'A visitor asks what could influence a major currency pair over the coming week. A sample brief might separate scheduled data, recent price structure, and alternative scenarios instead of presenting one certain outcome.',
    metrics: [
      { label: 'Question', value: 'Weekly FX outlook' },
      { label: 'Context', value: 'Events + structure' },
      { label: 'Output', value: 'Scenario brief' },
    ],
    benefits: ['Spend less time switching between research sources.', 'Make assumptions visible before acting.', 'Treat AI output as a starting point for verification.'],
    education: [
      { title: 'What AI-assisted analysis can do', copy: 'Language models can organise supplied information, explain terminology, compare stated scenarios, and help a researcher find follow-up questions. These are forms of assistance, not independent evidence that a market claim is true.' },
      { title: 'Check the source and the timestamp', copy: 'An analysis is only as current and complete as its inputs. Confirm publication time, original source, units, instrument, and timeframe; a summary can omit context or misread ambiguous material.' },
      { title: 'Look for uncertainty and alternatives', copy: 'A useful research process asks what evidence supports an interpretation, what contradicts it, and what would change the view. AI-generated confidence or fluent wording is not a probability guarantee.' },
      { title: 'Keep human judgement responsible', copy: 'People must decide whether information is relevant to their objectives, circumstances, and risk capacity. Never treat generated text as personalised financial advice or an instruction to trade.' },
    ],
  },
  {
    path: '/ai-analyst',
    label: 'AG AI Analyst',
    title: 'AG AI Analyst | AG Markets',
    description: 'The terminal has an AI Analyst conversation interface and local illustrative risk calculator, but no AI model or live market-data provider is connected.',
    eyebrow: 'AG AI Analyst',
    heading: 'Ask better questions of the markets.',
    intro: 'The terminal provides an AI Analyst conversation interface and local illustrative risk calculator. It states that no AI model or live market-data provider is connected, so questions do not receive model-generated analysis or market answers.',
    intendedAudience: 'Traders and investors who want to study a market question, understand analytical concepts, and compare possible interpretations.',
    variant: 'editorial',
    problemTitle: 'A chart can show movement without explaining its context.',
    problem: 'One indicator rarely tells the whole story. A fast market move may reflect positioning, scheduled events, liquidity, or a change in technical structure—and those possibilities deserve separate consideration.',
    approachTitle: 'From question to structured analysis.',
    approach: 'The planned analyst will organise a user’s question into relevant observations and competing explanations. It is intended to show reasoning cues and uncertainty, not issue guaranteed calls or personal investment advice.',
    steps: [
      { title: 'Choose a subject', copy: 'Ask about an instrument, timeframe, technical concept, or market event.' },
      { title: 'Review the evidence', copy: 'Examine relevant observations and the assumptions that shape each interpretation.' },
      { title: 'Compare scenarios', copy: 'Consider what could support or weaken a view, then verify the source information yourself.' },
    ],
    features: [
      { title: 'Technical context', copy: 'Explore structure, momentum, and levels as observations rather than instructions.' },
      { title: 'Fundamental themes', copy: 'Place macroeconomic and company-specific drivers into a clearer research outline.' },
      { title: 'Scenario comparison', copy: 'Contrast a constructive case with alternatives and potential invalidation points.' },
      { title: 'Plain-language answers', copy: 'Translate unfamiliar market terminology into accessible explanations.' },
    ],
    exampleTitle: 'Hypothetical EUR/USD question',
    example: 'A user asks what a break above a recent range might mean. An illustrative response would distinguish confirmation from a false break, list evidence to watch, and explain what would invalidate each reading.',
    metrics: [
      { label: 'Instrument', value: 'EUR / USD' },
      { label: 'Question type', value: 'Range breakout' },
      { label: 'Response', value: 'Two scenarios' },
    ],
    benefits: ['Turn broad questions into focused research.', 'See alternative interpretations before forming a view.', 'Keep risk and uncertainty in the conversation.'],
    education: [
      { title: 'Technical analysis', copy: 'Technical analysis studies historical price and volume behaviour to describe market conditions and possible scenarios. Indicators are transformations of past data; they do not establish what price must do next.' },
      { title: 'Fundamental analysis', copy: 'Fundamental analysis considers economic conditions, policy, company finances, industry dynamics, and other factors that may affect an asset’s value. Relevant drivers differ across instruments and can already be reflected in prices.' },
      { title: 'Trends and market structure', copy: 'A trend describes directional movement over a chosen timeframe. A sequence of higher swing highs and higher swing lows is often called an uptrend; lower highs and lower lows can describe a downtrend. Structure can differ across timeframes, so state which one is being analysed.' },
      { title: 'Support and resistance', copy: 'Support and resistance are areas where price has previously met buying or selling interest. They are zones, not exact barriers: price can pass through them, reverse before reaching them, or briefly break and return.' },
      { title: 'Momentum', copy: 'Momentum describes the pace or persistence of price movement. Oscillators and rate-of-change measures can help compare movement, but strong momentum may persist or reverse; an extreme reading alone is not a timing signal.' },
      { title: 'Volatility', copy: 'Volatility describes the magnitude of price variation, not its direction. Wider movement can increase uncertainty and potential loss for a given position size, making the same stop distance or quantity inappropriate in different conditions.' },
      { title: 'Use competing explanations', copy: 'Combine observations carefully: a breakout from resistance might indicate a change in structure, but it can also fail. Consider confirmation, liquidity, event risk, and an invalidation point without assuming any outcome.' },
    ],
  },
  {
    path: '/market-radar',
    label: 'AG Market Radar',
    title: 'AG Market Radar | AG Markets',
    description: 'The Market Intelligence research interface reports data and AI unavailable, with no verified live insights, alerts, news, or sentiment data.',
    eyebrow: 'AG Market Radar',
    heading: 'A clearer view of what is changing.',
    intro: 'The terminal research interface loads, but it reports data and AI unavailable. Its current workspace shows no verified market insights, alerts, news, sentiment classifications, or price and sentiment history.',
    intendedAudience: 'People who monitor selected markets and want to distinguish a change worth reviewing from ordinary movement.',
    variant: 'dark',
    problemTitle: 'Too many alerts can hide the few that matter.',
    problem: 'Monitoring multiple markets can create noise: repeated price notifications, fragmented watchlists, and little explanation of why a move might deserve attention.',
    approachTitle: 'Watch markets with a defined purpose.',
    approach: 'The intended Radar workflow brings user-selected markets and event context into a focused overview. Any future alert would need to be interpreted against a user’s timeframe, plan, and tolerance for risk.',
    steps: [
      { title: 'Build a watchlist', copy: 'Select the assets and themes that are relevant to your research.' },
      { title: 'Set useful conditions', copy: 'Choose the kinds of changes worth reviewing, such as volatility or a price level.' },
      { title: 'Review the context', copy: 'Open a signal preview, check the underlying market conditions, and decide whether further research is warranted.' },
    ],
    features: [
      { title: 'Watchlist overview', copy: 'A single place to scan selected instruments and compare their current state.' },
      { title: 'Condition monitoring', copy: 'Planned monitoring for changes in volatility, momentum, or defined technical areas.' },
      { title: 'Event awareness', copy: 'A way to keep scheduled market events alongside the assets they may affect.' },
      { title: 'Alert preferences', copy: 'User-controlled settings intended to reduce low-value interruptions.' },
    ],
    exampleTitle: 'Illustrative watchlist change',
    example: 'A sample watchlist might flag that volatility has expanded in an index ahead of a scheduled announcement. The preview explains the change; it does not predict direction or recommend a trade.',
    metrics: [
      { label: 'Watchlist', value: '4 instruments' },
      { label: 'Condition', value: 'Volatility shift' },
      { label: 'Status', value: 'Review context' },
    ],
    benefits: ['Keep selected markets visible in one place.', 'Distinguish a notification from a decision.', 'Spend attention according to a monitoring plan.'],
    education: [
      { title: 'Foreign exchange', copy: 'FX quotes express one currency relative to another. Exchange rates can respond to interest-rate expectations, inflation, employment, trade, risk appetite, and central-bank communication. Trading hours overlap across global centres, while liquidity and spreads vary.' },
      { title: 'Indices and equities', copy: 'An equity index represents a defined group of shares under a particular weighting and calculation method; it is not the same as a single company. Individual equities can react to earnings, guidance, financing, sector conditions, and broader market sentiment.' },
      { title: 'Commodities', copy: 'Commodity prices may reflect physical supply and demand, inventories, production costs, weather, transport, geopolitics, and futures-market structure. A futures contract has expiry and contract specifications that matter when interpreting its price.' },
      { title: 'Crypto assets', copy: 'Crypto markets can trade continuously on multiple venues, with fragmented liquidity, changing market structure, and substantial price variation. Exchange, custody, operational, and regulatory risks are distinct from ordinary price risk.' },
      { title: 'Volatility, breakouts, and trends', copy: 'A volatility increase means larger price changes, not a directional forecast. A breakout is movement beyond a previously observed range or level; it may continue, stall, or fail. Compare it with the chosen timeframe, volume or liquidity context, and a pre-defined monitoring plan.' },
      { title: 'Economic events and monitoring', copy: 'Scheduled releases and policy decisions can create rapid repricing, wider spreads, or gaps, especially when results differ from expectations. A calendar event does not predict direction; note its timing, affected markets, and the possibility that expectations are already priced in.' },
    ],
  },
  {
    path: '/risk-intelligence',
    label: 'Risk Intelligence',
    title: 'AG Risk Intelligence | AG Markets',
    description: 'The terminal marks AG Risk Intelligence as not yet available; its current page is a placeholder without live services or financial data.',
    eyebrow: 'AG Risk Intelligence',
    heading: 'Put the downside into the plan.',
    intro: 'The terminal states that AG Risk Intelligence is not available yet. Its page is a product placeholder and does not connect to live services or provide financial data or advice.',
    intendedAudience: 'Traders and investors who want to understand position risk, portfolio exposure, and the assumptions behind a scenario.',
    variant: 'dark',
    problemTitle: 'A promising idea is not a complete risk plan.',
    problem: 'Position size, stop distance, portfolio exposure, and the possibility of loss all affect a decision. Considering them separately can obscure how much capital is actually at risk.',
    approachTitle: 'Make risk assumptions easier to inspect.',
    approach: 'The future toolset is expected to help users organise key inputs and compare hypothetical outcomes. Any calculation will depend on accurate inputs and must be checked against the relevant account and instrument terms.',
    steps: [
      { title: 'Define the trade idea', copy: 'Record the instrument, entry assumption, and the point at which the idea no longer holds.' },
      { title: 'Set risk inputs', copy: 'Consider account equity, intended risk, stop distance, and instrument-specific details.' },
      { title: 'Review exposure', copy: 'Assess the result alongside other open positions and your own risk limits.' },
    ],
    features: [
      { title: 'Position planning', copy: 'A future calculator to estimate size from user-entered risk and stop assumptions.' },
      { title: 'Risk-to-reward comparison', copy: 'A structured view of potential outcomes without implying that targets will be reached.' },
      { title: 'Exposure overview', copy: 'Tools intended to highlight concentration across correlated markets or portfolio holdings.' },
      { title: 'Drawdown awareness', copy: 'Educational views that help users understand how sequences of losses can affect capital.' },
    ],
    exampleTitle: 'Illustrative position-planning example',
    example: 'A hypothetical trader sets a maximum loss budget and a stop distance, then reviews how the resulting position could affect total exposure. The example is not a live calculation or a recommendation.',
    metrics: [
      { label: 'Risk budget', value: 'User-defined' },
      { label: 'Stop distance', value: 'Scenario input' },
      { label: 'Result', value: 'Illustrative only' },
    ],
    benefits: ['Make risk an explicit part of preparation.', 'Compare a new idea with existing exposure.', 'Build repeatable habits without assuming outcomes.'],
    education: [
      { title: 'Position sizing and lot size', copy: 'A risk budget can be defined as account equity multiplied by the chosen risk fraction. For illustration, 1% of a hypothetical $10,000 account is $100. If a USD-quoted FX pair has an assumed pip value of $10 per standard lot and the stop is 20 pips away, estimated size is $100 ÷ (20 × $10) = 0.5 standard lots, before spread, commission, slippage, and conversion effects. This is a hypothetical calculation, not a recommendation; contract specifications and account currency change the result.' },
      { title: 'Stop-losses and gaps', copy: 'A stop-loss marks a level at which a trade thesis or risk plan is no longer acceptable. A stop order may execute at a different price during gaps or fast markets, so it cannot guarantee a maximum loss. Broker rules and instrument mechanics also matter.' },
      { title: 'Risk/reward is not probability', copy: 'If a hypothetical setup risks 20 pips to target 40 pips, its gross planned reward-to-risk is 2:1 (often written risk/reward 1:2). That ratio says nothing by itself about the chance of reaching the target; costs and execution affect realised results.' },
      { title: 'Pip value depends on the contract', copy: 'For many standard FX contracts, one pip is 0.0001, while JPY pairs commonly quote a pip as 0.01; fractional pip conventions also exist. Pip value depends on position units, pair, quote currency, and the account’s conversion rate. Verify the instrument specification rather than assuming a universal dollar value.' },
      { title: 'Drawdown and recovery', copy: 'Drawdown measures a decline from a prior account peak to a later trough. A hypothetical fall from $10,000 to $8,000 is a 20% drawdown; returning from $8,000 to $10,000 requires a 25% gain. This asymmetry is why limiting losses and total exposure matters.' },
      { title: 'Portfolio exposure', copy: 'Several positions can share the same underlying driver even when their symbols differ. Review notional exposure, leverage, currency denomination, correlation, and event concentration together; diversification can reduce some risks but cannot remove market loss.' },
    ],
  },
  {
    path: '/trading-tools',
    label: 'Trading Tools',
    title: 'Trading Tools | AG Markets',
    description: 'The terminal marks Trading Tools as not yet available; this public website offers limited educational calculator demonstrations only.',
    eyebrow: 'AG Trading Tools',
    heading: 'Practical utilities for a more deliberate process.',
    intro: 'The terminal states that AG Trading Tools is not available yet. This public website has limited hypothetical calculator demonstrations; it does not provide production trading tools, brokerage connections, or order placement.',
    intendedAudience: 'Learners and market participants who want to understand calculation inputs, record a process, and check instrument-specific assumptions.',
    variant: 'split',
    problemTitle: 'Small calculation errors can distort a trading plan.',
    problem: 'Instrument conventions, contract sizes, account currencies, and stop distances differ. A result only makes sense when its inputs and assumptions match the actual trading conditions.',
    approachTitle: 'Keep the inputs and assumptions visible.',
    approach: 'The future tools are intended to make common planning steps easier to review. They will support user calculations, not place orders or replace broker specifications and independent checks.',
    steps: [
      { title: 'Select the utility', copy: 'Choose a planning task such as position sizing, pip value, or risk-to-reward.' },
      { title: 'Enter the assumptions', copy: 'Supply instrument details and account values required for the selected calculation.' },
      { title: 'Check the result', copy: 'Review units, contract rules, and the result against authoritative account information.' },
    ],
    features: [
      { title: 'Position-size planning', copy: 'Estimate trade quantity from a defined risk amount and stop distance.' },
      { title: 'Pip and lot references', copy: 'Understand how movement and quantity relate under specified assumptions.' },
      { title: 'Trade-plan outline', copy: 'Capture the thesis, invalidation, and possible exit areas in one repeatable format.' },
      { title: 'Review prompts', copy: 'Structure a post-trade review around adherence to plan and process.' },
    ],
    exampleTitle: 'Hypothetical calculation workflow',
    example: 'A learner compares two possible stop distances for the same risk budget. The example focuses on how the input changes estimated position size, not on whether the trade is attractive.',
    metrics: [
      { label: 'Inputs', value: 'Risk + distance' },
      { label: 'Comparison', value: 'Two scenarios' },
      { label: 'Use', value: 'Planning aid' },
    ],
    benefits: ['Bring routine planning steps into a consistent workflow.', 'See which assumptions drive a calculation.', 'Keep execution and order placement outside the public website.'],
    education: [
      { title: 'What a calculator is for', copy: 'A calculator applies a stated formula to inputs; it does not determine whether an assumption is sensible or whether a trade is suitable. Check units, account currency, contract size, fees, and rounding before relying on a result.' },
      { title: 'Position-size planning', copy: 'A common estimate is risk amount divided by stop distance multiplied by value per unit of movement. For FX expressed in pips: position lots = risk budget ÷ (stop pips × pip value per lot). The pip value must match the specific pair, contract, and account currency.' },
      { title: 'Pips and lots', copy: 'A pip is a conventional unit of FX price movement, but quote precision and pip definitions vary by instrument. A standard FX lot is commonly 100,000 base-currency units, with mini and micro lots commonly one-tenth and one-hundredth of that size; brokers may offer different increments.' },
      { title: 'Risk/reward worksheet', copy: 'Compare the distance from entry to a possible stop with the distance to a hypothetical target. A 15-point risk against a 30-point target is a 1:2 risk-to-reward comparison before costs, not a forecast or evidence that the target is likely.' },
      { title: 'Trading journal', copy: 'Record the plan before entry, the rationale, risk assumptions, execution details, and later review. Separate process adherence from outcome: a planned trade can lose, and a profitable result can still involve poor risk discipline.' },
      { title: 'Availability on this website', copy: 'This public website includes limited browser-based position-sizing, risk/reward, and simplified pip-value education demonstrations on relevant pages. It does not provide a production trading calculator, instrument-specific pip-value service, brokerage connection, order placement, live market feed, or trading journal.' },
    ],
  },
  {
    path: '/investor-intelligence',
    label: 'Investor Intelligence',
    title: 'Investor Intelligence | AG Markets',
    description: 'The terminal marks Investor Intelligence as not yet available; its current page is a placeholder without live services or financial data.',
    eyebrow: 'AG Investor Intelligence',
    heading: 'See holdings in the context of a portfolio.',
    intro: 'The terminal states that Investor Intelligence is not available yet. Its page is a product placeholder and does not connect to live services or provide financial data or advice.',
    intendedAudience: 'Investors who want to examine allocation, concentration, and shared risk drivers across a hypothetical or self-organised portfolio.',
    variant: 'editorial',
    problemTitle: 'Individual asset updates do not show the whole portfolio.',
    problem: 'A collection of interesting investments may still hide concentration, overlapping risks, or changes in allocation. Portfolio context helps frame what deserves a closer look.',
    approachTitle: 'Connect research to portfolio questions.',
    approach: 'The future experience is intended to help users review holdings and themes in an organised way. It will not make suitability decisions or tell users what to buy or sell.',
    steps: [
      { title: 'Organise holdings', copy: 'Bring selected investments into a portfolio view with clear user-provided context.' },
      { title: 'Review allocation', copy: 'Explore broad categories and concentration, with attention to the limits of the underlying data.' },
      { title: 'Follow a theme', copy: 'Keep research notes and watchlists connected to longer-term questions.' },
    ],
    features: [
      { title: 'Portfolio overview', copy: 'A planned summary of holdings, categories, and user-defined reference points.' },
      { title: 'Allocation context', copy: 'Illustrative views designed to make concentration and mix easier to examine.' },
      { title: 'Investment watchlists', copy: 'Track assets or themes that are under research without implying a position.' },
      { title: 'Research notes', copy: 'Keep an organised record of questions and observations for later review.' },
    ],
    exampleTitle: 'Illustrative allocation review',
    example: 'An investor reviewing a hypothetical portfolio notices that several holdings may share exposure to one sector. The sample view prompts further research; it does not assess suitability or forecast returns.',
    metrics: [
      { label: 'View', value: 'Asset mix' },
      { label: 'Question', value: 'Concentration' },
      { label: 'Next step', value: 'Independent review' },
    ],
    benefits: ['Connect individual research with portfolio-wide context.', 'Notice concentration questions earlier.', 'Keep long-term monitoring distinct from short-term trading.'],
    education: [
      { title: 'Diversification', copy: 'Diversification spreads exposure across assets, sectors, issuers, regions, or return drivers. It can reduce the effect of a loss concentrated in one holding, but correlations can rise during stress and diversification cannot eliminate market risk.' },
      { title: 'Asset allocation', copy: 'Asset allocation is the mix of broad asset classes in a portfolio. It should be considered against an investor’s goals, time horizon, liquidity needs, risk tolerance, and constraints; there is no universally suitable allocation.' },
      { title: 'Investment horizon and liquidity', copy: 'A longer horizon may allow more time to withstand fluctuations, but it does not ensure recovery or make an investment appropriate. Match the accessibility and volatility of assets to when funds may be needed.' },
      { title: 'Risk and return', copy: 'Higher expected return generally involves accepting uncertainty or risk, but taking more risk does not guarantee a higher realised return. Distinguish nominal from inflation-adjusted return and account for fees, taxes, and cash flows when comparing performance.' },
      { title: 'Correlation and concentration', copy: 'Correlation describes how returns have moved together over a selected historical period; it can change and does not prove a causal relationship. Holdings that look different may share exposure to the same industry, currency, rate, or economic factor.' },
      { title: 'Review the whole portfolio', copy: 'Consider position weights, underlying exposures, cash needs, costs, and rebalancing rules together. Any portfolio illustration on this website is fictional and cannot assess personal suitability.' },
    ],
  },
  {
    path: '/performance-analytics',
    label: 'Performance Analytics',
    title: 'Performance Analytics | AG Markets',
    description: 'The terminal marks Performance Analytics as not yet available; its current page is a placeholder without live services or financial data.',
    eyebrow: 'Performance Analytics',
    heading: 'Measure the process behind the outcome.',
    intro: 'The terminal states that Performance Analytics is not available yet. Its page is a product placeholder and does not connect to live services or provide performance reporting.',
    intendedAudience: 'Traders reviewing a defined sample of historical activity and looking beyond a single win-rate or profit figure.',
    variant: 'split',
    problemTitle: 'A profitable period does not explain how it happened.',
    problem: 'Headline profit can hide inconsistent sizing, large drawdowns, or results driven by a small number of trades. Process measures provide a richer basis for personal review.',
    approachTitle: 'Turn trading history into questions worth asking.',
    approach: 'The planned analytics experience would organise user-provided or connected history into reviewable summaries. Data quality, fees, open positions, and reporting periods all affect interpretation.',
    steps: [
      { title: 'Choose a review period', copy: 'Set a time range and define which accounts or activities to include.' },
      { title: 'Inspect the measures', copy: 'Review metrics such as drawdown, average outcome, and adherence to a recorded plan.' },
      { title: 'Find a pattern', copy: 'Compare periods or categories and frame a question for the next review cycle.' },
    ],
    features: [
      { title: 'Outcome distribution', copy: 'Understand how results are spread across a sample rather than relying on a single headline.' },
      { title: 'Drawdown review', copy: 'Examine declines from prior peaks and the time taken to recover in historical records.' },
      { title: 'Consistency indicators', copy: 'Compare activity across periods, strategies, or user-defined categories.' },
      { title: 'Process notes', copy: 'Pair metrics with reflections about plan adherence and decision context.' },
    ],
    exampleTitle: 'Sample monthly review',
    example: 'A hypothetical trader compares two months and sees that returns were similar but the path and largest drawdown differed. The useful question becomes what changed in exposure and execution.',
    metrics: [
      { label: 'Window', value: 'Two months' },
      { label: 'Comparison', value: 'Return + drawdown' },
      { label: 'Focus', value: 'Process review' },
    ],
    benefits: ['Look beyond a win-rate headline.', 'Use consistent periods for comparison.', 'Make measured reflection part of a trading routine.'],
    education: [
      { title: 'Win rate', copy: 'Win rate is winning trades divided by all closed trades in the defined sample. It ignores the size of wins and losses: a high win rate can still lose money if occasional losses are sufficiently large.' },
      { title: 'Expectancy', copy: 'A simple per-trade expectancy is (win probability × average win) − (loss probability × average loss), with costs included for a realistic estimate. For illustration, a 40% win rate, $150 average win, and $80 average loss gives 0.4 × $150 − 0.6 × $80 = $12 per trade before any omitted costs; a small sample may not represent future outcomes.' },
      { title: 'Profit factor and average win/loss', copy: 'Profit factor is gross profits divided by gross losses over a chosen sample. Average win-to-average loss compares mean winning and losing trade sizes. Neither metric describes risk on open positions or guarantees that the sample will repeat.' },
      { title: 'Equity curve', copy: 'An equity curve plots account value through time, ideally including deposits, withdrawals, fees, and open-position treatment consistently. Examine both the overall path and the variability; a rising endpoint can conceal long or severe declines.' },
      { title: 'Maximum drawdown', copy: 'Maximum drawdown is the largest peak-to-trough decline in the measured equity series, usually expressed as a percentage of the peak. Results depend on the date range, sampling frequency, and whether intraperiod lows and open positions are included.' },
      { title: 'Interpret metrics together', copy: 'Use enough observations, consistent definitions, and comparable periods. Include spread, commission, slippage, and leverage where available, and treat historical analysis as a description of a sample—not a forecast or verified AG Markets performance.' },
    ],
  },
  {
    path: '/academy',
    label: 'AG Academy',
    title: 'AG Academy | AG Markets',
    description: 'AG Academy currently offers four beginner courses, each with six lessons, covering forex, candlesticks, risk management, and investing.',
    eyebrow: 'AG Academy',
    heading: 'Build market knowledge one concept at a time.',
    intro: 'The terminal currently offers four beginner courses: Introduction to Forex Trading, Candlestick Fundamentals, Introduction to Risk Management, and Introduction to Investing. Each course has six lessons. AI learning assistance has not been verified.',
    intendedAudience: 'People building financial-market knowledge, from foundational terminology through analysis, risk, and investing principles.',
    variant: 'editorial',
    problemTitle: 'Scattered tutorials make it difficult to build foundations.',
    problem: 'A learner can encounter unfamiliar terms without knowing what to study first or how one concept connects to the next. Structured lessons can provide a clearer learning sequence.',
    approachTitle: 'Progress from fundamentals to informed questions.',
    approach: 'The proposed Academy curriculum is designed around short learning paths, plain-language explanations, and hypothetical examples. It is educational material—not personalised financial advice or a promise of results.',
    steps: [
      { title: 'Start with risk', copy: 'Learn how position size, leverage, and possible loss relate before considering a market idea.' },
      { title: 'Study market evidence', copy: 'Explore technical and fundamental analysis while considering their limits and uncertainty.' },
      { title: 'Build investing foundations', copy: 'Learn terminology, diversification, investment horizons, and the role of independent judgement.' },
    ],
    features: [
      { title: 'Trading fundamentals', copy: 'Core vocabulary, order concepts, and market mechanics for new learners.' },
      { title: 'Technical analysis', copy: 'Lessons on chart structure and indicators with emphasis on interpretation limits.' },
      { title: 'Risk management', copy: 'Educational material on exposure, drawdown, and planning for adverse outcomes.' },
      { title: 'Investor learning', copy: 'Introductory material on diversification, time horizons, and portfolio questions.' },
    ],
    exampleTitle: 'A learning path in practice',
    example: 'A new learner might first study how currency pairs are quoted, then review a chart example, and finally explore how position size changes the impact of a hypothetical price move.',
    metrics: [
      { label: 'Format', value: 'Guided lessons' },
      { label: 'Practice', value: 'Hypothetical cases' },
      { label: 'Purpose', value: 'Financial education' },
    ],
    benefits: ['Follow a more coherent learning sequence.', 'Build vocabulary before exploring advanced tools.', 'Learn with risk and uncertainty included.'],
    education: [
      { title: 'Lesson 1 — Risk management and position sizing', copy: 'Choose a hypothetical loss budget before considering quantity. For illustration, 1% of a $10,000 account is $100. If a USD-quoted FX pair has an assumed $10 pip value per standard lot and a 20-pip stop, $100 ÷ (20 × $10) = 0.5 standard lots before costs and contract-specific adjustments. A stop may slip; this example does not cap actual loss or recommend a position.' },
      { title: 'Lesson 2 — Technical analysis', copy: 'Select an instrument and timeframe, then describe observable swing highs and lows. A sequence of higher highs and lows can describe an uptrend; support and resistance are zones inferred from prior behaviour, not guaranteed turning points. Indicators transform historical data and are not independent proof of a future move.' },
      { title: 'Lesson 3 — Fundamental analysis', copy: 'Interpret economic releases relative to expectations, prior data, and revisions. Interest-rate decisions, inflation, employment, and growth affect assets through several channels. Company analysis also considers earnings, cash flow, debt, and sector conditions; no single data point dictates price.' },
      { title: 'Lesson 4 — Trading psychology', copy: 'Fear, overconfidence, and loss aversion can affect decisions. A written plan, pre-defined risk limit, and review routine can make behaviour easier to examine, but they do not remove emotion or guarantee discipline. Record decisions and process rather than judging skill from one outcome.' },
      { title: 'Lesson 5 — Portfolio diversification', copy: 'Diversification spreads exposure across assets, sectors, issuers, and return drivers. It can reduce the effect of concentration in some circumstances, but correlations can rise during stress and it cannot eliminate market risk. Review the underlying exposures, not just the number of holdings.' },
      { title: 'Lesson 6 — Financial-market terminology', copy: 'A bid is a quoted buying price and an ask is a quoted selling price; the difference is the spread. A pip and a lot are common FX conventions, while leverage describes exposure relative to capital. Liquidity concerns how readily an asset can be traded; volatility describes the magnitude, not direction, of price variation.' },
      { title: 'Lesson 7 — Investment principles', copy: 'Asset allocation should be considered against goals, time horizon, liquidity needs, risk tolerance, fees, and taxes. Nominal return does not account for inflation, and realised returns can differ from expectations. Historical correlation and performance do not guarantee future outcomes or establish personal suitability.' },
    ],
  },
  {
    path: '/about',
    label: 'About',
    title: 'About AG Markets | First Charter Group',
    description: 'AG Markets is a financial intelligence product operated by First Charter Group (Pty) Ltd in South Africa.',
    eyebrow: 'About AG Markets',
    heading: 'A financial intelligence product of First Charter Group.',
    intro: 'First Charter Group (Pty) Ltd is the South African parent company and legal operator of AG Markets. AG Markets is a financial intelligence product operated by First Charter Group (Pty) Ltd.',
    variant: 'editorial',
    problemTitle: 'Technology should support judgement, not replace it.',
    problem: 'Financial decisions are personal and markets are uncertain. A useful platform should make information easier to examine while remaining clear about what its tools can and cannot do.',
    approachTitle: 'A public website and terminal with different roles.',
    approach: 'The public website at agmarkets.co.za provides product information and general education. The separate terminal has a prototype AI Analyst, a Market Intelligence research interface without data or AI services, four available Academy courses, and other workspaces that are not yet available.',
    steps: [
      { title: 'Explain the products', copy: 'Use clear public pages to show the intended value and limits of each product area.' },
      { title: 'Demonstrate responsibly', copy: 'Label sample interfaces and scenarios as illustrative rather than live or operational.' },
      { title: 'Keep the services distinct', copy: 'The terminal is a separate application; public website information and educational examples are not account or market-data services.' },
    ],
    features: [
      { title: 'Clarity', copy: 'Explain product ideas in accessible language and distinguish previews from working tools.' },
      { title: 'Discipline', copy: 'Keep planning and risk awareness visible across the product story.' },
      { title: 'Separation', copy: 'Keep the public information website distinct from the account-based AG Markets terminal.' },
      { title: 'Transparency', copy: 'Describe verified prices and identify module availability, connected services, and limitations clearly.' },
    ],
    exampleTitle: 'How to use this website',
    example: 'Visitors can review the product information, study financial-market topics, compare published plan prices, and access the separate terminal.',
    metrics: [
      { label: 'Public website', value: 'Explain + educate' },
      { label: 'Terminal', value: 'Account access + modules' },
      { label: 'Availability', value: 'Varies by module' },
    ],
    benefits: ['Understand the relationship between the company and its product.', 'Distinguish public information from terminal access.', 'Review current module availability and limitations.'],
    education: [
      { title: 'Purpose', copy: 'AG Markets’ vision is to make financial-market research and learning more understandable by bringing context, clear explanations, and risk awareness into a coherent product story.' },
      { title: 'The problem it aims to address', copy: 'Market information is dispersed across headlines, charts, data sources, and personal notes. This can make it difficult to compare assumptions, distinguish evidence from interpretation, or see how an idea relates to risk.' },
      { title: 'How to use this public website', copy: 'The current website introduces AG Markets and provides general educational material, including limited in-browser calculators with hypothetical inputs. Product screens, market figures, and scenarios shown here are illustrative; this site is not a live-data service or operational financial application.' },
      { title: 'AG Markets terminal', copy: 'The terminal provides four six-lesson Academy courses. AI Analyst and Market Intelligence interfaces are present but lack connected AI or live-data services; Risk Intelligence, Investor Intelligence, Trading Tools, and Performance Analytics are not yet available.' },
      { title: 'A guiding boundary', copy: 'Technology can help organise information, but it cannot remove uncertainty or replace informed human judgement. No product description is a promise of performance, guaranteed AI accuracy, or personalised advice.' },
    ],
  },
]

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

const legalPolicyUpdatedOn = '25 December 2026'

const legalSources = {
  popia: {
    label: 'Protection of Personal Information Act 4 of 2013 — Information Regulator',
    href: 'https://inforegulator.org.za/acts/',
  },
  popiaRegulations2025: {
    label: 'POPIA Regulations amendment, Notice 6126, Government Gazette 52523 (17 April 2025)',
    href: 'https://www.justice.gov.za/legislation/notices/2025/20250417-gg52523gon6126-POPIA-Regulations-Amendment.pdf',
  },
  popiaNotice2026: {
    label: 'POPIA Notice 8199, Government Gazette 55756 (20 November 2026; SAFPS-specific)',
    href: 'https://www.gov.za/documents/notices/protection-personal-information-exemption-personal-information-children-special',
  },
  regulatorPopia: {
    label: 'Information Regulator: POPIA information and guidance',
    href: 'https://inforegulator.org.za/popia/',
  },
  cpa: {
    label: 'Consumer Protection Act 68 of 2008 — South African Government',
    href: 'https://www.gov.za/documents/consumer-protection-act',
  },
  cpaAmendment2026: {
    label: 'Information Regulator statement on the CPA Amendment Regulations gazetted on 15 April 2026',
    href: 'https://inforegulator.org.za/wp-content/uploads/2026/04/MEDIA-STATEMENT-REGULATOR-NOTES-PUBLISHED-GAZETTE-OF-THE-CONSUMER-PROTECT-ACT-AMENDMENT-REGULATIONS-2026.pdf',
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
    description: 'How First Charter Group (Pty) Ltd handles personal information in connection with the AG Markets public website and general enquiries.',
    eyebrow: 'Privacy',
    heading: 'Privacy Policy',
    intro: 'This policy explains how First Charter Group (Pty) Ltd handles personal information in connection with the AG Markets public website and general company enquiries. The separate AG Markets Terminal has its own public sign-in page and is outside the scope of this website policy.',
    lastUpdated: legalPolicyUpdatedOn,
    sections: [
      {
        title: 'Scope and operator',
        paragraphs: [
          'AG Markets is a financial intelligence product operated by First Charter Group (Pty) Ltd in South Africa. This policy applies to the public information and education website at agmarkets.co.za and to personal information voluntarily sent to the company’s general enquiries email.',
          'The AG Markets Terminal at terminal.agmarkets.co.za is a separate application with a public sign-in page. This policy does not describe any account-only data processing. Before using account-only functions, review any privacy information presented in the terminal or contact the company for information about the relevant processing.',
        ],
      },
      {
        title: 'Information handled and purposes',
        paragraphs: [
          'When you visit a website, technical information such as your IP address, requested pages, request time, browser, and device details is exchanged to deliver the pages. Website delivery, hosting, or security services may handle this information as part of providing and protecting access to the site.',
          'The public website does not provide visitor account registration, sign-in, a contact form, or payment checkout. Its educational calculators use hypothetical values entered by the visitor and calculate results in the browser; those demonstrations do not submit the inputs to a trading account or order service.',
          'If you email the company, it will receive the sender address, message, and any information you choose to include. This information is used to understand and respond to the enquiry, route it appropriately, and meet applicable legal obligations. Please do not email passwords, payment credentials, or sensitive financial information.',
        ],
      },
      {
        title: 'Service providers and disclosures',
        paragraphs: [
          'Information may be handled by service providers involved in website delivery, security, or email communications, and may be disclosed where required by law or to establish, exercise, or defend legal rights. Providers may process technical information in locations outside South Africa; any cross-border processing must be handled in accordance with applicable data-protection law.',
          'The public website does not include analytics or advertising features in its application. The Cookie Policy describes the website’s cookie and browser-storage practices. This policy does not cover information handled by third-party sites or the separate terminal.',
        ],
      },
      {
        title: 'Lawful processing, retention, and security',
        paragraphs: [
          'Personal information must be processed for a lawful, specific purpose and handled in accordance with the Protection of Personal Information Act 4 of 2013 (POPIA) and other applicable law. The applicable justification depends on the information and circumstances and may include consent, compliance with a legal obligation, protection of a legitimate interest, or another justification recognised by law.',
          'Information is retained only for as long as reasonably necessary for its purpose or as required by law. Retention periods may differ between email communications and technical records held by service providers. The operator applies appropriate safeguards required by applicable law, but no internet transmission or storage method can be guaranteed completely secure.',
        ],
      },
      {
        title: 'Your rights and privacy requests',
        paragraphs: [
          'Subject to the requirements and exceptions in applicable law, you may have rights to request access to personal information, request correction or deletion, object to or restrict certain processing, and withdraw consent where processing is based on consent. You may also lodge a complaint with the Information Regulator.',
          'For a privacy question or request, contact firstchartergroup@gmail.com and describe the information and action requested. This is the company’s general enquiries address; it is not identified in this policy as the contact details of a registered Information Officer. The company may need to verify your identity before responding.',
        ],
      },
      {
        title: 'Changes to this policy',
        paragraphs: [
          'This policy may be updated to reflect changes to the website, relevant services, or applicable law. The current version and its last-updated date will be published on this page.',
        ],
      },
    ],
    sources: [legalSources.popia, legalSources.popiaRegulations2025, legalSources.popiaNotice2026, legalSources.regulatorPopia, legalSources.cpaAmendment2026],
  },
  {
    path: '/terms',
    label: 'Terms and Conditions',
    title: 'Terms and Conditions | AG Markets',
    description: 'Terms for accessing and using the AG Markets public website, including its financial education and illustrative tools.',
    eyebrow: 'Terms',
    heading: 'Terms and Conditions',
    intro: 'These terms apply to the AG Markets public website operated by First Charter Group (Pty) Ltd. The website provides product information and general education; the separate AG Markets Terminal has its own public sign-in page and is outside the scope of these website terms.',
    lastUpdated: legalPolicyUpdatedOn,
    sections: [
      {
        title: 'Using the website',
        paragraphs: [
          'By accessing or using agmarkets.co.za, you agree to use the website in accordance with these terms and applicable law. If you do not agree, do not use the website.',
          'You must not interfere with the website’s operation, attempt unauthorised access, introduce malicious code, or use the website in a way that infringes another person’s rights or violates applicable law. The operator may restrict access where reasonably necessary to protect the website, its users, or its systems.',
        ],
      },
      {
        title: 'Website content and financial information',
        paragraphs: [
          'Website content is provided for general information and education. It is not tailored to your objectives, financial circumstances, needs, or experience, and is not personal financial, investment, tax, legal, or other professional advice. No content is an instruction to buy, sell, hold, or otherwise transact in a financial product.',
          'Examples, charts, scenarios, and calculator results are illustrative and may use hypothetical inputs or simplified assumptions. They are not live prices, account statements, trading records, or guaranteed outcomes. You are responsible for independently checking information and obtaining professional advice appropriate to your circumstances.',
        ],
      },
      {
        title: 'Product availability, terminal, and pricing',
        paragraphs: [
          'The public website does not provide account registration, sign-in, payment processing, or order execution. The separate terminal provides an AI Analyst prototype without an AI model or live market-data provider, and a Market Intelligence research interface that reports data and AI unavailable. Four Academy courses are available; Risk Intelligence, Investor Intelligence, Trading Tools, and Performance Analytics are not yet available.',
          'Terminal billing lists Explorer as free, Pro at USD 15 per month or USD 126 per year, and Elite at USD 25 per month or USD 210 per year. All three plans currently have the same product entitlements, and annual prices are 30% below twelve monthly payments. At the time of review, checkout was unavailable because authentication was temporarily unavailable. The public website does not process a purchase; confirm current payment, renewal, cancellation, tax, and refund terms in the terminal before committing to a transaction.',
        ],
      },
      {
        title: 'Intellectual property and third-party links',
        paragraphs: [
          'The website’s name, branding, design, text, and other materials may be protected by intellectual-property laws. These terms do not transfer ownership or grant a general right to reproduce or commercially use website content. Third-party names and marks remain the property of their respective owners.',
          'Links to third-party websites, including the AG Markets Terminal, are provided for convenience. A link does not mean that the operator controls or endorses the linked service or its content. Third-party services may have separate terms and privacy practices.',
        ],
      },
      {
        title: 'Availability, changes, and legal rights',
        paragraphs: [
          'The operator may update website content or these terms. The latest version will be published on this page with its revision date. The website is provided subject to availability; uninterrupted access and error-free content cannot be guaranteed.',
          'Nothing in these terms excludes or limits a consumer right, remedy, or protection that applicable law does not allow to be excluded or limited. These terms do not replace any additional terms that may apply to a separate terminal service. For general company enquiries, use the contact details provided on this website.',
        ],
      },
    ],
    sources: [legalSources.cpa, legalSources.ecta, legalSources.fais, legalSources.cpaAmendment2026],
  },
  {
    path: '/risk-disclosure',
    label: 'Risk Disclosure',
    title: 'Risk Disclosure | AG Markets',
    description: 'Important risks of financial markets and the limitations of AG Markets educational content, calculators, and previews.',
    eyebrow: 'Risk Disclosure',
    heading: 'Financial markets involve risk.',
    intro: 'Financial products and markets involve risk, and losses can be substantial. This disclosure gives general information only and cannot describe every risk of every instrument, strategy, or market.',
    lastUpdated: legalPolicyUpdatedOn,
    sections: [
      {
        title: 'Loss of capital and leverage',
        paragraphs: [
          'The value of investments and financial instruments can rise or fall. You may lose some or all of the capital invested. Leverage can magnify both gains and losses; depending on the product and contract, losses may exceed the amount initially committed.',
          'Different instruments carry different risks. Foreign exchange may involve exchange-rate and counterparty risk; shares and indices may respond to company, sector, and market events; commodities may be affected by supply, demand, weather, and policy; and crypto-assets may be highly volatile and subject to distinct liquidity, custody, and legal risks. These examples do not mean that AG Markets offers or recommends those instruments.',
        ],
      },
      {
        title: 'Market, liquidity, and execution risks',
        paragraphs: [
          'Prices can move rapidly or gap after economic releases, policy decisions, company announcements, geopolitical events, or changes in liquidity. A market may become difficult or impossible to trade at a desired time or price. Spreads, financing charges, slippage, trading hours, and execution conditions can change.',
          'Past performance, historical patterns, estimates, and projections are not reliable indicators of future results. An illustrative chart, level, or scenario is not an executable quote, guaranteed barrier, or prediction.',
        ],
      },
      {
        title: 'AG Markets content and demonstrations',
        paragraphs: [
          'The public website provides product information, general education, and limited browser-based calculators. Calculator outputs use visitor-entered hypothetical values and simplified assumptions. For example, a simplified position-size calculation may not account for contract specifications, pip values, currency conversion, margin requirements, fees, or slippage. Outputs are illustrations, not personal recommendations or trade instructions.',
          'The public website does not provide live market prices, brokerage connectivity, or order execution. The terminal states that no AI model or live market-data provider is connected to AI Analyst, and Market Intelligence reports no approved data or AI sources, verified insights, alerts, or news. Four Academy courses are available; other listed modules remain unavailable or in development. Previews should not be treated as operational services.',
        ],
      },
      {
        title: 'No assessment of suitability',
        paragraphs: [
          'AG Markets website information does not assess your objectives, financial position, knowledge, experience, or risk tolerance. Consider whether a financial decision is appropriate for you and seek independent advice from a suitably qualified professional where needed.',
        ],
      },
      {
        title: 'Regulatory status',
        paragraphs: [
          'Company registration does not establish that AG Markets or First Charter Group (Pty) Ltd holds a financial-services licence or regulatory authorisation. No such licence or authorisation is represented by this website. The regulatory treatment of a service depends on what it actually does and the applicable law.',
        ],
      },
      {
        title: 'No guarantee or limitation of statutory rights',
        paragraphs: [
          'Information and demonstrations are provided for general educational purposes and may be incomplete or change over time. Nothing in this disclosure guarantees any result or excludes a right or remedy that applicable law does not permit to be excluded.',
        ],
      },
    ],
    sources: [legalSources.fais, legalSources.fscaSearch, legalSources.cpa],
  },
  {
    path: '/financial-disclaimer',
    label: 'Financial Disclaimer',
    title: 'Financial Disclaimer | AG Markets',
    description: 'Important limits on AG Markets financial information, educational examples, calculators, and terminal previews.',
    eyebrow: 'Financial Disclaimer',
    heading: 'Information, not individual advice.',
    intro: 'AG Markets content is provided for general information and education. It is not individual financial advice, a recommendation, or an instruction to trade or invest.',
    lastUpdated: legalPolicyUpdatedOn,
    sections: [
      {
        title: 'No personal financial advice',
        paragraphs: [
          'Information on the public website is not tailored to your objectives, financial circumstances, needs, knowledge, or experience. It does not constitute personal financial, investment, tax, legal, or other professional advice and should not be relied on as a personal recommendation or instruction to transact.',
          'You are responsible for assessing whether any financial decision is appropriate for you. Consider obtaining advice from an appropriately qualified independent professional before making a decision.',
        ],
      },
      {
        title: 'Illustrations, calculators, and examples',
        paragraphs: [
          'Charts, scenarios, interface previews, allocations, performance figures, and sample accounts are hypothetical illustrations. They are not live prices, customer results, an account statement, or AG Markets trading performance.',
          'Educational calculators process hypothetical values entered by the visitor and use simplified assumptions. Results may omit contract specifications, fees, taxes, financing charges, slippage, liquidity, currency conversion, and other relevant factors. They are not a live-data service, research product, trade signal, brokerage connection, or order-execution tool.',
        ],
      },
      {
        title: 'Terminal features and information quality',
        paragraphs: [
          'The AG AI Analyst prototype reports that no AI model or live market-data provider is connected. The Market Intelligence interface reports data and AI unavailable and shows no verified market insights. Four Academy courses are available; Risk Intelligence, Investor Intelligence, Trading Tools, and Performance Analytics are not yet available. Product status may change, and a feature shown in a preview is not necessarily operational.',
          'Information, calculations, and examples may be incomplete, delayed, or affected by their assumptions and inputs. Verify important facts with current, authoritative sources. No explanation, calculation, estimate, or historical pattern guarantees accuracy or a particular market result.',
        ],
      },
      {
        title: 'No regulatory or performance representation',
        paragraphs: [
          'Registration of First Charter Group (Pty) Ltd as a company is not evidence of a financial-services licence or regulatory approval. This website does not represent that AG Markets or First Charter Group (Pty) Ltd is licensed or authorised by the Financial Sector Conduct Authority or another regulator.',
          'No past, simulated, or illustrative result is a promise of future performance. Actual results, if any, depend on the instrument, market conditions, costs, and decisions made.',
        ],
      },
      {
        title: 'Liability and statutory rights',
        paragraphs: [
          'The operator takes reasonable care in presenting website information, but does not guarantee that all content is complete, current, uninterrupted, or free of error. To the extent permitted by law, AG Markets and the operator are not responsible for decisions made solely in reliance on general website information. Nothing in this disclaimer excludes or limits a right or remedy that applicable law does not permit to be excluded or limited.',
        ],
      },
      {
        title: 'Changes',
        paragraphs: [
          'This disclaimer may be updated when website content or services change. The latest version and its last-updated date will appear on this page.',
        ],
      },
    ],
    sources: [legalSources.fais, legalSources.fscaSearch, legalSources.cpa, legalSources.ecta],
  },
  {
    path: '/cookie-policy',
    label: 'Cookie Policy',
    title: 'Cookie Policy | AG Markets',
    description: 'How the AG Markets public website uses cookies and similar browser technologies, and how to manage them.',
    eyebrow: 'Cookies',
    heading: 'Cookie Policy',
    intro: 'This policy describes cookies and similar technologies in connection with the AG Markets public website operated by First Charter Group (Pty) Ltd. The separate AG Markets Terminal may have different practices.',
    lastUpdated: legalPolicyUpdatedOn,
    sections: [
      {
        title: 'Cookies and similar technologies',
        paragraphs: [
          'Cookies are small text files stored by a website in a browser. Similar technologies can store or retrieve information in a browser or device.',
          'The AG Markets public website application does not currently set cookies or use browser storage, analytics, or advertising technologies. Website delivery and security services may process technical connection information or use necessary technologies as part of delivering or protecting the site.',
        ],
      },
      {
        title: 'Third-party services and the terminal',
        paragraphs: [
          'The public website links to the AG Markets Terminal, a separate application with a public sign-in page. If you use account-only functions, that service and its infrastructure may use cookies or similar technologies under their own practices. This policy does not describe or control those practices.',
          'You can manage or delete cookies through your browser settings. Blocking or deleting cookies may affect the operation of other websites or services you use.',
        ],
      },
      {
        title: 'Changes to this policy',
        paragraphs: [
          'The technologies used to deliver a website may change. This policy will be updated if the AG Markets public website begins using additional cookies or similar technologies, or if applicable requirements change. The latest version and its last-updated date will appear on this page.',
        ],
      },
    ],
    sources: [legalSources.popia, legalSources.popiaRegulations2025, legalSources.ecta, legalSources.regulatorPopia],
  },
]

export const faqItems = [
  { question: 'What is AG Markets?', answer: 'AG Markets is a financial intelligence product operated by First Charter Group (Pty) Ltd in South Africa. The public website provides product information and education. The separate terminal has an AI Analyst prototype and Market Intelligence research interface without connected live services, four available Academy courses, and other modules that are not yet available.' },
  { question: 'Is the AG Markets terminal available?', answer: 'The terminal workspace is publicly reachable. Its AI Analyst prototype has no connected AI model or live market-data provider; Market Intelligence reports data and AI unavailable. Four beginner Academy courses are available. Risk Intelligence, Investor Intelligence, Trading Tools, and Performance Analytics are not yet available.' },
  { question: 'Are the product previews live tools or live market data?', answer: 'No live market feed or trade execution is available on this public website. The terminal AI Analyst reports no connected AI model or live market-data provider, and Market Intelligence reports no approved data or AI sources or verified market insights. Public educational demonstrations use hypothetical inputs and do not access market data, connect to a brokerage, or place trades.' },
  { question: 'Can AI analysis guarantee an accurate forecast?', answer: 'No. AI-assisted analysis can omit context, use outdated or incorrect inputs, or produce a plausible but mistaken explanation. It cannot guarantee accuracy or market outcomes; verify source information and use independent human judgement.' },
  { question: 'Does AG Markets provide personal investment or trading advice?', answer: 'No. Website material is general education and product information, not advice tailored to your finances, objectives, or experience. Consider independent qualified advice where you need guidance for your circumstances.' },
  { question: 'Are the examples or trading results real?', answer: 'No. Financial figures, instruments, charts, account values, and outcomes in previews are hypothetical illustrations, not live data, customer results, or AG Markets trading performance.' },
  { question: 'How much does AG Markets cost?', answer: 'Terminal billing lists prices in USD: Explorer is free, Pro is $15 monthly or $126 annually, and Elite is $25 monthly or $210 annually. All three plans currently have the same product entitlements; annual prices are 30% below twelve monthly payments. At the time of review, checkout was unavailable because authentication was temporarily unavailable. The public website does not process payments.' },
  { question: 'How can I contact AG Markets?', answer: 'First Charter Group (Pty) Ltd operates AG Markets. Use firstchartergroup@gmail.com for general company enquiries; this address has not been confirmed as the Information Officer’s email.' },
]

export const pricingPlans = [
  {
    name: 'Explorer',
    audience: 'Free plan.',
    monthlyPrice: 0,
  },
  {
    name: 'Pro',
    audience: 'Subscription plan.',
    monthlyPrice: 15,
  },
  {
    name: 'Elite',
    audience: 'Subscription plan.',
    monthlyPrice: 25,
  },
] as const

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
