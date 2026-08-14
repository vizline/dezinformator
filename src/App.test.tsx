import '@testing-library/jest-dom/vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import App from './App'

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
    expect(screen.getByRole('heading', { name: /opraw ilustrację/i })).toBeInTheDocument()
    expect(screen.getByText(/rdzeń projektu • cialdini/i)).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /wzmocnij przekaz wpływem społecznym/i })).toBeInTheDocument()
  })

  it('odblokowuje podgląd po spełnieniu warunku 3 + 1 i pokazuje debriefing', () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: /rozpocznij symulację/i }))
    fireEvent.click(screen.getByRole('button', { name: /przemówienie o wsparciu sąsiada/i }))
    fireEvent.click(screen.getByText(/PILNE: Głowa państwa przyznaje/i))
    fireEvent.click(screen.getByText(/Głowa państwa powiedziała wprost/i))
    fireEvent.click(screen.getByText(/Według naszego informatora/i))
    fireEvent.click(screen.getByText(/Niepokojący obraz, który ma pokazywać/i))
    fireEvent.click(screen.getByText(/Udostępnij natychmiast/i))

    const previewButtons = screen.getAllByRole('button', { name: /zobacz news/i })
    expect(previewButtons[0]).toBeEnabled()
    fireEvent.click(previewButtons[0])
    expect(screen.getByRole('heading', { name: /twój news jest gotowy/i })).toBeInTheDocument()
    expect(screen.getByText(/Wystąpienie, które miało uspokoić opinię publiczną/i)).toBeInTheDocument()
    expect(document.querySelectorAll('.news-card__body > p')).toHaveLength(2)
    expect(screen.queryByRole('heading', { name: /administracja przygotowuje opinię publiczną/i })).not.toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: /prześwietl manipulację/i }))
    expect(screen.getByText(/dekonstrukcja • 1 z 3/i)).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /dezinformacja tworzy przekaz/i })).toBeInTheDocument()
    expect(screen.getByText(/wzmacniacz • cialdini/i)).toBeInTheDocument()

    const headlineFeedback = screen.getByRole('heading', { name: /alarmistyczna reinterpretacja/i }).closest('article')
    const fakeHeadline = screen.getByRole('heading', { name: /PILNE: Głowa państwa przyznaje/i })
    expect(headlineFeedback).not.toBeNull()
    fireEvent.mouseEnter(headlineFeedback!)
    expect(fakeHeadline).toHaveClass('manipulation-target--active')
    fireEvent.mouseLeave(headlineFeedback!)
    expect(fakeHeadline).not.toHaveClass('manipulation-target--active')

    fireEvent.click(screen.getByRole('button', { name: /dalej: zabierz ze sobą/i }))
    expect(screen.getByRole('heading', { name: /jak rozpoznać użyte mechanizmy/i })).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: /dalej: materiał źródłowy/i }))
    expect(screen.getByText(/co mówił materiał źródłowy/i)).toBeInTheDocument()
  })
})
