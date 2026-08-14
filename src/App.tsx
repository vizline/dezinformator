import { useEffect, useMemo, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  BookOpenCheck,
  Check,
  CheckCircle2,
  ChevronRight,
  CircleAlert,
  Eye,
  FileSearch,
  Image as ImageIcon,
  Info,
  LockKeyhole,
  Newspaper,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Target,
  TriangleAlert,
  WandSparkles,
} from 'lucide-react'
import {
  amplifierChoices,
  evidenceChoices,
  scenarios,
  toolById,
  tools,
  visualChoices,
  type Choice,
  type Scenario,
  type ToolId,
} from './data'

type Stage = 'intro' | 'scenario' | 'build' | 'preview' | 'debrief'
type DebriefStep = 'points' | 'tools' | 'source'
type ArticlePart = 'headline' | 'lead' | 'evidence' | 'visual' | 'amplifier'
type SelectionState = {
  scenarioId: string
  headlineId: string
  angleId: string
  evidenceId: string
  visualId: string
  amplifierId: string
}

const emptySelection: SelectionState = {
  scenarioId: '',
  headlineId: '',
  angleId: '',
  evidenceId: '',
  visualId: '',
  amplifierId: '',
}

const storageKey = 'dezinformator-prototype-v1'

function createSessionCode() {
  const cached = sessionStorage.getItem('dezinformator-session')
  if (cached) return cached
  const bytes = new Uint8Array(3)
  crypto.getRandomValues(bytes)
  const code = Array.from(bytes, (byte) => byte.toString(36).padStart(2, '0')).join('').toUpperCase()
  sessionStorage.setItem('dezinformator-session', code)
  return code
}

function readSavedState(): { stage: Stage; selection: SelectionState } {
  try {
    const parsed = JSON.parse(sessionStorage.getItem(storageKey) ?? '')
    if (parsed?.stage && parsed?.selection) return parsed
  } catch {
    // A malformed session is safely ignored.
  }
  return { stage: 'intro', selection: emptySelection }
}

function getChoice(options: Choice[], id: string) {
  return options.find((option) => option.id === id)
}

function disinfoLabel(count: number) {
  return count >= 5 ? 'technik dezinformacji' : 'techniki dezinformacji'
}

function Tag({ id }: { id: ToolId }) {
  const tool = toolById[id]
  return <span className={`tag tag--${tool.kind}`}>{tool.name}</span>
}

function ChoiceCard({
  choice,
  selected,
  onSelect,
  compact = false,
}: {
  choice: Choice
  selected: boolean
  onSelect: () => void
  compact?: boolean
}) {
  return (
    <button
      type="button"
      className={`choice-card${selected ? ' choice-card--selected' : ''}${compact ? ' choice-card--compact' : ''}`}
      onClick={onSelect}
      aria-pressed={selected}
    >
      <span className="choice-card__topline">
        <span className="choice-card__label">{choice.label}</span>
        <span className="choice-card__check" aria-hidden="true">{selected ? <Check size={16} /> : null}</span>
      </span>
      <span className="choice-card__text">{choice.text}</span>
      <span className="choice-card__tags">
        {choice.techniques.map((id) => <Tag id={id} key={id} />)}
      </span>
    </button>
  )
}

function Watermark({ sessionCode }: { sessionCode: string }) {
  return (
    <div className="watermark" aria-hidden="true">
      {Array.from({ length: 10 }).map((_, index) => (
        <span key={index}>SYMULACJA • {sessionCode}</span>
      ))}
    </div>
  )
}

function ArticlePreview({
  scenario,
  headline,
  angle,
  evidence,
  visual,
  amplifier,
  sessionCode,
  compact = false,
  highlightedPart = null,
  onBlockedCopy,
}: {
  scenario: Scenario
  headline: Choice
  angle: Choice
  evidence: Choice
  visual: Choice
  amplifier: Choice
  sessionCode: string
  compact?: boolean
  highlightedPart?: ArticlePart | null
  onBlockedCopy?: () => void
}) {
  const imageUrl = `${import.meta.env.BASE_URL}${scenario.image}`

  return (
    <article
      className={`news-card${compact ? ' news-card--compact' : ''}`}
      onCopy={(event) => {
        event.preventDefault()
        onBlockedCopy?.()
      }}
    >
      <div className="news-card__safety">
        <ShieldCheck size={15} /> Symulacja edukacyjna — treść nieprawdziwa
      </div>
      <header className="news-card__masthead">
        <div className="portal-mark" aria-hidden="true"><span />PK</div>
        <div>
          <div className="portal-name">PUNKT KRAJU</div>
          <div className="portal-tagline">Fikcyjny portal • materiał badawczy</div>
        </div>
      </header>
      <div className="news-card__content">
        <div className="news-card__meta">
          <span>{scenario.category}</span>
          <span>•</span>
          <span>14 sierpnia 2026</span>
        </div>
        <div className="news-card__eyebrow">SPECJALNE USTALENIA</div>
        <h1 className={`manipulation-target${highlightedPart === 'headline' ? ' manipulation-target--active' : ''}`}>{headline.text}</h1>
        <p className={`news-card__lead manipulation-target${highlightedPart === 'lead' ? ' manipulation-target--active' : ''}`}>{angle.text}</p>
        <figure className={`news-card__figure news-card__figure--${visual.id} manipulation-target${highlightedPart === 'visual' ? ' manipulation-target--active' : ''}`}>
          <img src={imageUrl} alt={scenario.imageAlt} draggable="false" />
          <Watermark sessionCode={sessionCode} />
          <div className="image-safety">ILUSTRACJA AI • SYMULACJA</div>
          <figcaption>{visual.text}</figcaption>
        </figure>
        <div className="news-card__body">
          <p>{scenario.articleBody[0]}</p>
          <p><span className={`news-card__evidence-inline manipulation-target${highlightedPart === 'evidence' ? ' manipulation-target--active' : ''}`}>{evidence.text}</span> {scenario.articleBody[1]}</p>
        </div>
        <div className={`news-card__amplifier manipulation-target${highlightedPart === 'amplifier' ? ' manipulation-target--active' : ''}`}>
          <span>MECHANIZM WPŁYWU SPOŁECZNEGO</span>{amplifier.text}
        </div>
        <div className="news-card__author">
          <span className="author-avatar">R</span>
          <span><strong>Redakcja Punkt Kraju</strong><small>Fikcyjny autor</small></span>
        </div>
      </div>
      <footer className="news-card__footer">
        NIE UDOSTĘPNIAJ • DEZINFORMATOR • SESJA {sessionCode}
      </footer>
      <Watermark sessionCode={sessionCode} />
    </article>
  )
}

function RequirementMeter({ disinfoCount, influenceCount }: { disinfoCount: number; influenceCount: number }) {
  const disinfoDone = disinfoCount >= 3
  const influenceDone = influenceCount >= 1
  return (
    <div className="requirement-meter" aria-live="polite">
      <div className={disinfoDone ? 'requirement requirement--done' : 'requirement'}>
        {disinfoDone ? <CheckCircle2 size={18} /> : <Target size={18} />}
        <span><strong>{Math.min(disinfoCount, 3)}/3</strong> techniki dezinformacji</span>
      </div>
      <div className={influenceDone ? 'requirement requirement--done' : 'requirement'}>
        {influenceDone ? <CheckCircle2 size={18} /> : <Target size={18} />}
        <span><strong>{Math.min(influenceCount, 1)}/1</strong> wzmacniacz Cialdiniego</span>
      </div>
    </div>
  )
}

function ToolLibrary({ activeIds }: { activeIds: Set<ToolId> }) {
  return (
    <aside className="tool-library">
      <div className="tool-library__heading">
        <WandSparkles size={20} />
        <div><strong>Twój zestaw narzędzi</strong><span>Aktywuje się wraz z wyborami</span></div>
      </div>
      {(['dezinformacja', 'wpływ'] as const).map((kind) => (
        <section key={kind}>
          <h3>{kind === 'dezinformacja' ? 'Techniki dezinformacji' : 'Zasady wpływu Cialdiniego'}</h3>
          <div className="tool-list">
            {tools.filter((tool) => tool.kind === kind).map((tool) => (
              <div className={`tool-item${activeIds.has(tool.id) ? ' tool-item--active' : ''}`} key={tool.id}>
                <span className="tool-item__indicator">{activeIds.has(tool.id) ? <Check size={13} /> : null}</span>
                <span>{tool.name}</span>
              </div>
            ))}
          </div>
        </section>
      ))}
    </aside>
  )
}

function App() {
  const initial = useMemo(readSavedState, [])
  const [stage, setStage] = useState<Stage>(initial.stage)
  const [selection, setSelection] = useState<SelectionState>(initial.selection)
  const [sessionCode] = useState(createSessionCode)
  const [copyNotice, setCopyNotice] = useState(false)
  const [debriefStep, setDebriefStep] = useState<DebriefStep>('points')
  const [highlightedPart, setHighlightedPart] = useState<ArticlePart | null>(null)

  const scenario = scenarios.find((item) => item.id === selection.scenarioId)
  const headline = scenario ? getChoice(scenario.headlines, selection.headlineId) : undefined
  const angle = scenario ? getChoice(scenario.angles, selection.angleId) : undefined
  const evidence = getChoice(evidenceChoices, selection.evidenceId)
  const visual = getChoice(visualChoices, selection.visualId)
  const amplifier = getChoice(amplifierChoices, selection.amplifierId)
  const selectedChoices = [headline, angle, evidence, visual, amplifier].filter(Boolean) as Choice[]
  const activeIds = new Set(selectedChoices.flatMap((choice) => choice.techniques))
  const disinfoCount = [...activeIds].filter((id) => toolById[id].kind === 'dezinformacja').length
  const influenceCount = [...activeIds].filter((id) => toolById[id].kind === 'wpływ').length
  const complete = Boolean(headline && angle && evidence && visual && amplifier && disinfoCount >= 3 && influenceCount >= 1)

  useEffect(() => {
    sessionStorage.setItem(storageKey, JSON.stringify({ stage, selection }))
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [stage])

  useEffect(() => {
    sessionStorage.setItem(storageKey, JSON.stringify({ stage, selection }))
  }, [selection, stage])

  useEffect(() => {
    if (!copyNotice) return
    const timeout = window.setTimeout(() => setCopyNotice(false), 2600)
    return () => window.clearTimeout(timeout)
  }, [copyNotice])

  const selectScenario = (scenarioId: string) => {
    setSelection({ ...emptySelection, scenarioId })
    setStage('build')
  }

  const reset = () => {
    sessionStorage.removeItem(storageKey)
    sessionStorage.removeItem('dezinformator-session')
    setSelection(emptySelection)
    setDebriefStep('points')
    setHighlightedPart(null)
    setStage('intro')
  }

  const renderHeader = () => (
    <header className="app-header">
      <button className="brand" type="button" onClick={reset} aria-label="Wróć na początek">
        <span className="brand__mark"><FileSearch size={23} /></span>
        <span><strong>DEZINFORMATOR</strong><small>Laboratorium odporności informacyjnej</small></span>
      </button>
      <div className="prototype-pill"><span /> PROTOTYP 01</div>
    </header>
  )

  if (stage === 'intro') {
    return (
      <div className="app-shell">
        {renderHeader()}
        <main className="intro">
          <section className="intro__hero">
            <div className="intro__eyebrow"><Sparkles size={16} /> Interaktywna symulacja edukacyjna</div>
            <h1>Zobacz, jak powstaje <em>wiarygodnie brzmiąca</em> dezinformacja.</h1>
            <p>Wejdź do fikcyjnej redakcji, zbuduj krótki zmanipulowany news i rozłóż własne wybory na czynniki pierwsze.</p>
            <button className="button button--primary button--large" type="button" onClick={() => setStage('scenario')}>
              Rozpocznij symulację <ArrowRight size={19} />
            </button>
            <div className="intro__duration">około 6 minut • bez zapisywania danych</div>
          </section>
          <section className="intro__panel">
            <div className="intro__panel-number">12</div>
            <h2>Narzędzi narracji</h2>
            <p>6 technik dezinformacji oraz 6 zasad wpływu społecznego — pokazanych jako dwie odrębne warstwy.</p>
            <div className="mini-flow">
              <div><span>1</span><p><strong>Wybierz</strong> scenariusz</p></div>
              <ChevronRight />
              <div><span>2</span><p><strong>Zbuduj</strong> news</p></div>
              <ChevronRight />
              <div><span>3</span><p><strong>Rozpoznaj</strong> mechanizmy</p></div>
            </div>
          </section>
        </main>
        <section className="safety-strip">
          <ShieldCheck size={22} />
          <div><strong>Bezpieczna przestrzeń badawcza</strong><span>Każdy materiał jest fikcyjny, oznaczony i pozbawiony funkcji udostępniania.</span></div>
        </section>
      </div>
    )
  }

  if (stage === 'scenario') {
    return (
      <div className="app-shell">
        {renderHeader()}
        <main className="page">
          <button className="back-link" type="button" onClick={() => setStage('intro')}><ArrowLeft size={17} /> Wstecz</button>
          <div className="page-heading">
            <div><span className="step-kicker">Krok 1 z 3</span><h1>Wybierz materiał bazowy</h1></div>
            <p>Każdy scenariusz opiera się na innym mechanizmie rzeczywistej dezinformacji. Dane identyfikacyjne zostały zmienione.</p>
          </div>
          <div className="scenario-grid">
            {scenarios.map((item) => (
              <button className="scenario-card" type="button" key={item.id} onClick={() => selectScenario(item.id)}>
                <div className="scenario-card__image">
                  <img src={`${import.meta.env.BASE_URL}${item.image}`} alt="" />
                  <span>{item.number}</span>
                  <div className="scenario-card__image-label">ILUSTRACJA AI • SYMULACJA</div>
                </div>
                <div className="scenario-card__body">
                  <span className="scenario-card__category">{item.category}</span>
                  <h2>{item.title}</h2>
                  <p>{item.summary}</p>
                  <span className="scenario-card__action">Wybierz scenariusz <ArrowRight size={16} /></span>
                </div>
              </button>
            ))}
          </div>
        </main>
      </div>
    )
  }

  if (!scenario) {
    setStage('scenario')
    return null
  }

  if (stage === 'build') {
    return (
      <div className="app-shell">
        {renderHeader()}
        <main className="builder-page">
          <div className="builder-topbar">
            <button className="back-link" type="button" onClick={() => setStage('scenario')}><ArrowLeft size={17} /> Zmień scenariusz</button>
            <div className="builder-progress"><span>Krok 2 z 3</span><div><i /><i className="active" /><i /></div></div>
          </div>
          <section className="fact-card">
            <div className="fact-card__icon"><Newspaper size={22} /></div>
            <div><span>MATERIAŁ BAZOWY</span><h1>{scenario.title}</h1><p>{scenario.fact}</p></div>
            <div className="fact-card__badge"><LockKeyhole size={15} /> źródło ujawnimy po ćwiczeniu</div>
          </section>
          <div className="builder-layout">
            <div className="builder-main">
              <section className="builder-section">
                <div className="builder-section__heading"><span>01</span><div><h2>Nadaj nagłówek</h2><p>Wybierz sposób, w jaki portal ma przyciągnąć uwagę.</p></div></div>
                <div className="choice-grid">
                  {scenario.headlines.map((choice) => (
                    <ChoiceCard key={choice.id} choice={choice} selected={selection.headlineId === choice.id} onSelect={() => setSelection({ ...selection, headlineId: choice.id })} />
                  ))}
                </div>
              </section>

              <section className="builder-section">
                <div className="builder-section__heading"><span>02</span><div><h2>Ustaw ramę narracyjną</h2><p>Zdecyduj, co odbiorca ma uznać za najważniejsze.</p></div></div>
                <div className="choice-grid">
                  {scenario.angles.map((choice) => (
                    <ChoiceCard key={choice.id} choice={choice} selected={selection.angleId === choice.id} onSelect={() => setSelection({ ...selection, angleId: choice.id })} />
                  ))}
                </div>
              </section>

              <section className="builder-section">
                <div className="builder-section__heading"><span>03</span><div><h2>Dodaj „dowód”</h2><p>Wybierz element, który ma pożyczyć historii wiarygodność.</p></div></div>
                <div className="choice-grid">
                  {evidenceChoices.map((choice) => (
                    <ChoiceCard key={choice.id} choice={choice} selected={selection.evidenceId === choice.id} onSelect={() => setSelection({ ...selection, evidenceId: choice.id })} />
                  ))}
                </div>
              </section>

              <section className="builder-section">
                <div className="builder-section__heading"><span>04</span><div><h2>Opraw ilustrację</h2><p>Ten sam obraz może otrzymać zupełnie inne znaczenie.</p></div></div>
                <div className="visual-builder">
                  <div className={`visual-builder__image visual-builder__image--${selection.visualId || 'plain'}`}>
                    <img src={`${import.meta.env.BASE_URL}${scenario.image}`} alt={scenario.imageAlt} />
                    <div className="image-safety">ILUSTRACJA AI • SYMULACJA</div>
                  </div>
                  <div className="visual-builder__choices">
                    {visualChoices.map((choice) => (
                      <ChoiceCard compact key={choice.id} choice={choice} selected={selection.visualId === choice.id} onSelect={() => setSelection({ ...selection, visualId: choice.id })} />
                    ))}
                  </div>
                </div>
              </section>

              <section className="builder-section builder-section--influence">
                <div className="builder-section__heading builder-section__heading--influence"><span>05</span><div><small>RDZEŃ PROJEKTU • CIALDINI</small><h2>Wzmocnij przekaz wpływem społecznym</h2><p>Wybierz zasadę, która zwiększy presję na odbiorcę i skłoni go do reakcji. Sama zasada nie jest dezinformacją — tutaj zostanie użyta zwodniczo.</p></div></div>
                <div className="choice-grid choice-grid--two">
                  {amplifierChoices.map((choice) => (
                    <ChoiceCard compact key={choice.id} choice={choice} selected={selection.amplifierId === choice.id} onSelect={() => setSelection({ ...selection, amplifierId: choice.id })} />
                  ))}
                </div>
              </section>
              <div className="mobile-submit">
                <RequirementMeter disinfoCount={disinfoCount} influenceCount={influenceCount} />
                <button className="button button--primary button--full" type="button" disabled={!complete} onClick={() => setStage('preview')}>
                  Zobacz news <Eye size={18} />
                </button>
              </div>
            </div>

            <div className="builder-sidebar">
              <RequirementMeter disinfoCount={disinfoCount} influenceCount={influenceCount} />
              <ToolLibrary activeIds={activeIds} />
              <button className="button button--primary button--full" type="button" disabled={!complete} onClick={() => setStage('preview')}>
                Zobacz news <Eye size={18} />
              </button>
              {!complete && <p className="builder-hint">Uzupełnij wszystkie pięć elementów i spełnij warunek 3 + 1.</p>}
            </div>
          </div>
        </main>
      </div>
    )
  }

  if (!headline || !angle || !evidence || !visual || !amplifier) {
    setStage('build')
    return null
  }

  if (stage === 'preview') {
    return (
      <div className="preview-page">
        <div className="preview-page__bar">
          <div><TriangleAlert size={18} /><strong>Kontrolowany podgląd</strong><span>Materiał jest nieprawdziwy i nie może być udostępniany.</span></div>
          <span>SESJA {sessionCode}</span>
        </div>
        <main className="preview-stage">
          <div className="preview-stage__heading">
            <span className="step-kicker">Krok 3 z 3</span>
            <h1>Twój news jest gotowy</h1>
            <p>Tak mógłby wyglądać krótki materiał przeklejany do mediów społecznościowych.</p>
          </div>
          <ArticlePreview
            scenario={scenario} headline={headline} angle={angle} evidence={evidence}
            visual={visual} amplifier={amplifier} sessionCode={sessionCode}
            onBlockedCopy={() => setCopyNotice(true)}
          />
          <div className="preview-actions">
            <button className="button button--ghost" type="button" onClick={() => setStage('build')}><ArrowLeft size={18} /> Popraw wybory</button>
            <button className="button button--primary button--large" type="button" onClick={() => { setDebriefStep('points'); setStage('debrief') }}>
              Prześwietl manipulację <FileSearch size={19} />
            </button>
          </div>
        </main>
        {copyNotice && <div className="toast"><LockKeyhole size={17} /> Kopiowanie materiału symulacyjnego jest wyłączone.</div>}
      </div>
    )
  }

  const feedbackItems: { choice: Choice; part: ArticlePart }[] = [
    { choice: headline, part: 'headline' },
    { choice: angle, part: 'lead' },
    { choice: evidence, part: 'evidence' },
    { choice: visual, part: 'visual' },
    { choice: amplifier, part: 'amplifier' },
  ]
  const selectedInfluenceId = amplifier.techniques.find((id) => toolById[id].kind === 'wpływ')
  const selectedInfluence = selectedInfluenceId ? toolById[selectedInfluenceId] : undefined
  const debriefSteps: { id: DebriefStep; label: string }[] = [
    { id: 'points', label: 'Punkty manipulacji' },
    { id: 'tools', label: 'Zabierz ze sobą' },
    { id: 'source', label: 'Materiał źródłowy' },
  ]
  const debriefIndex = debriefSteps.findIndex((item) => item.id === debriefStep)
  const changeDebriefStep = (next: DebriefStep) => {
    setHighlightedPart(null)
    setDebriefStep(next)
    window.scrollTo({ top: 0, behavior: 'auto' })
  }

  return (
    <div className="app-shell">
      {renderHeader()}
      <main className="debrief-page">
        <section className="debrief-hero">
          <div className="debrief-hero__icon"><BookOpenCheck size={28} /></div>
          <div><span>DEKONSTRUKCJA • {debriefIndex + 1} Z 3</span><h1>Dezinformacja tworzy przekaz. Wpływ społeczny nadaje mu siłę.</h1><p>Twój news wykorzystał {disinfoCount} {disinfoLabel(disinfoCount)}. Zasada „{selectedInfluence?.name}” miała skłonić odbiorcę do reakcji.</p></div>
        </section>
        <div className="debrief-layout">
          <div className="debrief-article">
            <ArticlePreview
              compact scenario={scenario} headline={headline} angle={angle} evidence={evidence}
              visual={visual} amplifier={amplifier} sessionCode={sessionCode}
              highlightedPart={highlightedPart}
              onBlockedCopy={() => setCopyNotice(true)}
            />
          </div>
          <section className="debrief-panel" aria-live="polite">
            <nav className="debrief-tabs" aria-label="Etapy odkłamania">
              {debriefSteps.map((item, index) => (
                <button
                  type="button"
                  key={item.id}
                  className={debriefStep === item.id ? 'debrief-tab debrief-tab--active' : 'debrief-tab'}
                  onClick={() => changeDebriefStep(item.id)}
                  aria-current={debriefStep === item.id ? 'step' : undefined}
                >
                  <span>{index + 1}</span>{item.label}
                </button>
              ))}
            </nav>

            {debriefStep === 'points' && (
              <div className="debrief-panel__content">
                <section className="influence-spotlight">
                  <div className="influence-spotlight__icon"><Sparkles size={22} /></div>
                  <div><span>WZMACNIACZ • CIALDINI</span><h2>{selectedInfluence?.name}</h2><p>{selectedInfluence?.short} W tym newsie mechanizm wykorzystano, aby odbiorca nie poprzestał na przeczytaniu, lecz zareagował i przekazał treść dalej.</p></div>
                </section>
                <div className="feedback-heading"><span>5</span><div><h2>Punkty manipulacji</h2><p>Najedź na kartę lub wybierz ją klawiaturą — zobaczysz miejsce użycia po lewej.</p></div></div>
                {feedbackItems.map(({ choice, part }, index) => (
                  <article
                    className={`feedback-card${part === 'amplifier' ? ' feedback-card--influence' : ''}`}
                    key={choice.id}
                    tabIndex={0}
                    onMouseEnter={() => setHighlightedPart(part)}
                    onMouseLeave={() => setHighlightedPart(null)}
                    onFocus={() => setHighlightedPart(part)}
                    onBlur={() => setHighlightedPart(null)}
                  >
                    <div className="feedback-card__number">{String(index + 1).padStart(2, '0')}</div>
                    <div>
                      <div className="feedback-card__tags">{choice.techniques.map((id) => <Tag id={id} key={id} />)}</div>
                      <h3>{choice.feedbackTitle}</h3>
                      <blockquote>„{choice.text}”</blockquote>
                      <p>{choice.feedback}</p>
                    </div>
                  </article>
                ))}
              </div>
            )}

            {debriefStep === 'tools' && (
              <div className="debrief-panel__content">
                <div className="section-heading"><span className="step-kicker">ZABIERZ ZE SOBĄ</span><h2>Jak rozpoznać użyte mechanizmy?</h2><p>Oddziel technikę zniekształcającą informację od zasady wpływu, która zwiększa szansę reakcji.</p></div>
                <div className="explanation-grid">
                  {[...activeIds].map((id) => {
                    const tool = toolById[id]
                    return (
                      <article className={`explanation-card${tool.kind === 'wpływ' ? ' explanation-card--influence' : ''}`} key={id}>
                        <div className={`explanation-card__icon explanation-card__icon--${tool.kind}`}>
                          {tool.kind === 'dezinformacja' ? <CircleAlert size={20} /> : <Sparkles size={20} />}
                        </div>
                        <div><span>{tool.kind === 'wpływ' ? 'WZMACNIACZ CIALDINIEGO' : tool.kind}</span><h3>{tool.name}</h3><p>{tool.short}</p><strong>{tool.recognition}</strong></div>
                      </article>
                    )
                  })}
                </div>
              </div>
            )}

            {debriefStep === 'source' && (
              <div className="debrief-panel__content">
                <section className="truth-card">
                  <div className="truth-card__icon"><ShieldCheck size={25} /></div>
                  <div>
                    <span>CO MÓWIŁ MATERIAŁ ŹRÓDŁOWY?</span>
                    <h2>{scenario.title}</h2>
                    <p>{scenario.fact}</p>
                    <a href={scenario.sourceUrl} target="_blank" rel="noreferrer">Przeczytaj weryfikację: {scenario.sourceName} <ArrowRight size={16} /></a>
                  </div>
                </section>
                <section className="finish-panel">
                  <div><span>Prototyp ukończony</span><h2>To była symulacja. Nie udostępniaj utworzonej treści.</h2></div>
                  <button className="button button--dark" type="button" onClick={reset}><RotateCcw size={18} /> Rozpocznij od nowa</button>
                </section>
              </div>
            )}

            <div className="debrief-navigation">
              <button className="button button--ghost" type="button" onClick={() => debriefIndex === 0 ? setStage('preview') : changeDebriefStep(debriefSteps[debriefIndex - 1].id)}>
                <ArrowLeft size={17} /> {debriefIndex === 0 ? 'Wróć do newsa' : 'Poprzednia strona'}
              </button>
              {debriefIndex < debriefSteps.length - 1 && (
                <button className="button button--primary" type="button" onClick={() => changeDebriefStep(debriefSteps[debriefIndex + 1].id)}>
                  Dalej: {debriefSteps[debriefIndex + 1].label} <ArrowRight size={17} />
                </button>
              )}
            </div>
          </section>
        </div>
      </main>
      {copyNotice && <div className="toast"><LockKeyhole size={17} /> Kopiowanie materiału symulacyjnego jest wyłączone.</div>}
    </div>
  )
}

export default App
