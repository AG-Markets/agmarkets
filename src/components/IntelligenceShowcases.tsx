import { useId } from 'react'
import { BrainCircuit, Database, Globe2, ShieldCheck } from 'lucide-react'

const workflowStages = [
  { title: 'Market Data', description: 'Sourced inputs and context', icon: Database },
  { title: 'AI Processing', description: 'Research and interpretation', icon: BrainCircuit },
  { title: 'Risk Analysis', description: 'Exposure and downside review', icon: ShieldCheck },
  { title: 'Market Intelligence', description: 'Structured decision context', icon: Globe2 },
]

export function AIIntelligenceWorkflow() {
  const titleId = useId()

  return (
    <div className="intelligence-workflow" role="group" aria-labelledby={titleId}>
      <div className="intelligence-visual-heading">
        <p className="showcase-kicker">PRODUCT DIRECTION · NOT LIVE</p>
        <h3 id={titleId}>Intended intelligence workflow</h3>
        <p>Market Data → AI Processing → Risk Analysis → Market Intelligence</p>
      </div>
      <ol className="intelligence-workflow__stages">
        {workflowStages.map(({ title, description, icon: Icon }, index) => (
          <li className="intelligence-workflow__stage" key={title}>
            <span className="intelligence-workflow__icon"><Icon size={19} aria-hidden="true" /></span>
            <span className="intelligence-workflow__number">0{index + 1}</span>
            <strong>{title}</strong>
            <span className="intelligence-workflow__description">{description}</span>
          </li>
        ))}
      </ol>
      <p className="intelligence-workflow__note">
        Planned product vision only. Live market data and AI responses are not connected, and Risk Intelligence remains in development.
      </p>
    </div>
  )
}

export function GlobalNetworkIllustration() {
  const titleId = useId()
  const descriptionId = useId()

  return (
    <figure className="global-network" aria-labelledby={titleId} aria-describedby={descriptionId}>
      <div className="global-network__heading">
        <p className="showcase-kicker">GLOBAL MARKET CONTEXT · CONCEPT</p>
        <h3 id={titleId}>A connected view of global markets</h3>
      </div>
      <svg className="global-network__globe" viewBox="0 0 360 330" role="img" aria-labelledby={`${titleId}-svg ${descriptionId}`}>
        <title id={`${titleId}-svg`}>Conceptual global intelligence network</title>
        <desc id={descriptionId}>An abstract globe with connected points. It does not show live market data or active geographic coverage.</desc>
        <circle className="global-network__rim" cx="180" cy="158" r="127" />
        <ellipse className="global-network__latitude" cx="180" cy="158" rx="127" ry="55" />
        <ellipse className="global-network__latitude" cx="180" cy="158" rx="127" ry="94" />
        <ellipse className="global-network__longitude" cx="180" cy="158" rx="58" ry="127" />
        <ellipse className="global-network__longitude" cx="180" cy="158" rx="101" ry="127" />
        <path className="global-network__route" d="M75 199 126 116l55 42 57-68 46 58M95 101l63 69 75 37 34 48M126 116l14 104 98-52" />
        <path className="global-network__route global-network__route--secondary" d="M75 199 158 170l80 67M126 116l112 121M181 158l57-68" />
        <circle className="global-network__node global-network__node--one" cx="75" cy="199" r="4" />
        <circle className="global-network__node global-network__node--two" cx="126" cy="116" r="4" />
        <circle className="global-network__node global-network__node--three" cx="181" cy="158" r="5" />
        <circle className="global-network__node global-network__node--four" cx="238" cy="90" r="4" />
        <circle className="global-network__node global-network__node--five" cx="284" cy="148" r="4" />
        <circle className="global-network__node global-network__node--six" cx="238" cy="237" r="4" />
        <circle className="global-network__node global-network__node--seven" cx="95" cy="101" r="3" />
        <text className="global-network__label" x="180" y="316" textAnchor="middle">ILLUSTRATIVE NETWORK · NO LIVE FEED</text>
      </svg>
      <figcaption>Conceptual illustration of AG Markets’ global intelligence vision—not a live network or coverage map.</figcaption>
    </figure>
  )
}
