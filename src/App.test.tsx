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
    expect(screen.getByRole('heading', { name: /uruchom wpływ społeczny/i })).toBeInTheDocument()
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

    const previewButtons = screen.getAllByRole('button', { name: /zobacz artykuł/i })
    expect(previewButtons[0]).toBeEnabled()
    fireEvent.click(previewButtons[0])
    expect(screen.getByRole('heading', { name: /twój artykuł jest gotowy/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /administracja przygotowuje opinię publiczną/i })).toBeInTheDocument()
    expect(screen.getByText(/Wystąpienie, które miało uspokoić opinię publiczną/i)).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: /prześwietl manipulację/i }))
    expect(screen.getByText(/dekonstrukcja zakończona/i)).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /twój artykuł wykorzystał/i })).toBeInTheDocument()
  })
})
