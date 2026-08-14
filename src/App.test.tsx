import '@testing-library/jest-dom/vitest'
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import App from './App'
import { amplifierChoices, evidenceChoices, scenarios, toolById } from './data'
import { matchingExamples } from './knowledge'

const unlockKnowledge = () => sessionStorage.setItem('dezinformator-knowledge-complete', 'true')

describe('Dezinformator', () => {
  beforeEach(() => {
    sessionStorage.clear()
    Object.defineProperty(window, 'scrollTo', { value: () => {}, writable: true })
  })
  afterEach(cleanup)

  it('prowadzi z ekranu otwarcia do wyboru sześciu scenariuszy', () => {
    unlockKnowledge()
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: /rozpocznij symulację/i }))
    expect(screen.getByRole('heading', { name: /wybierz materiał bazowy/i })).toBeInTheDocument()
    expect(screen.getAllByText(/wybierz scenariusz/i)).toHaveLength(6)
  })

  it('po wyborze scenariusza pokazuje pięć etapów budowania', () => {
    unlockKnowledge()
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: /rozpocznij symulację/i }))
    fireEvent.click(screen.getByRole('button', { name: /przemówienie o wsparciu sąsiada/i }))
    expect(screen.getByRole('heading', { name: /nadaj nagłówek/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /ustaw ramę narracyjną/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /dodaj „dowód”/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /wybierz sugestywne zdjęcie ilustrujące przekaz/i })).toBeInTheDocument()
    expect(screen.getByText(/sam obraz zobaczysz dopiero w gotowym newsie/i)).toBeInTheDocument()
    expect(screen.queryByRole('img')).not.toBeInTheDocument()
    expect(screen.getByText(/zastosuj mechanizm wpływu społecznego/i)).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /wzmocnij przekaz wpływem społecznym/i })).toBeInTheDocument()
  })

  it('przypisuje po trzy unikalne obrazy do sześciu scenariuszy', () => {
    const imagePaths = scenarios.flatMap((scenario) => scenario.visuals.map((visual) => visual.image))
    expect(imagePaths).toHaveLength(18)
    expect(new Set(imagePaths).size).toBe(18)
    scenarios.forEach((scenario, index) => {
      expect(scenario.visuals.map((visual) => visual.image)).toEqual([
        `images/${index + 1}a.png`,
        `images/${index + 1}b.png`,
        `images/${index + 1}c.png`,
      ])
    })
  })

  it('każdy fragment quizu ma co najmniej jedną odpowiedź w odpowiednim zestawie sześciu mechanizmów', () => {
    const disinformationChoices = [
      ...scenarios.flatMap((scenario) => [...scenario.headlines, ...scenario.angles]),
      ...evidenceChoices,
    ]
    disinformationChoices.forEach((choice) => {
      expect(choice.techniques.some((id) => toolById[id].kind === 'dezinformacja')).toBe(true)
    })
    amplifierChoices.forEach((choice) => {
      expect(choice.techniques.some((id) => toolById[id].kind === 'wpływ')).toBe(true)
    })
  })

  it('odblokowuje podgląd po spełnieniu warunku 3 + 1 i pokazuje debriefing', () => {
    unlockKnowledge()
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: /rozpocznij symulację/i }))
    fireEvent.click(screen.getByRole('button', { name: /przemówienie o wsparciu sąsiada/i }))
    fireEvent.click(screen.getByText(/PILNE: Głowa państwa przyznaje/i))
    fireEvent.click(screen.getByText(/Głowa państwa powiedziała wprost/i))
    fireEvent.click(screen.getByText(/Według naszego informatora/i))
    fireEvent.click(screen.getByText(/Wyrwany z przemówienia kadr prezydenta Polski/i))
    fireEvent.click(screen.getByText(/Udostępnij natychmiast/i))

    const previewButtons = screen.getAllByRole('button', { name: /zobacz news/i })
    expect(previewButtons[0]).toBeEnabled()
    fireEvent.click(previewButtons[0])
    expect(screen.getByRole('heading', { name: /twój fake news jest gotowy/i })).toBeInTheDocument()
    expect(screen.getByText(/Wystąpienie, które miało uspokoić opinię publiczną/i)).toBeInTheDocument()
    expect(screen.getByRole('img', { name: /wzburzonego prezydenta Polski podczas przemówienia/i })).toHaveAttribute('src', expect.stringContaining('images/1a.png'))
    const influenceBar = screen.getByText(/udostępnij natychmiast, zanim materiał zostanie usunięty/i).closest('.news-card__amplifier')
    const newsFigure = screen.getByRole('img').closest('figure')
    expect(influenceBar).not.toBeNull()
    expect(newsFigure).not.toBeNull()
    expect(influenceBar!.compareDocumentPosition(newsFigure!) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    expect(document.querySelectorAll('.news-card__body > p')).toHaveLength(2)
    expect(document.querySelector('.news-card figcaption')).not.toBeInTheDocument()
    expect(screen.getByText('Adam Nowak')).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: /administracja przygotowuje opinię publiczną/i })).not.toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: /prześwietl manipulację/i }))
    expect(screen.getByText(/dekonstrukcja • 1 z 3/i)).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /dezinformacja tworzy przekaz/i })).toBeInTheDocument()
    expect(screen.getAllByRole('checkbox')).toHaveLength(24)
    expect(screen.queryByText(/zasada „niedostępność” miała skłonić/i)).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: /dalej: warto zapamiętać/i })).toBeDisabled()

    const headlineFeedback = screen.getByRole('heading', { name: /^Nagłówek$/i }).closest('article')
    const fakeHeadline = screen.getByRole('heading', { name: /PILNE: Głowa państwa przyznaje/i })
    expect(headlineFeedback).not.toBeNull()
    fireEvent.mouseEnter(headlineFeedback!)
    expect(fakeHeadline).toHaveClass('manipulation-target--active')
    fireEvent.mouseLeave(headlineFeedback!)
    expect(fakeHeadline).not.toHaveClass('manipulation-target--active')

    const wrongHeadlineAnswer = within(headlineFeedback!).getByRole('checkbox', { name: /dowód anegdotyczny/i })
    fireEvent.click(wrongHeadlineAnswer)
    fireEvent.click(within(headlineFeedback!).getByRole('button', { name: /sprawdź/i }))
    expect(within(headlineFeedback!).getByText(/te odpowiedzi nie opisują głównego zabiegu/i)).toBeInTheDocument()
    expect(within(headlineFeedback!).getByText(/pojedynczą historią lub relacją/i)).toBeInTheDocument()

    fireEvent.click(wrongHeadlineAnswer)
    fireEvent.click(within(headlineFeedback!).getByRole('checkbox', { name: /clickbait/i }))
    fireEvent.click(within(headlineFeedback!).getByRole('button', { name: /sprawdź/i }))
    expect(within(headlineFeedback!).getByText(/dobrze! trafnie rozpoznajesz/i)).toBeInTheDocument()
    expect(within(headlineFeedback!).getByText(/w tym fragmencie wykorzystano również/i)).toBeInTheDocument()
    expect(within(headlineFeedback!).getAllByText(/język emocjonalny/i).length).toBeGreaterThan(1)

    const leadQuiz = screen.getByRole('heading', { name: /^Lead$/i }).closest('article')!
    fireEvent.click(within(leadQuiz).getByRole('checkbox', { name: /cherry picking/i }))
    fireEvent.click(within(leadQuiz).getByRole('button', { name: /sprawdź/i }))

    const evidenceQuiz = screen.getByRole('heading', { name: /pozorny „dowód”/i }).closest('article')!
    fireEvent.click(within(evidenceQuiz).getByRole('checkbox', { name: /podszywanie/i }))
    fireEvent.click(within(evidenceQuiz).getByRole('button', { name: /sprawdź/i }))

    const influenceQuiz = screen.getByRole('heading', { name: /mechanizm wpływu społecznego/i }).closest('article')!
    expect(within(influenceQuiz).getAllByRole('checkbox')).toHaveLength(6)
    fireEvent.click(within(influenceQuiz).getByRole('checkbox', { name: /niedostępność/i }))
    fireEvent.click(within(influenceQuiz).getByRole('button', { name: /sprawdź/i }))

    const visualAnalysis = screen.getByRole('heading', { name: /najgorsza klatka zastępuje całe wystąpienie/i }).closest('article')!
    expect(within(visualAnalysis).queryByRole('checkbox')).not.toBeInTheDocument()
    expect(screen.getByText(/świetnie — możesz przejść do części „warto zapamiętać”/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /dalej: warto zapamiętać/i })).toBeEnabled()

    fireEvent.click(screen.getByRole('button', { name: /dalej: warto zapamiętać/i }))
    expect(screen.getByRole('heading', { name: /jak rozpoznać użyte mechanizmy/i })).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: /dalej: materiał źródłowy/i }))
    expect(screen.getByText(/co mówił materiał źródłowy/i)).toBeInTheDocument()
    expect(screen.getByText(/ćwiczenie ukończone/i)).toBeInTheDocument()
  })

  it('wymaga ukończenia teorii i dwóch ćwiczeń przed odblokowaniem symulacji', () => {
    render(<App />)
    expect(screen.getByRole('button', { name: /rozpocznij symulację/i })).toBeDisabled()
    fireEvent.click(screen.getByRole('button', { name: /poznaj techniki dezinformacji/i }))

    expect(screen.getByRole('heading', { name: /poznaj sześć sposobów zniekształcania informacji/i })).toBeInTheDocument()
    expect(screen.getAllByText(/przykład w fake newsie/i)).toHaveLength(6)
    fireEvent.click(screen.getByRole('button', { name: /przejdź do ćwiczenia/i }))

    const assignByClick = (kind: 'dezinformacja' | 'wpływ', exampleIndex: number) => {
      const example = matchingExamples[kind][exampleIndex]
      const option = screen.getByRole('button', { name: new RegExp(`Przeciągnij lub wybierz: ${toolById[example.correctId].name}`, 'i') })
      const target = screen.getByRole('button', { name: new RegExp(`Przykład ${exampleIndex + 1}:`, 'i') })
      fireEvent.click(option)
      fireEvent.click(target)
    }

    const firstExample = matchingExamples.dezinformacja[0]
    const firstOption = screen.getByRole('button', { name: new RegExp(`Przeciągnij lub wybierz: ${toolById[firstExample.correctId].name}`, 'i') })
    const firstTarget = screen.getByRole('button', { name: /Przykład 1:/i })
    const transferred: Record<string, string> = {}
    const dataTransfer = {
      setData: (type: string, value: string) => { transferred[type] = value },
      getData: (type: string) => transferred[type] ?? '',
      effectAllowed: 'move',
      dropEffect: 'move',
    }
    fireEvent.dragStart(firstOption, { dataTransfer })
    fireEvent.dragOver(firstTarget, { dataTransfer })
    fireEvent.drop(firstTarget, { dataTransfer })
    for (let index = 1; index < 6; index += 1) assignByClick('dezinformacja', index)

    const firstId = matchingExamples.dezinformacja[0].correctId
    const secondId = matchingExamples.dezinformacja[1].correctId
    fireEvent.click(screen.getByRole('button', { name: new RegExp(`Przeciągnij lub wybierz: ${toolById[secondId].name}`, 'i') }))
    fireEvent.click(screen.getByRole('button', { name: /Przykład 1:/i }))
    fireEvent.click(screen.getByRole('button', { name: new RegExp(`Przeciągnij lub wybierz: ${toolById[firstId].name}`, 'i') }))
    fireEvent.click(screen.getByRole('button', { name: /Przykład 2:/i }))
    fireEvent.click(screen.getByRole('button', { name: /^sprawdź$/i }))
    expect(document.querySelectorAll('.matching-example--correct')).toHaveLength(4)
    expect(document.querySelectorAll('.matching-example--wrong')).toHaveLength(2)
    expect(screen.getByRole('button', { name: /^kontynuuj$/i })).toBeDisabled()

    fireEvent.click(screen.getByRole('button', { name: new RegExp(`Przeciągnij lub wybierz: ${toolById[firstId].name}`, 'i') }))
    fireEvent.click(screen.getByRole('button', { name: /Przykład 1:/i }))
    fireEvent.click(screen.getByRole('button', { name: new RegExp(`Przeciągnij lub wybierz: ${toolById[secondId].name}`, 'i') }))
    fireEvent.click(screen.getByRole('button', { name: /Przykład 2:/i }))
    fireEvent.click(screen.getByRole('button', { name: /^sprawdź$/i }))
    expect(document.querySelectorAll('.matching-example--correct')).toHaveLength(6)
    fireEvent.click(screen.getByRole('button', { name: /^kontynuuj$/i }))

    expect(screen.getByRole('heading', { name: /poznaj sześć mechanizmów, które skłaniają do reakcji/i })).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: /przejdź do ćwiczenia/i }))
    for (let index = 0; index < 6; index += 1) assignByClick('wpływ', index)
    fireEvent.click(screen.getByRole('button', { name: /^sprawdź$/i }))
    expect(document.querySelectorAll('.matching-example--correct')).toHaveLength(6)
    fireEvent.click(screen.getByRole('button', { name: /zakończ bazę wiedzy/i }))

    expect(screen.getByText(/baza wiedzy ukończona — symulacja jest dostępna/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /rozpocznij symulację/i })).toBeEnabled()
  })
})
