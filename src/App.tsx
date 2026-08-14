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
  type Choice,
  type Scenario,
  type ToolId,
  type VisualChoice,
} from './data'
import { KnowledgeMatchingExercise, KnowledgeTheory } from './KnowledgeModule'

type Stage = 'intro' | 'knowledge-disinfo' | 'knowledge-disinfo-quiz' | 'knowledge-influence' | 'knowledge-influence-quiz' | 'scenario' | 'build' | 'preview' | 'debrief'
type DebriefStep = 'points' | 'tools' | 'source'
type ArticlePart = 'headline' | 'lead' | 'evidence' | 'visual' | 'amplifier'
type QuizPart = Exclude<ArticlePart, 'visual'>
type QuizEntry = {
  selected: ToolId[]
  submitted: ToolId[] | null
  solved: boolean
}
type QuizState = Record<QuizPart, QuizEntry>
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
const knowledgeStorageKey = 'dezinformator-knowledge-complete'
const quizParts: QuizPart[] = ['headline', 'lead', 'evidence', 'amplifier']

const quizPartLabels: Record<QuizPart, string> = {
  headline: 'Nagłówek',
  lead: 'Lead',
  evidence: 'Pozorny „dowód”',
  amplifier: 'Mechanizm wpływu społecznego',
}

const absenceReasons: Record<ToolId, string> = {
  clickbait: 'Ten zabieg dotyczy sensacyjnego nagłówka obiecującego więcej, niż daje treść. W analizowanym fragmencie nie na tym opiera się manipulacja.',
  emocje: 'Język emocjonalny wywołuje przede wszystkim strach, gniew lub oburzenie. Tutaj główny zabieg działa inaczej i nie polega na samej intensywności emocji.',
  podszywanie: 'Podszywanie wymaga fałszywej tożsamości, konta albo nieistniejącej afiliacji. W tym fragmencie taki zabieg nie występuje.',
  'cherry-picking': 'Cherry picking wybiera wygodny fakt lub cytat i usuwa potrzebny kontekst. Ten fragment nie manipuluje przez taki selektywny wybór.',
  'falszywa-przyczyna': 'Fałszywa przyczyna łączy dwa zdarzenia bez dowodu związku przyczynowego. Tutaj nie zbudowano takiego nieuprawnionego ciągu przyczyn i skutków.',
  anegdota: 'Dowód anegdotyczny zastępuje dane pojedynczą historią lub relacją. W tym fragmencie nie użyto osobistego przypadku jako dowodu ogólnej tezy.',
  wzajemnosc: 'Wzajemność tworzy poczucie długu po otrzymaniu przysługi. Tutaj odbiorca nie dostał niczego, za co miałby się odwdzięczyć.',
  konsekwencja: 'Zaangażowanie i konsekwencja wiążą reakcję z wcześniejszą deklaracją lub tożsamością odbiorcy. Ten fragment nie stawia takiego testu konsekwencji.',
  'dowod-spoleczny': 'Społeczny dowód słuszności odwołuje się do zachowania lub opinii wielu osób. Tutaj popularność przekazu nie jest argumentem.',
  lubienie: 'Lubienie i sympatia wykorzystują bliskość, podobieństwo lub osobistą więź z nadawcą. W tym fragmencie taka relacja nie jest źródłem nacisku.',
  autorytet: 'Autorytet wykorzystuje tytuł, urząd lub prestiż jako substytut dowodu. Tutaj odbiorca nie jest przekonywany statusem eksperta lub instytucji.',
  niedostepnosc: 'Niedostępność tworzy presję ograniczonego czasu lub dostępu. W tym fragmencie nie ma groźby, że informacja zaraz zniknie albo stanie się nieosiągalna.',
}

function createQuizState(): QuizState {
  return {
    headline: { selected: [], submitted: null, solved: false },
    lead: { selected: [], submitted: null, solved: false },
    evidence: { selected: [], submitted: null, solved: false },
    amplifier: { selected: [], submitted: null, solved: false },
  }
}

function createSessionCode() {
  const cached = sessionStorage.getItem('dezinformator-session')
  if (cached) return cached
  const bytes = new Uint8Array(3)
  crypto.getRandomValues(bytes)
  const code = Array.from(bytes, (byte) => byte.toString(36).padStart(2, '0')).join('').toUpperCase()
  sessionStorage.setItem('dezinformator-session', code)
  return code
}

function readKnowledgeComplete() {
  return sessionStorage.getItem(knowledgeStorageKey) === 'true'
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

function getChoice<T extends Choice>(options: T[], id: string) {
  return options.find((option) => option.id === id)
}

function disinfoLabel(count: number) {
  return count >= 5 ? 'technik dezinformacji' : 'techniki dezinformacji'
}

function Tag({ id }: { id: ToolId }) {
  const tool = toolById[id]
  return <span className={`tag tag--${tool.kind}`}>{tool.name}</span>
}

function WrongAnswerExplanation({ id }: { id: ToolId }) {
  const tool = toolById[id]
  return (
    <div className="quiz-feedback__definition quiz-feedback__definition--wrong">
      <strong>{tool.name}</strong>
      <p>{tool.short} {absenceReasons[id]}</p>
      <small>Sygnał tej techniki: {tool.recognition}</small>
    </div>
  )
}

function MechanismQuizCard({
  choice,
  part,
  number,
  kind,
  state,
  onToggle,
  onCheck,
  onHighlight,
}: {
  choice: Choice
  part: QuizPart
  number: number
  kind: 'dezinformacja' | 'wpływ'
  state: QuizEntry
  onToggle: (id: ToolId) => void
  onCheck: () => void
  onHighlight: (part: ArticlePart | null) => void
}) {
  const options = tools.filter((tool) => tool.kind === kind)
  const correctIds = choice.techniques.filter((id) => toolById[id].kind === kind)
  const submitted = state.submitted
  const correctSelected = submitted?.filter((id) => correctIds.includes(id)) ?? []
  const wrongSelected = submitted?.filter((id) => !correctIds.includes(id)) ?? []
  const missedCorrect = submitted ? correctIds.filter((id) => !submitted.includes(id)) : []
  const success = correctSelected.length > 0
  const question = kind === 'wpływ'
    ? 'Który mechanizm wpływu społecznego wykorzystano w tym fragmencie?'
    : 'Które techniki manipulacji lub dezinformacji wykorzystano w tym fragmencie?'

  return (
    <article
      className={`mechanism-quiz${kind === 'wpływ' ? ' mechanism-quiz--influence' : ''}`}
      onMouseEnter={() => onHighlight(part)}
      onMouseLeave={() => onHighlight(null)}
      onFocus={() => onHighlight(part)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) onHighlight(null)
      }}
    >
      <div className="mechanism-quiz__number">{String(number).padStart(2, '0')}</div>
      <div>
        <span className="mechanism-quiz__eyebrow">{kind === 'wpływ' ? '6 MECHANIZMÓW WPŁYWU' : '6 TECHNIK DEZINFORMACJI'}</span>
        <h3>{quizPartLabels[part]}</h3>
        <blockquote>„{choice.text}”</blockquote>
        <fieldset>
          <legend>{question}</legend>
          <p className="mechanism-quiz__hint">Możesz zaznaczyć więcej niż jedną odpowiedź.</p>
          <div className="mechanism-options">
            {options.map((tool) => {
              const selected = state.selected.includes(tool.id)
              return (
                <label className={`mechanism-option${selected ? ' mechanism-option--selected' : ''}`} key={tool.id}>
                  <input type="checkbox" checked={selected} onChange={() => onToggle(tool.id)} />
                  <span className="mechanism-option__box" aria-hidden="true">{selected ? <Check size={13} /> : null}</span>
                  <span>{tool.name}</span>
                </label>
              )
            })}
          </div>
        </fieldset>
        <div className="mechanism-quiz__actions">
          <span>{state.selected.length ? `Zaznaczono: ${state.selected.length}` : 'Wybierz co najmniej jedną odpowiedź'}</span>
          <button className="button button--dark" type="button" disabled={!state.selected.length} onClick={onCheck}>Sprawdź</button>
        </div>

        {submitted && (
          <div className={`quiz-feedback${success ? ' quiz-feedback--success' : ' quiz-feedback--wrong'}`} aria-live="polite">
            <div className="quiz-feedback__heading">
              {success ? <CheckCircle2 size={20} /> : <CircleAlert size={20} />}
              <strong>{success ? 'Dobrze! Trafnie rozpoznajesz co najmniej jeden z użytych mechanizmów.' : 'Jeszcze nie — te odpowiedzi nie opisują głównego zabiegu w tym fragmencie.'}</strong>
            </div>
            {success && (
              <>
                <h4>{choice.feedbackTitle}</h4>
                <p>{choice.feedback}</p>
                {correctSelected.map((id) => (
                  <div className="quiz-feedback__definition" key={id}>
                    <strong>{toolById[id].name}</strong>
                    <p>{toolById[id].short}</p>
                    <small>Jak rozpoznać: {toolById[id].recognition}</small>
                  </div>
                ))}
                {missedCorrect.length > 0 && (
                  <div className="quiz-feedback__reveal">
                    <strong>W tym fragmencie wykorzystano również:</strong>
                    {missedCorrect.map((id) => (
                      <div className="quiz-feedback__definition" key={id}>
                        <strong>{toolById[id].name}</strong>
                        <p>{toolById[id].short}</p>
                        <small>Jak rozpoznać: {toolById[id].recognition}</small>
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}
            {!success && <p>Przeczytaj wyjaśnienie, zmień odpowiedź i sprawdź ponownie.</p>}
            {wrongSelected.length > 0 && (
              <div className="quiz-feedback__corrections">
                <strong>{success ? 'Te zaznaczenia warto skorygować:' : 'Dlaczego zaznaczone mechanizmy tu nie pasują:'}</strong>
                {wrongSelected.map((id) => <WrongAnswerExplanation id={id} key={id} />)}
              </div>
            )}
          </div>
        )}
      </div>
    </article>
  )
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
  visual: VisualChoice
  amplifier: Choice
  sessionCode: string
  compact?: boolean
  highlightedPart?: ArticlePart | null
  onBlockedCopy?: () => void
}) {
  const imageUrl = `${import.meta.env.BASE_URL}${visual.image}`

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
        <div className={`news-card__amplifier manipulation-target${highlightedPart === 'amplifier' ? ' manipulation-target--active' : ''}`}>
          {amplifier.text}
        </div>
        <figure className={`news-card__figure news-card__figure--${visual.id} manipulation-target${highlightedPart === 'visual' ? ' manipulation-target--active' : ''}`}>
          <img src={imageUrl} alt={visual.imageAlt} draggable="false" />
          <Watermark sessionCode={sessionCode} />
          <div className="image-safety">ILUSTRACJA AI • SYMULACJA</div>
        </figure>
        <div className="news-card__body">
          <p>{scenario.articleBody[0]}</p>
          <p><span className={`news-card__evidence-inline manipulation-target${highlightedPart === 'evidence' ? ' manipulation-target--active' : ''}`}>{evidence.text}</span> {scenario.articleBody[1]}</p>
        </div>
        <div className="news-card__author">
          <span className="author-avatar">R</span>
          <span><strong>Redakcja Punkt Kraju</strong><small>Adam Nowak</small></span>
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
        <span><strong>{Math.min(influenceCount, 1)}/1</strong> mechanizm wpływu społecznego</span>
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
  const [quizState, setQuizState] = useState<QuizState>(createQuizState)
  const [knowledgeComplete, setKnowledgeComplete] = useState(readKnowledgeComplete)

  const scenario = scenarios.find((item) => item.id === selection.scenarioId)
  const headline = scenario ? getChoice(scenario.headlines, selection.headlineId) : undefined
  const angle = scenario ? getChoice(scenario.angles, selection.angleId) : undefined
  const evidence = getChoice(evidenceChoices, selection.evidenceId)
  const visual = scenario ? getChoice(scenario.visuals, selection.visualId) : undefined
  const amplifier = getChoice(amplifierChoices, selection.amplifierId)
  const selectedChoices = [headline, angle, evidence, visual, amplifier].filter(Boolean) as Choice[]
  const activeIds = new Set(selectedChoices.flatMap((choice) => choice.techniques))
  const disinfoCount = [...activeIds].filter((id) => toolById[id].kind === 'dezinformacja').length
  const influenceCount = [...activeIds].filter((id) => toolById[id].kind === 'wpływ').length
  const complete = Boolean(headline && angle && evidence && visual && amplifier && disinfoCount >= 3 && influenceCount >= 1)
  const quizComplete = quizParts.every((part) => quizState[part].solved)

  useEffect(() => {
    sessionStorage.setItem(storageKey, JSON.stringify({ stage, selection }))
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [stage])

  useEffect(() => {
    sessionStorage.setItem(storageKey, JSON.stringify({ stage, selection }))
  }, [selection, stage])

  useEffect(() => {
    setQuizState(createQuizState())
  }, [selection.headlineId, selection.angleId, selection.evidenceId, selection.amplifierId])

  useEffect(() => {
    if (!copyNotice) return
    const timeout = window.setTimeout(() => setCopyNotice(false), 2600)
    return () => window.clearTimeout(timeout)
  }, [copyNotice])

  const selectScenario = (scenarioId: string) => {
    setSelection({ ...emptySelection, scenarioId })
    setQuizState(createQuizState())
    setStage('build')
  }

  const reset = () => {
    sessionStorage.removeItem(storageKey)
    sessionStorage.removeItem('dezinformator-session')
    setSelection(emptySelection)
    setDebriefStep('points')
    setHighlightedPart(null)
    setQuizState(createQuizState())
    setStage('intro')
  }

  const toggleQuizAnswer = (part: QuizPart, id: ToolId) => {
    setQuizState((current) => {
      const entry = current[part]
      const selected = entry.selected.includes(id)
        ? entry.selected.filter((selectedId) => selectedId !== id)
        : [...entry.selected, id]
      return { ...current, [part]: { ...entry, selected, submitted: null } }
    })
  }

  const checkQuizAnswer = (part: QuizPart, choice: Choice, kind: 'dezinformacja' | 'wpływ') => {
    setQuizState((current) => {
      const entry = current[part]
      const correctIds = choice.techniques.filter((id) => toolById[id].kind === kind)
      const hasCorrect = entry.selected.some((id) => correctIds.includes(id))
      return {
        ...current,
        [part]: {
          ...entry,
          submitted: [...entry.selected],
          solved: entry.solved || hasCorrect,
        },
      }
    })
  }

  const finishKnowledgeModule = () => {
    sessionStorage.setItem(knowledgeStorageKey, 'true')
    setKnowledgeComplete(true)
    setStage('intro')
  }

  const renderHeader = () => (
    <header className="app-header">
      <button className="brand" type="button" onClick={reset} aria-label="Wróć na początek">
        <span className="brand__mark"><FileSearch size={23} /></span>
        <span><strong>DEZINFORMATOR</strong><small>Laboratorium wiedzy o dezinformacji</small></span>
      </button>
      <div className="prototype-pill"><span /> PROTOTYP 01</div>
    </header>
  )

  if (stage === 'knowledge-disinfo') {
    return (
      <div className="app-shell">
        {renderHeader()}
        <KnowledgeTheory kind="dezinformacja" onBack={() => setStage('intro')} onContinue={() => setStage('knowledge-disinfo-quiz')} />
      </div>
    )
  }

  if (stage === 'knowledge-disinfo-quiz') {
    return (
      <div className="app-shell">
        {renderHeader()}
        <KnowledgeMatchingExercise kind="dezinformacja" onBack={() => setStage('knowledge-disinfo')} onContinue={() => setStage('knowledge-influence')} />
      </div>
    )
  }

  if (stage === 'knowledge-influence') {
    return (
      <div className="app-shell">
        {renderHeader()}
        <KnowledgeTheory kind="wpływ" onBack={() => setStage('knowledge-disinfo')} onContinue={() => setStage('knowledge-influence-quiz')} />
      </div>
    )
  }

  if (stage === 'knowledge-influence-quiz') {
    return (
      <div className="app-shell">
        {renderHeader()}
        <KnowledgeMatchingExercise kind="wpływ" onBack={() => setStage('knowledge-influence')} onContinue={finishKnowledgeModule} />
      </div>
    )
  }

  if (stage === 'intro') {
    return (
      <div className="app-shell">
        {renderHeader()}
        <main className="intro">
          <section className="intro__hero">
            <div className="intro__eyebrow"><Sparkles size={16} /> Interaktywna symulacja edukacyjna</div>
            <h1>Zobacz, jak powstaje <em>wiarygodnie brzmiąca</em> dezinformacja.</h1>
            <p>Wejdź do fikcyjnej redakcji, zbuduj krótki zmanipulowany news i rozłóż własne wybory na czynniki pierwsze.</p>
            <div className="intro__actions">
              <button className="button button--primary button--large" type="button" disabled={!knowledgeComplete} onClick={() => setStage('scenario')}>
                Rozpocznij symulację <ArrowRight size={19} />
              </button>
              <button className="button button--dark button--large" type="button" onClick={() => setStage('knowledge-disinfo')}>
                <BookOpenCheck size={19} /> Poznaj techniki dezinformacji / wpływu społecznego
              </button>
            </div>
            <div className={`intro__knowledge-status${knowledgeComplete ? ' intro__knowledge-status--complete' : ''}`} aria-live="polite">
              {knowledgeComplete ? <CheckCircle2 size={17} /> : <LockKeyhole size={17} />}
              <span>{knowledgeComplete ? 'Baza wiedzy ukończona — symulacja jest dostępna.' : 'Najpierw ukończ bazę wiedzy, aby odblokować symulację.'}</span>
            </div>
            <div className="intro__duration">część teoretyczna + symulacja • bez zapisywania danych osobowych</div>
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
                <div className="builder-section__heading"><span>04</span><div><h2>Wybierz sugestywne zdjęcie ilustrujące przekaz</h2><p>Wybierz kadr na podstawie opisu. Sam obraz zobaczysz dopiero w gotowym newsie.</p></div></div>
                <div className="choice-grid">
                  {scenario.visuals.map((choice) => (
                    <ChoiceCard key={choice.id} choice={choice} selected={selection.visualId === choice.id} onSelect={() => setSelection({ ...selection, visualId: choice.id })} />
                  ))}
                </div>
              </section>

              <section className="builder-section builder-section--influence">
                <div className="builder-section__heading builder-section__heading--influence"><span>05</span><div><small>ZASTOSUJ MECHANIZM WPŁYWU SPOŁECZNEGO</small><h2>Wzmocnij przekaz wpływem społecznym</h2><p>Wybierz zasadę, która zwiększy presję na odbiorcę i skłoni go do reakcji. Sama zasada nie jest dezinformacją — tutaj zostanie użyta zwodniczo.</p></div></div>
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
            <h1>Twój fake news jest gotowy</h1>
            <p>Tak mógłby wyglądać materiał opublikowany w mediach społecznościowych.</p>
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

  const quizItems: { choice: Choice; part: QuizPart; kind: 'dezinformacja' | 'wpływ' }[] = [
    { choice: headline, part: 'headline', kind: 'dezinformacja' },
    { choice: angle, part: 'lead', kind: 'dezinformacja' },
    { choice: evidence, part: 'evidence', kind: 'dezinformacja' },
    { choice: amplifier, part: 'amplifier', kind: 'wpływ' },
  ]
  const selectedInfluenceId = amplifier.techniques.find((id) => toolById[id].kind === 'wpływ')
  const selectedInfluence = selectedInfluenceId ? toolById[selectedInfluenceId] : undefined
  const debriefSteps: { id: DebriefStep; label: string }[] = [
    { id: 'points', label: 'Wykorzystane techniki manipulacji / dezinformacji' },
    { id: 'tools', label: 'Warto zapamiętać' },
    { id: 'source', label: 'Materiał źródłowy' },
  ]
  const debriefIndex = debriefSteps.findIndex((item) => item.id === debriefStep)
  const changeDebriefStep = (next: DebriefStep) => {
    if (next !== 'points' && !quizComplete) return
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
          <div>
            <span>DEKONSTRUKCJA • {debriefIndex + 1} Z 3</span>
            <h1>Dezinformacja tworzy przekaz. Wpływ społeczny nadaje mu siłę.</h1>
            <p>{debriefStep === 'points'
              ? `Twój news wykorzystał ${disinfoCount} ${disinfoLabel(disinfoCount)} oraz jeden mechanizm wpływu społecznego. Spróbuj je rozpoznać, zanim zobaczysz wyjaśnienia.`
              : `Twój news wykorzystał ${disinfoCount} ${disinfoLabel(disinfoCount)}. Zasada „${selectedInfluence?.name}” miała skłonić odbiorcę do reakcji.`}</p>
          </div>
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
                  disabled={item.id !== 'points' && !quizComplete}
                  aria-current={debriefStep === item.id ? 'step' : undefined}
                  title={item.id !== 'points' && !quizComplete ? 'Najpierw rozwiąż cztery zadania z dekonstrukcji.' : undefined}
                >
                  <span>{index + 1}</span>{item.label}
                </button>
              ))}
            </nav>

            {debriefStep === 'points' && (
              <div className="debrief-panel__content">
                <div className="feedback-heading"><span>4+1</span><div><h2>Wykorzystane techniki manipulacji / dezinformacji</h2><p>Rozwiąż cztery zadania. Wyjaśnienia zobaczysz dopiero po zaznaczeniu odpowiedzi i kliknięciu „Sprawdź”. Analiza obrazu znajduje się na końcu.</p></div></div>
                <div className="quiz-progress" aria-live="polite">
                  <div><strong>{quizParts.filter((part) => quizState[part].solved).length}/4</strong><span>rozpoznane fragmenty</span></div>
                  <p>{quizComplete ? 'Świetnie — możesz przejść do części „Warto zapamiętać”.' : 'Aby przejść dalej, rozpoznaj co najmniej jeden właściwy mechanizm w każdym zadaniu.'}</p>
                </div>
                {quizItems.map(({ choice, part, kind }, index) => (
                  <MechanismQuizCard
                    choice={choice}
                    part={part}
                    number={index + 1}
                    kind={kind}
                    state={quizState[part]}
                    onToggle={(id) => toggleQuizAnswer(part, id)}
                    onCheck={() => checkQuizAnswer(part, choice, kind)}
                    onHighlight={setHighlightedPart}
                    key={`${part}-${choice.id}`}
                  />
                ))}
                <article
                  className="visual-analysis"
                  tabIndex={0}
                  onMouseEnter={() => setHighlightedPart('visual')}
                  onMouseLeave={() => setHighlightedPart(null)}
                  onFocus={() => setHighlightedPart('visual')}
                  onBlur={() => setHighlightedPart(null)}
                >
                  <div className="mechanism-quiz__number">05</div>
                  <div>
                    <span className="mechanism-quiz__eyebrow">ANALIZA OBRAZU • BEZ PYTANIA</span>
                    <h3>{visual.feedbackTitle}</h3>
                    <blockquote>„{visual.text}”</blockquote>
                    <p>{visual.feedback}</p>
                    <div className="visual-analysis__tools">
                      {visual.techniques.map((id) => (
                        <div key={id}>
                          <Tag id={id} />
                          <p>{toolById[id].short} {toolById[id].recognition}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </article>
              </div>
            )}

            {debriefStep === 'tools' && (
              <div className="debrief-panel__content">
                <div className="section-heading"><span className="step-kicker">WARTO ZAPAMIĘTAĆ</span><h2>Jak rozpoznać użyte mechanizmy?</h2><p>Oddziel technikę zniekształcającą informację od zasady wpływu, która zwiększa szansę reakcji.</p></div>
                <div className="explanation-grid">
                  {[...activeIds].map((id) => {
                    const tool = toolById[id]
                    return (
                      <article className={`explanation-card${tool.kind === 'wpływ' ? ' explanation-card--influence' : ''}`} key={id}>
                        <div className={`explanation-card__icon explanation-card__icon--${tool.kind}`}>
                          {tool.kind === 'dezinformacja' ? <CircleAlert size={20} /> : <Sparkles size={20} />}
                        </div>
                        <div><span>{tool.kind === 'wpływ' ? 'WYKORZYSTANY MECHANIZM WPŁYWU SPOŁECZNEGO' : tool.kind}</span><h3>{tool.name}</h3><p>{tool.short}</p><strong>{tool.recognition}</strong></div>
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
                  <div><span>Ćwiczenie ukończone</span><h2>To była symulacja. Nie udostępniaj utworzonej treści.</h2></div>
                  <button className="button button--dark" type="button" onClick={reset}><RotateCcw size={18} /> Rozpocznij od nowa</button>
                </section>
              </div>
            )}

            <div className="debrief-navigation">
              <button className="button button--ghost" type="button" onClick={() => debriefIndex === 0 ? setStage('preview') : changeDebriefStep(debriefSteps[debriefIndex - 1].id)}>
                <ArrowLeft size={17} /> {debriefIndex === 0 ? 'Wróć do newsa' : 'Poprzednia strona'}
              </button>
              {debriefIndex < debriefSteps.length - 1 && (
                <button className="button button--primary" type="button" disabled={debriefStep === 'points' && !quizComplete} onClick={() => changeDebriefStep(debriefSteps[debriefIndex + 1].id)}>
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
