import { useId } from 'react'

export type AnimationVariant = 'home' | 'analyst'
type AnimationSize = 'large' | 'compact'

const profiles: Record<AnimationVariant, { label: string; title: string }> = {
  home: {
    label: 'AG MARKETS · METHOD EXAMPLE',
    title: 'EUR/USD · Hypothetical price scenario',
  },
  analyst: {
    label: 'AG AI ANALYST · TECHNICAL STUDY',
    title: 'EUR/USD · Hypothetical structure example',
  },
}

const candles = [
  { x: 70, open: 231, close: 219, high: 209, low: 239 },
  { x: 99, open: 219, close: 226, high: 210, low: 234 },
  { x: 128, open: 226, close: 205, high: 198, low: 235 },
  { x: 157, open: 205, close: 211, high: 198, low: 222 },
  { x: 186, open: 211, close: 188, high: 180, low: 219 },
  { x: 215, open: 188, close: 193, high: 181, low: 205 },
  { x: 244, open: 193, close: 175, high: 168, low: 201 },
  { x: 273, open: 175, close: 182, high: 168, low: 190 },
  { x: 302, open: 182, close: 158, high: 150, low: 189 },
  { x: 331, open: 158, close: 163, high: 150, low: 173 },
  { x: 360, open: 163, close: 138, high: 130, low: 169 },
  { x: 389, open: 138, close: 144, high: 130, low: 153 },
  { x: 418, open: 144, close: 117, high: 108, low: 154 },
]

export function AGTradingAnimation({
  variant,
  size = 'large',
}: {
  variant: AnimationVariant
  size?: AnimationSize
}) {
  const id = useId()
  const profile = profiles[variant]

  return (
    <figure className={`ag-trading-animation ag-animation-${size}`} aria-labelledby={`${id}-title`} aria-describedby={`${id}-disclaimer`}>
      <div className="ag-animation-shell">
        <header className="ag-animation-header">
          <div className="ag-animation-brand">
            <span>{profile.label}</span>
            <strong id={`${id}-title`}>{profile.title}</strong>
          </div>
          <span className="ag-animation-mode">HYPOTHETICAL DATA</span>
        </header>
        <svg className="ag-animation-chart" viewBox="0 0 560 310" role="img" aria-labelledby={`${id}-chart-title ${id}-chart-description`}>
          <title id={`${id}-chart-title`}>Hypothetical EUR/USD candlestick analysis</title>
          <desc id={`${id}-chart-description`}>A sample price path and hypothetical entry at 1.0850, take-profit level at 1.0910, and stop-loss level at 1.0820. This is not live market data or actual trading performance.</desc>
          <rect x="42" y="24" width="458" height="245" className="ag-chart-background" />
          <g className="ag-chart-grid">
            <path d="M42 60H500M42 100H500M42 140H500M42 180H500M42 220H500M42 260H500" />
            <path d="M90 24V269M160 24V269M230 24V269M300 24V269M370 24V269M440 24V269" />
          </g>
          <g className="ag-chart-volumes">
            <rect x="65" y="245" width="9" height="18" />
            <rect x="94" y="250" width="9" height="13" />
            <rect x="123" y="239" width="9" height="24" />
            <rect x="152" y="247" width="9" height="16" />
            <rect x="181" y="235" width="9" height="28" />
            <rect x="210" y="244" width="9" height="19" />
            <rect x="239" y="238" width="9" height="25" />
            <rect x="268" y="246" width="9" height="17" />
            <rect x="297" y="232" width="9" height="31" />
            <rect x="326" y="243" width="9" height="20" />
            <rect x="355" y="230" width="9" height="33" />
            <rect x="384" y="241" width="9" height="22" />
            <rect x="413" y="226" width="9" height="37" />
          </g>
          <g className="ag-trade-level ag-level-target">
            <line x1="42" y1="108" x2="500" y2="108" />
          </g>
          <g className="ag-trade-level ag-level-entry">
            <line x1="42" y1="180" x2="500" y2="180" />
          </g>
          <g className="ag-trade-level ag-level-stop">
            <line x1="42" y1="244" x2="500" y2="244" />
          </g>
          <g className="ag-candles">
            {candles.map((candle) => {
              const bullish = candle.close < candle.open
              const bodyY = Math.min(candle.open, candle.close)
              const bodyHeight = Math.max(5, Math.abs(candle.close - candle.open))
              return (
                <g className={bullish ? 'ag-candle ag-candle-up' : 'ag-candle ag-candle-down'} key={candle.x}>
                  <line x1={candle.x + 6} y1={candle.high} x2={candle.x + 6} y2={candle.low} />
                  <rect x={candle.x} y={bodyY} width="12" height={bodyHeight} />
                </g>
              )
            })}
          </g>
          <path
            className="ag-price-path"
            d="M50 233 C78 228 86 215 107 220 S139 230 165 205 S194 208 220 188 S249 196 275 174 S301 184 327 154 S354 163 380 135 S407 144 435 116 S461 112 486 92"
          />
        </svg>
        <div className="ag-chart-legend" aria-label="Illustrative price levels">
          <span><i className="ag-legend-target"></i>Target 1.0910</span>
          <span><i className="ag-legend-entry"></i>Entry 1.0850</span>
          <span><i className="ag-legend-stop"></i>Stop 1.0820</span>
        </div>
        <figcaption className="ag-animation-disclaimer" id={`${id}-disclaimer`}>
          Illustrative example only. Values are hypothetical, not forecasts or actual results. Trading involves risk and losses are possible.
        </figcaption>
      </div>
    </figure>
  )
}
