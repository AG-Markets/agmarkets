import { useState, type ReactNode } from 'react'
import { BrainCircuit, Database, ShieldAlert } from 'lucide-react'
import { AIIntelligenceWorkflow } from './IntelligenceShowcases'
import { ScrollReveal } from './ScrollReveal'

type DemonstrationProps = { path: string }

const usd = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 2,
})

const decimal = new Intl.NumberFormat('en-US', { maximumFractionDigits: 4 })

function NumberField({
  id,
  label,
  value,
  onChange,
  min,
  max,
  step = 'any',
  suffix,
}: {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  min?: number
  max?: number
  step?: number | 'any'
  suffix?: string
}) {
  return (
    <label className="demo-field" htmlFor={id}>
      <span>{label}</span>
      <span className="demo-input-wrap">
        <input
          id={id}
          type="number"
          inputMode="decimal"
          value={value}
          min={min}
          max={max}
          step={step}
          onChange={(event) => onChange(event.currentTarget.value)}
        />
        {suffix && <small>{suffix}</small>}
      </span>
    </label>
  )
}

function DemonstrationFrame({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string
  title: string
  description: string
  children: ReactNode
}) {
  return (
    <section className="page-section financial-demo-section" aria-labelledby="financial-demo-heading">
      <div className="container">
        <div className="page-section-heading">
          <div className="eyebrow"><span></span>{eyebrow}</div>
          <h2 id="financial-demo-heading">{title}</h2>
          <p>{description}</p>
        </div>
        <ScrollReveal className="financial-demo-content">{children}</ScrollReveal>
        <p className="demo-disclaimer">Educational website demonstration · Hypothetical inputs only · No live data, trade execution, or financial advice.</p>
      </div>
    </section>
  )
}

function CandlestickStudy() {
  const candles = [
    { x: 70, open: 185, close: 167, high: 154, low: 198, volume: 24 },
    { x: 112, open: 167, close: 177, high: 158, low: 191, volume: 17 },
    { x: 154, open: 177, close: 150, high: 142, low: 186, volume: 31 },
    { x: 196, open: 150, close: 159, high: 138, low: 172, volume: 21 },
    { x: 238, open: 159, close: 131, high: 124, low: 166, volume: 37 },
    { x: 280, open: 131, close: 143, high: 119, low: 152, volume: 23 },
    { x: 322, open: 143, close: 119, high: 110, low: 149, volume: 33 },
    { x: 364, open: 119, close: 127, high: 104, low: 138, volume: 26 },
    { x: 406, open: 127, close: 98, high: 92, low: 135, volume: 41 },
    { x: 448, open: 98, close: 109, high: 88, low: 119, volume: 27 },
    { x: 490, open: 109, close: 82, high: 75, low: 114, volume: 38 },
    { x: 532, open: 82, close: 91, high: 68, low: 103, volume: 30 },
  ]

  return (
    <div className="demo-panel analysis-visual">
      <div className="demo-panel-heading">
        <div><span className="panel-kicker">TECHNICAL STUDY · SCHEMATIC</span><h3>Reading price structure</h3></div>
        <span className="illustrative-tag">Illustrative</span>
      </div>
      <div className="candle-chart-wrap">
        <svg className="financial-chart candle-chart" viewBox="0 0 600 320" role="img" aria-labelledby="candle-title candle-description">
          <title id="candle-title">Illustrative candlestick chart with support, resistance and volume</title>
          <desc id="candle-description">A hypothetical rising and falling candle sequence with horizontal support and resistance zones and illustrative volume bars. It contains no market prices.</desc>
          <path className="chart-grid-lines" d="M48 50H580M48 100H580M48 150H580M48 200H580M48 250H580M120 32V280M240 32V280M360 32V280M480 32V280" />
          <text className="chart-axis-label" x="48" y="20">PRICE STRUCTURE · NO PRICE SCALE</text>
          <path className="chart-level chart-resistance" d="M48 76H580" />
          <text className="chart-level-label" x="52" y="69">Resistance zone</text>
          <path className="chart-level chart-support" d="M48 204H580" />
          <text className="chart-level-label" x="52" y="198">Support zone</text>
          {candles.map((candle) => {
            const rising = candle.close < candle.open
            const top = Math.min(candle.open, candle.close)
            const height = Math.max(4, Math.abs(candle.close - candle.open))
            return (
              <g key={candle.x} className={rising ? 'candle-up' : 'candle-down'}>
                <path d={`M${candle.x + 7} ${candle.high}V${candle.low}`} />
                <rect x={candle.x} y={top} width="14" height={height} rx="1" />
                <rect className="volume-bar" x={candle.x + 1} y={281 - candle.volume} width="12" height={candle.volume} rx="1" />
              </g>
            )
          })}
          <path className="volume-baseline" d="M48 281H580" />
          <text className="chart-axis-label" x="48" y="310">VOLUME · ILLUSTRATIVE</text>
        </svg>
      </div>
      <div className="chart-legend">
        <span><i className="legend-green" />Higher close</span>
        <span><i className="legend-navy" />Lower close</span>
        <span><i className="legend-line" />Observed price zone</span>
      </div>
      <p className="demo-caption">A schematic example for learning how analysts describe swings and areas of prior interest. A level is not a guaranteed barrier or a signal.</p>
    </div>
  )
}

function AnalysisPrinciples() {
  return (
    <div className="analysis-principles">
      <article className="demo-panel principle-card">
        <span className="principle-index">01 / TECHNICAL</span>
        <h3>Describe what price has done</h3>
        <p>Compare swing highs and lows across a stated timeframe. A higher high and higher low can describe an uptrend; market structure may differ across timeframes.</p>
        <div className="mini-trend" aria-label="Illustrative rising trend diagram">
          <svg viewBox="0 0 320 92" role="img" aria-label="Schematic sequence of rising swing lows and highs">
            <path className="mini-grid" d="M0 22H320M0 46H320M0 70H320" />
            <path className="mini-trend-line" d="M6 76L51 62L82 69L128 45L160 54L208 28L239 37L311 12" />
            <circle cx="51" cy="62" r="3" /><circle cx="128" cy="45" r="3" /><circle cx="208" cy="28" r="3" />
          </svg>
        </div>
      </article>
      <article className="demo-panel principle-card">
        <span className="principle-index">02 / FUNDAMENTAL</span>
        <h3>Ask what may drive value</h3>
        <p>Economic policy, inflation, employment, company cash flows, and industry conditions can affect markets. Their influence depends on expectations and what is already reflected in price.</p>
        <ul className="analysis-checklist">
          <li><span>01</span>Identify the source and publication time</li>
          <li><span>02</span>Compare the result with expectations</li>
          <li><span>03</span>Consider competing explanations</li>
        </ul>
      </article>
    </div>
  )
}

function IntelligenceMap() {
  return (
    <div className="demo-panel intelligence-map">
      <div className="demo-panel-heading">
        <div><span className="panel-kicker">RESEARCH WORKFLOW · CONCEPT</span><h3>From question to considered review</h3></div>
        <span className="illustrative-tag">Illustrative</span>
      </div>
      <svg className="financial-chart intelligence-svg" viewBox="0 0 900 270" role="img" aria-labelledby="intelligence-title intelligence-description">
        <title id="intelligence-title">Illustrative AI-assisted research workflow</title>
        <desc id="intelligence-description">Three connected stages: gather context, compare evidence, and review uncertainty. The diagram does not show a live AI service.</desc>
        <path className="intelligence-connection" d="M220 130H682" />
        <path className="intelligence-flow" d="M220 130H682" />
        <g className="intelligence-node">
          <circle cx="220" cy="130" r="57" />
          <circle className="node-core" cx="220" cy="130" r="30" />
          <text x="220" y="126">01</text><text className="node-sub" x="220" y="146">CONTEXT</text>
          <text className="node-label" x="220" y="218">Gather sources</text>
        </g>
        <g className="intelligence-node">
          <circle cx="450" cy="130" r="57" />
          <circle className="node-core" cx="450" cy="130" r="30" />
          <text x="450" y="126">02</text><text className="node-sub" x="450" y="146">EVIDENCE</text>
          <text className="node-label" x="450" y="218">Compare views</text>
        </g>
        <g className="intelligence-node">
          <circle cx="680" cy="130" r="57" />
          <circle className="node-core" cx="680" cy="130" r="30" />
          <text x="680" y="126">03</text><text className="node-sub" x="680" y="146">JUDGEMENT</text>
          <text className="node-label" x="680" y="218">Review uncertainty</text>
        </g>
      </svg>
      <p className="demo-caption">AI can help organise information and surface questions. It can also be incomplete or wrong; independently verify evidence and retain human judgement.</p>
    </div>
  )
}

function RadarStudy() {
  const sections = [
    {
      label: 'Research Terminal',
      status: 'Research sources are not connected.',
      detail: 'No instrument data or research content is displayed.',
    },
    {
      label: 'AnalysisIQ',
      status: 'AI analysis is unavailable.',
      detail: 'No analysis, recommendations or trading signals are generated.',
    },
    {
      label: 'Assets Overview',
      status: 'Asset data is unavailable.',
      detail: 'No asset universe or market-data service is connected.',
    },
    {
      label: 'Calendar',
      status: 'Economic calendar is unavailable.',
      detail: 'No verified calendar provider is connected.',
    },
    {
      label: 'NewsIQ',
      status: 'News sources are not connected.',
      detail: 'No headlines or AI summaries are displayed.',
    },
  ]
  const [activeSection, setActiveSection] = useState(sections[0])

  return (
    <div className="demo-panel radar-study">
      <div className="demo-panel-heading">
        <div><span className="panel-kicker">MARKET INTELLIGENCE WORKSPACE</span><h3>Market awareness with source status in view</h3></div>
        <span className="illustrative-tag">Preview</span>
      </div>
      <div className="radar-preview">
        <div className="radar-preview__tabs" role="group" aria-label="Market Intelligence workspace sections">
          {sections.map((section) => (
            <button
              aria-pressed={activeSection.label === section.label}
              className={activeSection.label === section.label ? 'is-active' : ''}
              key={section.label}
              onClick={() => setActiveSection(section)}
              type="button"
            >
              {section.label}
            </button>
          ))}
        </div>
        <div className="radar-preview__status" aria-live="polite">
          <span className="radar-preview__status-icon"><Database size={18} aria-hidden="true" /></span>
          <div>
            <span className="radar-preview__eyebrow">CURRENT AVAILABILITY</span>
            <h4>{activeSection.status}</h4>
            <p>{activeSection.detail}</p>
          </div>
        </div>
      </div>
      <p className="demo-caption">These selectable sections mirror the Terminal workspace navigation. The preview contains no live prices, news, calendar events or generated analysis.</p>
    </div>
  )
}

function AIAnalystPreview() {
  return (
    <div className="demo-panel ai-analyst-preview">
      <div className="demo-panel-heading">
        <div><span className="panel-kicker">AG AI ANALYST · CONVERSATION PREVIEW</span><h3>A research prompt, without a fabricated answer</h3></div>
        <span className="illustrative-tag">AI unavailable</span>
      </div>
      <div className="ai-analyst-preview__workspace">
        <div className="ai-analyst-preview__workspace-header">
          <span className="ai-analyst-preview__mark"><BrainCircuit size={17} aria-hidden="true" /></span>
          <div><strong>Research workspace</strong><span>Conversation service not connected</span></div>
          <span className="ai-analyst-preview__status"><i /> Unavailable</span>
        </div>
        <div className="ai-analyst-preview__empty">
          <span className="ai-analyst-preview__empty-icon"><ShieldAlert size={20} aria-hidden="true" /></span>
          <strong>No AI response is available</strong>
          <p>The Terminal conversation interface is present, but it does not generate model replies.</p>
        </div>
        <div className="ai-analyst-preview__prompt" aria-label="Illustrative prompt field; message submission is unavailable">
          <span>Ask a focused market-research question…</span>
          <span className="ai-analyst-preview__send">Unavailable</span>
        </div>
      </div>
      <p className="demo-caption">This is an interface preview, not a live analyst. The separate local risk estimator uses only values entered by the user.</p>
    </div>
  )
}

function PerformanceAnalyticsPreview() {
  return (
    <div className="demo-panel performance-preview">
      <div className="demo-panel-heading">
        <div><span className="panel-kicker">PERFORMANCE ANALYTICS · PRODUCT CONCEPT</span><h3>Review methods before metrics</h3></div>
        <span className="illustrative-tag">In development</span>
      </div>
      <div className="performance-preview__workspace">
        <div className="performance-preview__summary">
          <div className="performance-preview__status">
            <span className="performance-preview__status-dot" />
            No trading history connected
          </div>
          <p>Report values are not available in the current Terminal module.</p>
          <dl>
            <div><dt>Return</dt><dd>—</dd></div>
            <div><dt>Maximum drawdown</dt><dd>—</dd></div>
            <div><dt>Consistency</dt><dd>—</dd></div>
          </dl>
        </div>
        <div className="performance-preview__chart" role="img" aria-label="Empty performance chart; no trading history is connected">
          <span>NO ACTIVITY DATA</span>
          <svg viewBox="0 0 480 150" aria-hidden="true">
            <path d="M0 25H480M0 65H480M0 105H480M60 0V150M160 0V150M260 0V150M360 0V150M460 0V150" />
          </svg>
        </div>
      </div>
      <p className="demo-caption">The preview shows a possible review structure only. It displays no account data, performance figures or trading-history reports.</p>
    </div>
  )
}

function RiskSizingCalculator() {
  const [balance, setBalance] = useState('10000')
  const [riskPercent, setRiskPercent] = useState('1')
  const [entry, setEntry] = useState('100')
  const [stop, setStop] = useState('98')
  const values = [balance, riskPercent, entry, stop].map((value) => value.trim() === '' ? Number.NaN : Number(value))
  const [accountBalance, riskRate, entryPrice, stopPrice] = values
  let error = !values.every(Number.isFinite)
    ? 'Enter a number in every field.'
    : accountBalance <= 0
      ? 'Account balance must be greater than zero.'
      : accountBalance > 1_000_000_000_000
        ? 'Account balance must not exceed $1 trillion for this demonstration.'
        : riskRate <= 0 || riskRate > 100
          ? 'Risk percentage must be greater than 0 and no more than 100.'
          : entryPrice <= 0 || stopPrice <= 0 || entryPrice > 1_000_000_000_000 || stopPrice > 1_000_000_000_000
            ? 'Entry and stop prices must be greater than zero and no more than 1 trillion.'
            : entryPrice === stopPrice
              ? 'Entry and stop prices must be different.'
              : ''
  const validInputs = !error
  const riskAmount = validInputs ? accountBalance * (riskRate / 100) : 0
  const unitRisk = validInputs ? Math.abs(entryPrice - stopPrice) : 0
  const size = validInputs ? riskAmount / unitRisk : 0
  if (!error && (!Number.isFinite(riskAmount) || riskAmount <= 0 || !Number.isFinite(size))) {
    error = 'These inputs produce an unrepresentable result; use a larger stop distance or smaller balance.'
  }
  return (
    <div className="demo-panel calculator-panel">
      <div className="demo-panel-heading">
        <div><span className="panel-kicker">POSITION SIZING · USD ILLUSTRATION</span><h3>Estimate a hypothetical position size</h3></div>
        <span className="illustrative-tag">Interactive</span>
      </div>
      <p className="calculator-intro">This simplified example assumes each unit gains or loses USD 1 for every USD 1 price move, with no fees or slippage.</p>
      <div className="calculator-layout">
        <div className="calculator-fields">
          <NumberField id="position-balance" label="Account balance" value={balance} onChange={setBalance} min={0} suffix="USD" />
          <NumberField id="position-risk-percent" label="Risk budget" value={riskPercent} onChange={setRiskPercent} min={0} max={100} suffix="%" />
          <NumberField id="position-entry" label="Entry price" value={entry} onChange={setEntry} min={0} />
          <NumberField id="position-stop" label="Stop-loss price" value={stop} onChange={setStop} min={0} />
        </div>
        <div className="calculation-results" aria-live="polite">
          {error ? <p className="calculator-error" role="alert">{error}</p> : (
            <>
              <span className="result-label">Illustrative risk budget</span>
              <strong className="result-primary">{usd.format(riskAmount)}</strong>
              <div className="result-divider" />
              <div className="result-row"><span>Entry-to-stop distance</span><strong>{decimal.format(unitRisk)} price units</strong></div>
              <div className="result-row"><span>Estimated position size</span><strong>{decimal.format(size)} units</strong></div>
            </>
          )}
        </div>
      </div>
      <p className="demo-caption">Formula: balance × risk percentage ÷ absolute entry-to-stop distance. Real contract sizes, pip values, account currency, leverage, costs and execution can materially change exposure; a stop cannot guarantee loss stays within this budget.</p>
    </div>
  )
}

function RiskRewardCalculator() {
  const [entry, setEntry] = useState('100')
  const [stop, setStop] = useState('98')
  const [target, setTarget] = useState('104')
  const values = [entry, stop, target].map((value) => value.trim() === '' ? Number.NaN : Number(value))
  const [entryPrice, stopPrice, targetPrice] = values
  let error = !values.every(Number.isFinite)
    ? 'Enter a number in every field.'
    : values.some((value) => value <= 0 || value > 1_000_000_000_000)
      ? 'All prices must be greater than zero and no more than 1 trillion.'
      : entryPrice === stopPrice
        ? 'Entry and stop prices must be different.'
        : (entryPrice - stopPrice) * (targetPrice - entryPrice) <= 0
          ? 'For this illustration, the stop and target must be on opposite sides of entry.'
          : ''
  const risk = error ? 0 : Math.abs(entryPrice - stopPrice)
  const reward = error ? 0 : Math.abs(targetPrice - entryPrice)
  const ratio = risk > 0 ? reward / risk : 0
  if (!error && !Number.isFinite(ratio)) {
    error = 'These inputs produce an unrepresentable ratio; use values with a wider risk distance.'
  }

  return (
    <div className="demo-panel calculator-panel">
      <div className="demo-panel-heading">
        <div><span className="panel-kicker">SCENARIO COMPARISON</span><h3>Compare distance to risk and reward</h3></div>
        <span className="illustrative-tag">Interactive</span>
      </div>
      <div className="risk-reward-layout">
        <div className="calculator-fields">
          <NumberField id="rr-entry" label="Entry price" value={entry} onChange={setEntry} min={0} />
          <NumberField id="rr-stop" label="Stop-loss price" value={stop} onChange={setStop} min={0} />
          <NumberField id="rr-target" label="Illustrative target" value={target} onChange={setTarget} min={0} />
        </div>
        <div className="risk-reward-result" aria-live="polite">
          {error ? <p className="calculator-error" role="alert">{error}</p> : (
            <>
              <div className="rr-ratio"><span>Potential reward : stated risk</span><strong>1 : {decimal.format(ratio)}</strong></div>
              <div className="rr-visual" aria-hidden="true"><span className="rr-risk" style={{ flexGrow: risk }} /><span className="rr-reward" style={{ flexGrow: reward }} /></div>
              <div className="rr-legend"><span>Risk · {decimal.format(risk)} units</span><span>Reward · {decimal.format(reward)} units</span></div>
              <p>This distance ratio does not estimate the probability of reaching either price.</p>
            </>
          )}
        </div>
      </div>
      <p className="demo-caption">The displayed ratio compares price distances only, before spread, fees, slippage or gaps. A larger potential reward does not make an outcome more likely.</p>
    </div>
  )
}

function PipValueDemonstration() {
  const [lots, setLots] = useState('0.1')
  const [pipMove, setPipMove] = useState('25')
  const values = [lots, pipMove].map((value) => value.trim() === '' ? Number.NaN : Number(value))
  const [standardLots, pips] = values
  const error = !values.every(Number.isFinite)
    ? 'Enter a number in every field.'
    : standardLots <= 0 || standardLots > 1000
      ? 'Position size must be greater than 0 and no more than 1,000 standard lots.'
      : pips <= 0 || pips > 100_000
        ? 'Pip movement must be greater than 0 and no more than 100,000 pips.'
        : ''
  const units = error ? 0 : standardLots * 100_000
  const pipValue = error ? 0 : units * 0.0001
  const moveValue = error ? 0 : pipValue * pips

  return (
    <div className="demo-panel calculator-panel">
      <div className="demo-panel-heading">
        <div><span className="panel-kicker">PIP VALUE · SIMPLIFIED FX EXAMPLE</span><h3>Estimate the value of a pip movement</h3></div>
        <span className="illustrative-tag">Interactive</span>
      </div>
      <p className="calculator-intro">Assumes a standard lot of 100,000 units in an FX pair quoted in USD, with one pip equal to 0.0001.</p>
      <div className="calculator-layout">
        <div className="calculator-fields">
          <NumberField id="pip-lots" label="Position size" value={lots} onChange={setLots} min={0} max={1000} step={0.01} suffix="standard lots" />
          <NumberField id="pip-move" label="Illustrative movement" value={pipMove} onChange={setPipMove} min={0} max={100000} suffix="pips" />
        </div>
        <div className="calculation-results" aria-live="polite">
          {error ? <p className="calculator-error" role="alert">{error}</p> : (
            <>
              <span className="result-label">Illustrative position size</span>
              <strong className="result-primary">{decimal.format(units)} units</strong>
              <div className="result-divider" />
              <div className="result-row"><span>Value per pip</span><strong>{usd.format(pipValue)}</strong></div>
              <div className="result-row"><span>Value of stated movement</span><strong>{usd.format(moveValue)}</strong></div>
            </>
          )}
        </div>
      </div>
      <p className="demo-caption">Formula: standard lots × 100,000 units × 0.0001 USD per pip. This simplified example does not apply to JPY-quoted pairs, non-USD quote currencies, other contract sizes, account-currency conversion, costs, or execution.</p>
    </div>
  )
}

function PortfolioAllocationDemo() {
  const [allocation, setAllocation] = useState(['45', '25', '20', '10'])
  const names = ['Equities', 'Fixed income', 'Commodities', 'Cash']
  const colors = ['#01AB41', '#000D18', '#71C58F', '#A8B5AF']
  const parsed = allocation.map((value) => value.trim() === '' ? Number.NaN : Number(value))
  const total = parsed.reduce((sum, value) => sum + (Number.isFinite(value) ? value : 0), 0)
  const valid = parsed.every((value) => Number.isFinite(value) && value >= 0 && value <= 100) && Math.abs(total - 100) < 0.001

  return (
    <div className="demo-panel allocation-panel">
      <div className="demo-panel-heading">
        <div><span className="panel-kicker">PORTFOLIO MIX · HYPOTHETICAL</span><h3>Explore how an allocation is composed</h3></div>
        <span className="illustrative-tag">Interactive</span>
      </div>
      <p className="calculator-intro">Edit the example weights. The chart appears only when the entered allocations total exactly 100%.</p>
      <div className="allocation-layout">
        <div className="allocation-inputs">
          {names.map((name, index) => (
            <div className="allocation-input-row" key={name}>
              <span className="allocation-swatch" style={{ backgroundColor: colors[index] }} />
              <label htmlFor={`allocation-${index}`}>{name}</label>
              <span className="demo-input-wrap"><input id={`allocation-${index}`} type="number" inputMode="decimal" min="0" max="100" step="1" value={allocation[index]} onChange={(event) => { const nextValue = event.currentTarget.value; setAllocation((current) => current.map((value, itemIndex) => itemIndex === index ? nextValue : value)) }} /><small>%</small></span>
            </div>
          ))}
          <div className={`allocation-total${valid ? '' : ' allocation-total-invalid'}`} aria-live="polite"><span>Total</span><strong>{Number.isFinite(total) ? decimal.format(total) : '—'}%</strong></div>
          {!valid && <p className="calculator-error" role="status">Adjust the allocations to total 100% to show the composition chart.</p>}
        </div>
        <div className="allocation-chart-area">
          {valid ? (
            <>
              <svg className="financial-chart allocation-chart" viewBox="0 0 1000 100" role="img" aria-labelledby="allocation-title allocation-description">
                <title id="allocation-title">Illustrative portfolio allocation</title>
                <desc id="allocation-description">{names.map((name, index) => `${name} ${parsed[index]} percent`).join(', ')}. Hypothetical allocation only.</desc>
                {parsed.map((value, index) => {
                  const x = parsed.slice(0, index).reduce((sum, item) => sum + item, 0) * 10
                  return <rect key={names[index]} x={x} y="25" width={value * 10} height="48" fill={colors[index]} />
                })}
              </svg>
              <div className="allocation-legend">
                {names.map((name, index) => <div key={name}><span className="allocation-swatch" style={{ backgroundColor: colors[index] }} /><span>{name}</span><strong>{decimal.format(parsed[index])}%</strong></div>)}
              </div>
            </>
          ) : <div className="allocation-empty" aria-hidden="true"><span>100%</span><p>Set a valid total to view the allocation</p></div>}
        </div>
      </div>
      <p className="demo-caption">Diversifying across asset classes can reduce concentration in some circumstances, but correlations and risk can change. This example does not assess personal suitability.</p>
    </div>
  )
}

function ProductVisual({ path }: DemonstrationProps) {
  if (path === '/ai-intelligence') {
    return <DemonstrationFrame eyebrow="AI-assisted research" title="Organise evidence without mistaking it for certainty." description="A conceptual workflow for turning a market question into a reviewable set of sources, observations and uncertainties."><IntelligenceMap /></DemonstrationFrame>
  }
  if (path === '/ai-analyst') {
    return <DemonstrationFrame eyebrow="AG AI Analyst" title="A research workflow designed to keep evidence and judgement distinct." description="The interface preview and workflow diagram describe product direction only. AI responses and live market data are not connected."><AIAnalystPreview /><AIIntelligenceWorkflow /><CandlestickStudy /><AnalysisPrinciples /></DemonstrationFrame>
  }
  if (path === '/market-radar') {
    return <DemonstrationFrame eyebrow="Market awareness" title="Monitor different markets with their own context." description="FX, indices, commodities, equities and crypto respond to different drivers. A watch process should distinguish volatility from direction and scheduled events from outcomes."><RadarStudy /></DemonstrationFrame>
  }
  if (path === '/risk-intelligence') {
    return <DemonstrationFrame eyebrow="Risk planning" title="Make downside assumptions visible before considering a position." description="These browser-based lessons use user-entered hypothetical values. They are educational calculations, not trading instructions or application tools."><RiskSizingCalculator /><RiskRewardCalculator /></DemonstrationFrame>
  }
  if (path === '/trading-tools') {
    return <DemonstrationFrame eyebrow="Trading calculations" title="Understand what planning formulas can—and cannot—tell you." description="Explore pip-value arithmetic for a clearly defined FX example without connecting an account, market feed or order system."><PipValueDemonstration /></DemonstrationFrame>
  }
  if (path === '/investor-intelligence') {
    return <DemonstrationFrame eyebrow="Portfolio education" title="Explore how asset weights make up a hypothetical portfolio." description="Adjust the sample allocation to see its composition. The display is not a recommended or suitable portfolio for any individual."><PortfolioAllocationDemo /></DemonstrationFrame>
  }
  if (path === '/performance-analytics') {
    return <DemonstrationFrame eyebrow="Performance Analytics" title="A review framework, not an account report." description="The Terminal module is in development. This empty-state concept uses no trading history and displays no performance statistics."><PerformanceAnalyticsPreview /></DemonstrationFrame>
  }
  return null
}

export function FinancialDemonstrations({ path }: DemonstrationProps) {
  return <ProductVisual path={path} />
}
