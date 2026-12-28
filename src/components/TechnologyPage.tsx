import { useState } from 'react'
import {
  ArrowDown,
  ArrowRight,
  BarChart3,
  BrainCircuit,
  Boxes,
  Database,
  Layers3,
  ShieldCheck,
  Workflow,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { applicationConfig } from '../config/application'
import '../technology.css'

const architectureLayers = [
  {
    id: 'market-data',
    name: 'Market Data Layer',
    status: 'Planned',
    description: 'A future layer for market information from identified sources. No live market-data or research provider is currently connected.',
  },
  {
    id: 'ai-engine',
    name: 'AI Intelligence Engine',
    status: 'In development',
    description: 'AI Analyst is intended to help explore questions and compare interpretations. Its current service is unavailable and it generates no AI responses.',
  },
  {
    id: 'market-analysis',
    name: 'Market Analysis Layer',
    status: 'Planned',
    description: 'An intended place to organise market context and analysis. No live market analysis service or connected feed is currently available.',
  },
  {
    id: 'risk-intelligence',
    name: 'Risk Intelligence Layer',
    status: 'In development',
    description: 'Terminal Risk Intelligence is in development. Public-page calculators are hypothetical educational examples, not account-connected risk services.',
  },
  {
    id: 'terminal-experience',
    name: 'Terminal Experience',
    status: 'Available',
    description: 'AG Markets Terminal is the separate customer application. Availability varies by module; four introductory Academy courses are currently available.',
  },
] as const

const technologyPillars = [
  {
    title: 'Artificial Intelligence',
    icon: BrainCircuit,
    status: 'In development',
    text: 'AG Markets intends AI Analyst to support market research by helping users frame questions, examine context and compare possible interpretations. AI responses are not currently available.',
  },
  {
    title: 'Market Intelligence',
    icon: BarChart3,
    status: 'Planned',
    text: 'The planned market-intelligence area is intended to collect and interpret financial-market information. Live market data, news and research providers are not currently connected.',
  },
  {
    title: 'Risk Intelligence',
    icon: ShieldCheck,
    status: 'In development',
    text: 'Risk-focused tools are intended to help people examine exposure, potential downside and hypothetical scenarios. The Terminal risk service is in development; no account-linked risk assessment is available.',
  },
  {
    title: 'Data Infrastructure',
    icon: Database,
    status: 'Planned',
    text: 'Future data infrastructure is intended to organise and deliver financial information with context. No specific provider, feed or processing integration is represented as operational here.',
  },
  {
    title: 'Intelligent Automation',
    icon: Workflow,
    status: 'Planned',
    text: 'Automation may support future analytical workflows and market monitoring. Automated monitoring is not currently available and no live alerting service is claimed.',
  },
  {
    title: 'Platform Engineering',
    icon: Layers3,
    status: 'Available',
    text: 'Terminal is a separate customer application with modules at different stages. Four introductory Academy courses are available. The public website repository does not document Terminal’s underlying stack or deployment design, so no specific implementation architecture is claimed.',
  },
] as const

const processingSteps = [
  {
    title: 'Market information',
    text: 'An illustrative workflow could begin with identified market information and a clearly stated timeframe. No live feed is connected today.',
  },
  {
    title: 'Data processing',
    text: 'A future processing layer could organise information and its source context. This is a conceptual stage, not a description of a live pipeline.',
  },
  {
    title: 'AI interpretation',
    text: 'AI Analyst is intended to help explore context and competing interpretations. Its service currently generates no responses.',
  },
  {
    title: 'Risk assessment',
    text: 'A future workflow could consider assumptions, exposure and downside. It would not determine suitability or remove financial risk.',
  },
  {
    title: 'Intelligence delivery',
    text: 'The separate Terminal is the intended destination for available product experiences. No live analysis output or market signal is shown in this example.',
  },
] as const

const developmentStatuses = [
  {
    name: 'Available',
    className: 'available',
    detail: 'The Terminal access URL is configured, and four introductory Academy courses are available. Production configuration has not been independently verified; this does not mean every Terminal module is live.',
  },
  {
    name: 'In development',
    className: 'development',
    detail: 'AI and Terminal Risk Intelligence areas are being developed. The AI Analyst interface currently generates no AI responses; the Terminal risk service is not connected.',
  },
  {
    name: 'Planned',
    className: 'planned',
    detail: 'Live market-data connections, a market-analysis service, data-provider integrations and automated monitoring are not currently available.',
  },
] as const

const responsiblePrinciples = [
  ['Human decision-making', 'Technology can support exploration; people remain responsible for their own decisions.'],
  ['Responsible AI development', 'AI features should be evaluated carefully before they are made available.'],
  ['Transparency', 'Product status and the limits of information should be made clear.'],
  ['Risk awareness', 'Analysis cannot remove market, model, data or decision-making risk.'],
  ['Data privacy', 'Personal information should be handled in line with the published Privacy Policy.'],
  ['Continuous improvement', 'The platform may evolve; new capabilities need review before release.'],
] as const

function isConfiguredHttpsUrl(value: string): boolean {
  try {
    return new URL(value).protocol === 'https:'
  } catch {
    return false
  }
}

function IntelligenceVisualization() {
  return (
    <div className="technology-visual" aria-label="Illustrative technology network visualization">
      <svg viewBox="0 0 640 460" role="img" aria-labelledby="technology-visual-title technology-visual-description">
        <title id="technology-visual-title">Illustrative AG Markets technology architecture</title>
        <desc id="technology-visual-description">A central intelligence engine connects conceptually to market information, analysis, risk and the Terminal. This is not a live system.</desc>
        <defs>
          <linearGradient id="technology-flow" x1="0" x2="1">
            <stop offset="0" stopColor="#01AB41" stopOpacity=".12" />
            <stop offset=".52" stopColor="#57e08a" stopOpacity=".9" />
            <stop offset="1" stopColor="#01AB41" stopOpacity=".12" />
          </linearGradient>
        </defs>
        <g className="technology-visual-lines" fill="none" stroke="url(#technology-flow)" strokeWidth="1.5">
          <path d="M320 228 154 112M320 228 486 112M320 228 125 342M320 228 515 342M154 112 486 112M125 342 515 342" />
        </g>
        <g className="technology-visual-orbit" fill="none" stroke="#648177" strokeOpacity=".3">
          <circle cx="320" cy="228" r="104" strokeDasharray="3 8" />
          <circle cx="320" cy="228" r="146" strokeDasharray="1 9" />
        </g>
        <g className="technology-visual-center">
          <circle cx="320" cy="228" r="56" fill="#052132" stroke="#01AB41" strokeWidth="1.5" />
          <circle className="technology-visual-pulse" cx="320" cy="228" r="67" fill="none" stroke="#01AB41" strokeOpacity=".38" />
          <path d="M320 199v58M291 228h58M300 208l40 40m0-40-40 40" stroke="#65e28d" strokeOpacity=".75" strokeWidth="1" />
          <circle cx="320" cy="228" r="7" fill="#01AB41" />
        </g>
        <g className="technology-visual-nodes">
          <circle cx="154" cy="112" r="8" /><circle cx="486" cy="112" r="8" />
          <circle cx="125" cy="342" r="8" /><circle cx="515" cy="342" r="8" />
        </g>
        <g className="technology-visual-labels">
          <text x="154" y="82" textAnchor="middle">MARKET DATA</text>
          <text x="486" y="82" textAnchor="middle">ANALYSIS</text>
          <text x="125" y="374" textAnchor="middle">RISK</text>
          <text x="515" y="374" textAnchor="middle">TERMINAL</text>
          <text x="320" y="305" textAnchor="middle">INTELLIGENCE ENGINE</text>
        </g>
      </svg>
      <span className="technology-visual-caption">Conceptual architecture · not a live market system</span>
    </div>
  )
}

export function TechnologyPage() {
  const [selectedLayerId, setSelectedLayerId] = useState<(typeof architectureLayers)[number]['id']>('ai-engine')
  const selectedLayer = architectureLayers.find((layer) => layer.id === selectedLayerId) ?? architectureLayers[1]
  const canLinkToTerminal = isConfiguredHttpsUrl(applicationConfig.applicationUrl)

  return (
    <main className="technology-page" id="main-content" tabIndex={-1}>
      <section className="technology-hero">
        <div className="container technology-hero-grid">
          <div className="technology-hero-copy">
            <nav className="breadcrumbs" aria-label="Breadcrumb">
              <Link to="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Technology Centre</span>
            </nav>
            <div className="eyebrow"><span></span>AG Markets Technology Centre</div>
            <h1>Technology Behind Market Intelligence</h1>
            <p>Discover the technology architecture behind AG Markets, where artificial intelligence, market intelligence and risk analysis come together to support informed financial decision-making.</p>
            <p className="technology-hero-note">The public website is for information, marketing and product education. Financial intelligence tools belong to the separate AG Markets Terminal. The architecture shown here is educational and includes capabilities that are planned or in development.</p>
            <div className="technology-hero-actions">
              <a className="button" href="#technology-architecture">Explore the architecture <ArrowRight size={16} /></a>
              {canLinkToTerminal && (
                <a className="button button-outline" href={applicationConfig.applicationUrl} target="_blank" rel="noopener noreferrer">
                  Visit Terminal <ArrowRight size={16} />
                </a>
              )}
            </div>
          </div>
          <IntelligenceVisualization />
        </div>
      </section>

      <section className="technology-section technology-architecture" id="technology-architecture" aria-labelledby="technology-architecture-title">
        <div className="container">
          <div className="technology-section-heading">
            <div className="eyebrow"><span></span>Conceptual system map</div>
            <h2 id="technology-architecture-title">An architecture in development.</h2>
            <p>Explore the intended relationship between product layers. Select a component to read its current status and scope; connections are illustrative, not live data flows.</p>
          </div>
          <div className="technology-layer-map" aria-label="Interactive educational architecture diagram">
            {architectureLayers.map((layer, index) => (
              <div className="technology-layer-slot" key={layer.id}>
                <button
                  type="button"
                  className={`technology-layer-node${selectedLayerId === layer.id ? ' is-selected' : ''}${layer.id === 'ai-engine' ? ' is-engine' : ''}`}
                  aria-pressed={selectedLayerId === layer.id}
                  onClick={() => setSelectedLayerId(layer.id)}
                >
                  <span className="technology-layer-number">0{index + 1}</span>
                  <strong>{layer.name}</strong>
                  <span className={`technology-status technology-status-${layer.status.toLowerCase().replaceAll(' ', '-')}`}>{layer.status}</span>
                </button>
                {index < architectureLayers.length - 1 && <ArrowRight className="technology-layer-connector" size={20} aria-hidden="true" />}
              </div>
            ))}
          </div>
          <article className="technology-layer-detail" aria-live="polite" aria-atomic="true">
            <span className={`technology-status technology-status-${selectedLayer.status.toLowerCase().replaceAll(' ', '-')}`}>{selectedLayer.status}</span>
            <h3>{selectedLayer.name}</h3>
            <p>{selectedLayer.description}</p>
          </article>
          <p className="technology-disclaimer">AG Markets is owned by First Charter Group (Pty) Ltd. The public website does not provide Terminal functionality, live market feeds, trading tools or AI services.</p>
        </div>
      </section>

      <section className="technology-section technology-pillars" aria-labelledby="technology-pillars-title">
        <div className="container">
          <div className="technology-section-heading">
            <div className="eyebrow"><span></span>Core technology pillars</div>
            <h2 id="technology-pillars-title">Built around useful, understandable tools.</h2>
            <p>These pillars describe product direction and current availability, not a promise that every capability is operational.</p>
          </div>
          <div className="technology-pillar-grid">
            {technologyPillars.map(({ title, icon: Icon, status, text }) => (
              <article className="technology-pillar-card" key={title}>
                <div className="technology-pillar-icon"><Icon size={22} strokeWidth={1.7} aria-hidden="true" /></div>
                <span className={`technology-status technology-status-${status.toLowerCase().replaceAll(' ', '-')}`}>{status}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="technology-section technology-journey" aria-labelledby="technology-journey-title">
        <div className="container">
          <div className="technology-section-heading">
            <div className="eyebrow"><span></span>Illustrative processing journey</div>
            <h2 id="technology-journey-title">From information to considered insight.</h2>
            <p>This example describes a possible future analytical workflow only. No live market information or AI result is used.</p>
          </div>
          <ol className="technology-journey-list">
            {processingSteps.map((step, index) => (
              <li key={step.title}>
                <div className="technology-journey-step">
                  <span className="technology-journey-number">0{index + 1}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
                {index < processingSteps.length - 1 && <ArrowDown className="technology-journey-connector" size={18} aria-hidden="true" />}
              </li>
            ))}
          </ol>
          <p className="technology-example-note"><Boxes size={16} aria-hidden="true" /> Illustrative example only · Not a live feed, investment recommendation or trading signal</p>
        </div>
      </section>

      <section className="technology-responsible" aria-labelledby="technology-responsible-title">
        <div className="container technology-responsible-grid">
          <div className="technology-section-heading">
            <div className="eyebrow"><span></span>Responsible technology</div>
            <h2 id="technology-responsible-title">Technology should inform, not decide.</h2>
            <p>AG Markets is designed as a general information and education platform. It is not a financial adviser, and no regulatory approval is claimed.</p>
            <p>AI-generated insights, if made available in future, can be inaccurate or incomplete and cannot guarantee financial outcomes. Verify important information independently.</p>
          </div>
          <ul className="technology-principles">
            {responsiblePrinciples.map(([title, detail], index) => (
              <li key={title}>
                <span>0{index + 1}</span>
                <div><h3>{title}</h3><p>{detail}</p></div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="technology-section technology-status-section" aria-labelledby="technology-status-title">
        <div className="container">
          <div className="technology-section-heading">
            <div className="eyebrow"><span></span>Technology development status</div>
            <h2 id="technology-status-title">A clear view of what is ready.</h2>
            <p>Statuses reflect reviewed public-site content and repository configuration, not an independent audit of production services.</p>
          </div>
          <div className="technology-status-grid">
            {developmentStatuses.map(({ name, className, detail }) => (
              <article className="technology-status-card" key={name}>
                <span className={`technology-status technology-status-${className}`}>{name}</span>
                <p>{detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="technology-cta" aria-labelledby="technology-cta-title">
        <div className="container technology-cta-inner">
          <div>
            <div className="eyebrow"><span></span>AG Markets</div>
            <h2 id="technology-cta-title">Explore the AG Markets Ecosystem</h2>
            <p>Explore product direction and current availability. Available Terminal features vary by module; AI responses and live market data are not currently connected.</p>
          </div>
          <div className="technology-cta-links">
            <Link to="/ai-analyst">AI Analyst <ArrowRight size={15} /></Link>
            <Link to="/risk-intelligence">Risk Intelligence <ArrowRight size={15} /></Link>
            <Link to="/market-radar">Market Radar <ArrowRight size={15} /></Link>
            <Link to="/trust">Trust Centre <ArrowRight size={15} /></Link>
            {canLinkToTerminal && (
              <a href={applicationConfig.applicationUrl} target="_blank" rel="noopener noreferrer">
                Open AG Markets Terminal <ArrowRight size={15} />
              </a>
            )}
          </div>
        </div>
      </section>
    </main>
  )
}
