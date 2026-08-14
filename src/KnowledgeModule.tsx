import { useState, type DragEvent } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  BookOpenCheck,
  Check,
  CheckCircle2,
  CircleAlert,
  GripVertical,
  MousePointer2,
} from 'lucide-react'
import { toolById, type ToolId, type ToolKind } from './data'
import { knowledgeEntries, matchingExamples } from './knowledge'

const kindCopy = {
  dezinformacja: {
    kicker: 'CZĘŚĆ 1 • TECHNIKI DEZINFORMACJI',
    title: 'Poznaj sześć sposobów zniekształcania informacji.',
    intro: 'Techniki dezinformacji zmieniają sposób, w jaki odbiorca interpretuje fakty, źródła i dowody. Przeczytaj definicje oraz przykłady — za chwilę wykorzystasz je w ćwiczeniu.',
    quizTitle: 'Dopasuj techniki dezinformacji do przykładów.',
    quizIntro: 'Przeciągnij nazwy technik z prawej kolumny do odpowiadających im fragmentów fake newsów po lewej.',
  },
  wpływ: {
    kicker: 'CZĘŚĆ 3 • MECHANIZMY WPŁYWU SPOŁECZNEGO',
    title: 'Poznaj sześć mechanizmów, które skłaniają do reakcji.',
    intro: 'Mechanizmy wpływu społecznego same w sobie nie są dezinformacją. W fake newsach bywają jednak używane zwodniczo, aby przyspieszyć reakcję, ograniczyć namysł lub zwiększyć gotowość do udostępnienia treści.',
    quizTitle: 'Dopasuj mechanizmy wpływu do przykładów.',
    quizIntro: 'Przeciągnij nazwy mechanizmów z prawej kolumny do fragmentów pokazujących, jak mogą wzmacniać fake newsy.',
  },
} satisfies Record<ToolKind, Record<string, string>>

function KnowledgeProgress({ current }: { current: number }) {
  const labels = ['Teoria dezinformacji', 'Ćwiczenie', 'Teoria wpływu', 'Ćwiczenie']
  return (
    <ol className="knowledge-progress" aria-label={`Etap ${current} z 4`}>
      {labels.map((label, index) => (
        <li className={index + 1 === current ? 'knowledge-progress__step knowledge-progress__step--active' : index + 1 < current ? 'knowledge-progress__step knowledge-progress__step--done' : 'knowledge-progress__step'} key={`${index}-${label}`}>
          <span>{index + 1 < current ? <Check size={13} /> : index + 1}</span>
          <small>{label}</small>
        </li>
      ))}
    </ol>
  )
}

export function KnowledgeTheory({
  kind,
  onBack,
  onContinue,
}: {
  kind: ToolKind
  onBack: () => void
  onContinue: () => void
}) {
  const current = kind === 'dezinformacja' ? 1 : 3
  const copy = kindCopy[kind]

  return (
    <main className="knowledge-page">
      <KnowledgeProgress current={current} />
      <header className="knowledge-hero">
        <div className="knowledge-hero__icon"><BookOpenCheck size={27} /></div>
        <div>
          <span>{copy.kicker}</span>
          <h1>{copy.title}</h1>
          <p>{copy.intro}</p>
        </div>
      </header>

      <section className="knowledge-grid" aria-label={kind === 'dezinformacja' ? 'Definicje technik dezinformacji' : 'Definicje mechanizmów wpływu społecznego'}>
        {knowledgeEntries[kind].map((entry, index) => {
          const tool = toolById[entry.id]
          return (
            <article className={`knowledge-card knowledge-card--${kind}`} key={entry.id}>
              <div className="knowledge-card__number">{String(index + 1).padStart(2, '0')}</div>
              <div>
                <h2>{tool.name}</h2>
                <p>{entry.definition}</p>
                <div className="knowledge-card__example">
                  <span>PRZYKŁAD W FAKE NEWSIE</span>
                  <blockquote>{entry.example}</blockquote>
                </div>
                <small>Jak rozpoznać: {tool.recognition}</small>
              </div>
            </article>
          )
        })}
      </section>

      <div className="knowledge-actions">
        <button className="button button--ghost" type="button" onClick={onBack}><ArrowLeft size={17} /> Wróć</button>
        <button className="button button--primary button--large" type="button" onClick={onContinue}>Przejdź do ćwiczenia <ArrowRight size={18} /></button>
      </div>
    </main>
  )
}

export function KnowledgeMatchingExercise({
  kind,
  onBack,
  onContinue,
}: {
  kind: ToolKind
  onBack: () => void
  onContinue: () => void
}) {
  const current = kind === 'dezinformacja' ? 2 : 4
  const copy = kindCopy[kind]
  const examples = matchingExamples[kind]
  const optionIds = knowledgeEntries[kind].map((entry) => entry.id)
  const [matches, setMatches] = useState<Partial<Record<ToolId, ToolId>>>({})
  const [selectedToolId, setSelectedToolId] = useState<ToolId | null>(null)
  const [draggedToolId, setDraggedToolId] = useState<ToolId | null>(null)
  const [checked, setChecked] = useState(false)

  const assignedCount = examples.filter((example) => matches[example.correctId]).length
  const correctCount = checked ? examples.filter((example) => matches[example.correctId] === example.correctId).length : 0
  const allAssigned = assignedCount === examples.length
  const allCorrect = checked && correctCount === examples.length

  const assignTool = (targetId: ToolId, toolId: ToolId | null) => {
    if (!toolId || !optionIds.includes(toolId)) return
    setMatches((currentMatches) => {
      const next = { ...currentMatches }
      Object.keys(next).forEach((key) => {
        const typedKey = key as ToolId
        if (next[typedKey] === toolId) delete next[typedKey]
      })
      next[targetId] = toolId
      return next
    })
    setChecked(false)
    setSelectedToolId(null)
    setDraggedToolId(null)
  }

  const handleDrop = (event: DragEvent<HTMLButtonElement>, targetId: ToolId) => {
    event.preventDefault()
    const transferredId = event.dataTransfer.getData('text/plain') as ToolId
    assignTool(targetId, transferredId || draggedToolId)
  }

  return (
    <main className="knowledge-page knowledge-page--exercise">
      <KnowledgeProgress current={current} />
      <header className="knowledge-hero knowledge-hero--exercise">
        <div className="knowledge-hero__icon"><MousePointer2 size={27} /></div>
        <div>
          <span>{kind === 'dezinformacja' ? 'CZĘŚĆ 2 • SPRAWDŹ WIEDZĘ' : 'CZĘŚĆ 4 • SPRAWDŹ WIEDZĘ'}</span>
          <h1>{copy.quizTitle}</h1>
          <p>{copy.quizIntro} Możesz też kliknąć nazwę, a następnie wybraną ramkę.</p>
        </div>
      </header>

      <div className="matching-layout">
        <section className="matching-examples" aria-label="Przykłady do dopasowania">
          <div className="matching-column-heading"><span>LEWA KOLUMNA</span><h2>Fragmenty fake newsów</h2></div>
          {examples.map((example, index) => {
            const assignedId = matches[example.correctId]
            const isCorrect = checked && assignedId === example.correctId
            const isWrong = checked && assignedId !== example.correctId
            return (
              <button
                className={`matching-example${isCorrect ? ' matching-example--correct' : ''}${isWrong ? ' matching-example--wrong' : ''}${selectedToolId ? ' matching-example--ready' : ''}`}
                type="button"
                onDragOver={(event) => { event.preventDefault(); event.dataTransfer.dropEffect = 'move' }}
                onDrop={(event) => handleDrop(event, example.correctId)}
                onClick={() => assignTool(example.correctId, selectedToolId)}
                aria-label={`Przykład ${index + 1}: ${example.text}. ${assignedId ? `Dopasowano: ${toolById[assignedId].name}` : 'Brak dopasowania'}`}
                key={example.id}
              >
                <span className="matching-example__number">{String(index + 1).padStart(2, '0')}</span>
                <span className="matching-example__content">
                  <span className="matching-example__text">{example.text}</span>
                  <span className="matching-example__drop">
                    {assignedId ? <><GripVertical size={14} /> {toolById[assignedId].name}</> : 'Upuść mechanizm tutaj'}
                  </span>
                </span>
                {checked && <span className="matching-example__status" aria-hidden="true">{isCorrect ? <CheckCircle2 size={21} /> : <CircleAlert size={21} />}</span>}
              </button>
            )
          })}
        </section>

        <aside className="matching-options" aria-label="Nazwy mechanizmów do przeciągnięcia">
          <div className="matching-column-heading"><span>PRAWA KOLUMNA</span><h2>Nazwy mechanizmów</h2></div>
          <p>Przeciągnij lub wybierz kliknięciem:</p>
          <div className="matching-option-list">
            {optionIds.map((id) => {
              const assignedIndex = examples.findIndex((example) => matches[example.correctId] === id)
              const selected = selectedToolId === id
              return (
                <button
                  className={`matching-option${selected ? ' matching-option--selected' : ''}${assignedIndex >= 0 ? ' matching-option--assigned' : ''}`}
                  type="button"
                  draggable
                  onDragStart={(event) => {
                    event.dataTransfer.setData('text/plain', id)
                    event.dataTransfer.effectAllowed = 'move'
                    setDraggedToolId(id)
                  }}
                  onDragEnd={() => setDraggedToolId(null)}
                  onClick={() => setSelectedToolId(selected ? null : id)}
                  aria-pressed={selected}
                  aria-label={`Przeciągnij lub wybierz: ${toolById[id].name}${assignedIndex >= 0 ? `. Dopasowano do przykładu ${assignedIndex + 1}` : ''}`}
                  key={id}
                >
                  <GripVertical size={17} />
                  <span><strong>{toolById[id].name}</strong>{assignedIndex >= 0 && <small>Dopasowano do przykładu {assignedIndex + 1}</small>}</span>
                </button>
              )
            })}
          </div>
        </aside>
      </div>

      <section className={`matching-result${checked ? allCorrect ? ' matching-result--success' : ' matching-result--wrong' : ''}`} aria-live="polite">
        <div>
          <strong>{checked ? allCorrect ? 'Wszystkie pary są poprawne!' : `${correctCount}/6 poprawnych par. Popraw czerwone dopasowania i sprawdź ponownie.` : `${assignedCount}/6 dopasowanych przykładów`}</strong>
          <p>{checked && allCorrect ? 'Świetnie — rozpoznajesz mechanizmy w praktycznych fragmentach.' : 'Przycisk „Sprawdź” uaktywni się po przypisaniu wszystkich nazw.'}</p>
        </div>
        <button className="button button--dark" type="button" disabled={!allAssigned} onClick={() => setChecked(true)}>Sprawdź</button>
      </section>

      <div className="knowledge-actions">
        <button className="button button--ghost" type="button" onClick={onBack}><ArrowLeft size={17} /> Wróć do teorii</button>
        <button className="button button--primary button--large" type="button" disabled={!allCorrect} onClick={onContinue}>
          {kind === 'dezinformacja' ? 'Kontynuuj' : 'Zakończ bazę wiedzy'} <ArrowRight size={18} />
        </button>
      </div>
    </main>
  )
}
