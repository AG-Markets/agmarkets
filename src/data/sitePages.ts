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
    description: 'The Terminal includes an AI Analyst interface and illustrative calculator; its current AI service returns no response.',
    eyebrow: 'AG AI Analyst',
    heading: 'Ask better questions of the markets.',
    intro: 'The Terminal includes an AI Analyst conversation interface and local illustrative risk calculator. Its current AI service is unavailable and generates no model response; it does not provide live market answers.',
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
    description: 'AG Academy offers four available beginner courses covering forex, candlesticks, risk management, and investing.',
    eyebrow: 'AG Academy',
    heading: 'Build market knowledge one concept at a time.',
    intro: 'The Terminal offers four available beginner courses: Introduction to Forex Trading, Candlestick Fundamentals, Introduction to Risk Management, and Introduction to Investing. AI learning assistance is not currently connected.',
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
    description: 'AG Markets is the financial intelligence platform operated by First Charter Group (Pty) Ltd in South Africa.',
    eyebrow: 'About AG Markets',
    heading: 'A financial intelligence platform of First Charter Group.',
    intro: 'First Charter Group (Pty) Ltd is the South African company operating AG Markets, the financial intelligence platform. The public website explains the platform; the AG Markets Terminal is its operational customer environment.',
    variant: 'editorial',
    problemTitle: 'Technology should support judgement, not replace it.',
    problem: 'Financial decisions are personal and markets are uncertain. A useful platform should make information easier to examine while remaining clear about what its tools can and cannot do.',
    approachTitle: 'One platform, with clear customer access.',
    approach: 'The public website at agmarkets.co.za provides company and product information and general education. Customers register, verify their email, sign in, manage their account and access available modules in the AG Markets Terminal at terminal.agmarkets.co.za.',
    steps: [
      { title: 'Explain the products', copy: 'Use clear public pages to show the intended value and limits of each product area.' },
      { title: 'Demonstrate responsibly', copy: 'Label sample interfaces and scenarios as illustrative rather than live or operational.' },
      { title: 'Keep the services distinct', copy: 'The terminal is a separate application; public website information and educational examples are not account or market-data services.' },
    ],
    features: [
      { title: 'Clarity', copy: 'Explain product ideas in accessible language and distinguish previews from working tools.' },
      { title: 'Discipline', copy: 'Keep planning and risk awareness visible across the product story.' },
      { title: 'Clear roles', copy: 'Use the public website for information and the Terminal for account access and available modules.' },
      { title: 'Transparency', copy: 'Identify module availability, connected services, and limitations clearly.' },
    ],
    exampleTitle: 'How to use this website',
    example: 'Visitors can review public product information and education, then use the Terminal to create an account or access available platform modules.',
    metrics: [
      { label: 'Public website', value: 'Explain + educate' },
      { label: 'Terminal', value: 'Account access + modules' },
      { label: 'Availability', value: 'Varies by module' },
    ],
    benefits: ['Understand the relationship between the company and its product.', 'Distinguish public information from terminal access.', 'Review current module availability and limitations.'],
    education: [
      { title: 'Purpose', copy: 'AG Markets’ vision is to make financial-market research and learning more understandable by bringing context, clear explanations, and risk awareness into a coherent product story.' },
      { title: 'The problem it aims to address', copy: 'Market information is dispersed across headlines, charts, data sources, and personal notes. This can make it difficult to compare assumptions, distinguish evidence from interpretation, or see how an idea relates to risk.' },
      { title: 'How to use this public website', copy: 'The public website introduces AG Markets and provides general educational material, including limited in-browser calculators with hypothetical inputs. Product screens, market figures, and scenarios shown here are illustrative; this site is not the operational customer platform.' },
      { title: 'AG Markets Terminal', copy: 'The Terminal is the operational environment for accounts and available modules. Four beginner Academy courses are available. AI Analyst currently returns no AI response, Market Intelligence data sources are unavailable, and Risk Intelligence, Investor Intelligence, Trading Tools, and Performance Analytics are not yet available.' },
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

const legalPolicyUpdatedOn = '26 December 2026'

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
          'If additional market-data, AI, analytics, communication or other features are activated, they may process additional information. The company will update this notice before introducing new purposes or material disclosures. The current websites do not use analytics or advertising trackers.',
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
        title: 'POPIA rights and Information Officer contact',
        paragraphs: [
          'Subject to POPIA and other applicable law, you may request access to your personal information, correction or deletion where legally available, object to certain processing, and withdraw consent where consent is the applicable ground. Requests may be subject to identity checks and lawful exceptions. You may complain to South Africa’s Information Regulator through its official channels linked below.',
          'For privacy requests or Information Officer enquiries, email firstchartergroup@gmail.com with “Privacy request / Information Officer” in the subject, or write to the company at the registered address above.',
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
          'The Terminal plan catalogue lists Explorer as free and Pro and Elite as paid plans. Whether paid checkout is available depends on the Terminal configuration. Plan access flags are currently the same across all three plans; those flags do not make preview or development modules operational.',
          'The Terminal offers payment or subscription functionality only when checkout is enabled for your account. PayFast and Ozow are the payment integrations used for checkout where offered. The public website does not accept payment. Before authorizing a Terminal checkout, review the exact plan, amount, currency, billing period, payment provider, whether payment is prepaid or recurring, and the renewal and cancellation terms displayed for that transaction.',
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
          'The platform provides financial intelligence, research and educational technology, not personal financial advice, portfolio management, brokerage, custody, dealing or trade execution. General information and educational outputs may be incomplete or incorrect and are not guaranteed to be current or suitable for you.',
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
    description: 'Risks of financial markets and using AG Markets research and educational technology.',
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
          'Information can be incomplete, inaccurate, stale, delayed or unavailable. The current Market Intelligence workspace reports that its data and research sources are unavailable, and the Terminal does not currently provide a connected live market-data feed. If data or research sources are later connected, their coverage, timing, methodology and third-party dependencies may affect completeness and accuracy.',
          'Past performance, historical patterns, estimates and projections are not reliable indicators of future results. Charts, example prices and scenarios on the public website may be hypothetical and are not executable quotes, guaranteed levels or predictions.',
        ],
      },
      {
        title: 'Technology, third-party and automated-output risks',
        paragraphs: [
          'Internet, device, hosting, authentication or provider failures can interrupt access, delay or corrupt information, or prevent an action from completing. A display or request confirmation is not proof that a third party completed a transaction. The Terminal does not connect to a brokerage or execute trades.',
          'The AI Analyst currently returns no AI-generated answer because its service provider is unavailable. If AI features are enabled later, generated text may be inaccurate, incomplete, biased or unrelated to current conditions; it may not be independently verified and must not be treated as a signal, recommendation or trade instruction. No automated or algorithmic trading output is currently provided. Any future automated output would carry additional model, data, execution and control risks.',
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
    description: 'AG Markets provides financial intelligence, research and education, not personalised advice or brokerage services.',
    eyebrow: 'Financial Disclaimer',
    heading: 'Information, not individual advice.',
    intro: 'AG Markets is a financial intelligence platform providing research and educational technology. Information in the public website and Terminal is general and does not replace individual professional advice.',
    lastUpdated: legalPolicyUpdatedOn,
    sections: [
      {
        title: 'Research and education, not personal financial advice',
        paragraphs: [
          'AG Markets provides financial intelligence, research and educational technology. Information on agmarkets.co.za and in AG Markets Terminal is not tailored to your objectives, financial circumstances, needs, knowledge or experience and is not personal financial, investment, tax, legal or other professional advice.',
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
          'Four Academy courses are currently available in the Terminal. AI Analyst does not currently generate responses, Market Intelligence data sources are unavailable, and several other modules are placeholders or in development. Information and calculations may be incomplete, delayed or wrong. Verify important facts independently; no output guarantees accuracy or a market result.',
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
    description: 'Cookies and browser storage used by agmarkets.co.za and the AG Markets Terminal.',
    eyebrow: 'Cookies',
    heading: 'Cookie Policy',
    intro: 'This policy explains the difference between cookies and browser storage used by the AG Markets public website and the Terminal customer environment.',
    lastUpdated: legalPolicyUpdatedOn,
    sections: [
      {
        title: 'Public website cookies and tracking',
        paragraphs: [
          'Cookies are small text files stored by a website in a browser. Similar technologies can store or retrieve information in a browser or device.',
          'The agmarkets.co.za website does not intentionally set or read cookies, use browser storage, or include analytics or advertising trackers. Hosting and security providers may process connection data to deliver the site; provider-side settings are separate from website cookies.',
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
          'The Terminal uses Supabase Authentication. If you follow a hosted checkout link, PayFast or Ozow may apply its own cookies and storage on its own service. Those third-party practices are governed by the provider’s notices and are not AG Markets cookies. The current Terminal AI service does not connect to OpenAI, and the Terminal does not use analytics or marketing tracking.',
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
  { question: 'What is AG Markets?', answer: 'AG Markets is a financial intelligence platform operated by First Charter Group (Pty) Ltd. This public website explains the platform. Customers register, verify their email, sign in and access available modules in the AG Markets Terminal.' },
  { question: 'What can I do in the Terminal?', answer: 'The Terminal supports account registration, email verification, sign-in, password recovery and account sessions. Four Academy courses are available. AI Analyst currently returns no AI response, Market Intelligence data sources are unavailable, and Risk Intelligence, Trading Tools, Investor Intelligence and Performance Analytics remain in development.' },
  { question: 'Does the Terminal provide live market data or execute trades?', answer: 'No connected live market-data provider or brokerage integration was found in the reviewed Terminal implementation. It does not execute trades. Public website examples use hypothetical inputs and are not live prices or trading results.' },
  { question: 'Can AI analysis guarantee an accurate forecast?', answer: 'No. The current Terminal AI endpoint is connected to an unavailable provider and does not generate an answer. If AI features are enabled later, generated text may be inaccurate or incomplete and cannot guarantee market outcomes.' },
  { question: 'Does AG Markets provide personal investment or trading advice?', answer: 'No. AG Markets provides financial intelligence, research and educational technology, not advice tailored to your finances, objectives or experience, portfolio management, brokerage or order execution. Consider independent qualified advice for your circumstances.' },
  { question: 'Are the examples or trading results real?', answer: 'No. Financial figures, instruments, charts, account values, and outcomes in previews are hypothetical illustrations, not live data, customer results, or AG Markets trading performance.' },
  { question: 'How much does AG Markets cost?', answer: 'Explorer is listed as free in the Terminal plan catalogue. Pro and Elite are paid plan names. Current paid prices, currency, availability and checkout terms are presented in the Terminal if a checkout option is enabled.' },
  { question: 'How is my account information stored?', answer: 'Terminal authentication sessions, Academy progress, sidebar preference and AI Analyst conversation history use browser local storage; a password-recovery flow marker uses session storage. These are not cookies. The public website does not intentionally use browser storage or analytics trackers.' },
  { question: 'How can I make a privacy request?', answer: 'Email firstchartergroup@gmail.com with “Privacy request / Information Officer” in the subject, or write to First Charter Group at its registered business address.' },
  { question: 'How can I contact AG Markets?', answer: 'First Charter Group (Pty) Ltd operates AG Markets. Use firstchartergroup@gmail.com for general company enquiries.' },
]

export const pricingPlans = [
  {
    name: 'Explorer',
    priceLabel: 'Free',
    audience: 'Listed as free in the Terminal plan catalogue.',
  },
  {
    name: 'Pro',
    priceLabel: 'Paid plan',
    audience: 'Check the Terminal for availability and final checkout terms.',
  },
  {
    name: 'Elite',
    priceLabel: 'Paid plan',
    audience: 'Check the Terminal for availability and final checkout terms.',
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
