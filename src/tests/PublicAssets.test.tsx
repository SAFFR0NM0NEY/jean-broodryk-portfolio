import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { describe, expect, it } from 'vitest'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { App } from '../App'
import { profilePhotograph } from '../data/portfolio'

describe('approved V1.1 public assets', () => {
  it.each([['/cv', 'Download approved CV (PDF)'], ['/', 'Download CV (PDF)']])('offers the approved PDF on %s', (path, label) => {
    render(<MemoryRouter initialEntries={[path]}><App /></MemoryRouter>)
    const download = screen.getByRole('link', { name: label })
    expect(download).toHaveAttribute('href', '/Jean_Louis_Broodryk_Public_CV.pdf')
    expect(download).toHaveAttribute('download', 'Jean_Louis_Broodryk_Public_CV.pdf')
    expect(screen.queryByText(/downloadable corporate CV is not yet available/)).toBeNull()
    expect(screen.getByRole('heading', { name: path === '/cv' ? 'Professional profile' : 'Jean Louis Broodryk' })).toBeInTheDocument()
    expect(screen.queryByRole('img')).toBeNull()
    expect(profilePhotograph).toBeUndefined()
  })

  it('preserves the exact owner-approved PDF', () => {
    const pdf = readFileSync('public/Jean_Louis_Broodryk_Public_CV.pdf')
    expect(createHash('sha256').update(pdf).digest('hex')).toBe('6887590dfbff3230d4e3ff8ce297712caa235823e4268eadf6fbd27ae41c991a')
  })

  it('offers only the approved contact email alongside existing profiles', () => {
    render(<MemoryRouter initialEntries={['/contact']}><App /></MemoryRouter>)
    expect(screen.getByRole('link', { name: 'broodrykjl@gmail.com' })).toHaveAttribute('href', 'mailto:broodrykjl@gmail.com')
    expect(screen.getByRole('link', { name: 'Torvanta Global' })).toHaveAttribute('href', 'https://torvantaglobal.com')
    expect(document.querySelector('a[href^="tel:"], form')).toBeNull()
  })
})
