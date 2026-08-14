import '@testing-library/jest-dom/vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import App from './App'
import { scenarios } from './data'

describe('Dezinformator', () => {
  beforeEach(() => {
    sessionStorage.clear()
    Object.defineProperty(window, 'scrollTo', { value: () => {}, writable: true })
  })
  afterEach(cleanup)

  it('prowadzi z ekranu otwarcia do wyboru sześciu scenariuszy', () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: /rozpocznij symulację/i }))
    expect(screen.getByRole('heading', { name: /wybierz materiał bazowy/i })).toBeInTheDocument()
    expect(screen.getAllByText(/wybierz scenariusz/i)).toHaveLength(6)
  })

  it('po wyborze scenariusza pokazuje pięć etapów budowania', () => {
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

  it('odblokowuje podgląd po spełnieniu warunku 3 + 1 i pokazuje debriefing', () => {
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
    expect(screen.getAllByText(/wykorzystany mechanizm wpływu społecznego/i).length).toBeGreaterThan(0)

    const headlineFeedback = screen.getByRole('heading', { name: /alarmistyczna reinterpretacja/i }).closest('article')
    const fakeHeadline = screen.getByRole('heading', { name: /PILNE: Głowa państwa przyznaje/i })
    expect(headlineFeedback).not.toBeNull()
    fireEvent.mouseEnter(headlineFeedback!)
    expect(fakeHeadline).toHaveClass('manipulation-target--active')
    fireEvent.mouseLeave(headlineFeedback!)
    expect(fakeHeadline).not.toHaveClass('manipulation-target--active')

    fireEvent.click(screen.getByRole('button', { name: /dalej: warto zapamiętać/i }))
    expect(screen.getByRole('heading', { name: /jak rozpoznać użyte mechanizmy/i })).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: /dalej: materiał źródłowy/i }))
    expect(screen.getByText(/co mówił materiał źródłowy/i)).toBeInTheDocument()
    expect(screen.getByText(/ćwiczenie ukończone/i)).toBeInTheDocument()
  })
})
