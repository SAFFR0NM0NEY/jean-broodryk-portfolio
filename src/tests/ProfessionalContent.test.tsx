import { render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { describe, expect, it } from 'vitest'
import { App } from '../App'

function renderPage(path: string) {
  render(<MemoryRouter initialEntries={[path]}><App /></MemoryRouter>)
  return within(screen.getByRole('main'))
}

describe('approved professional content', () => {
  it('presents IT and software development dates distinctly and links to planned content', () => {
    const main = renderPage('/')
    expect(main.getByText(/Paid, part-time IT experience began in January 2016; structured independent and commercial software development began in 2025/)).toBeInTheDocument()
    expect(main.getByText(/14 completed technology certifications/)).toBeInTheDocument()
    for (const path of ['/projects', '/experience', '/certifications', '/cv']) {
      expect(main.getAllByRole('link').some(link => link.getAttribute('href') === path)).toBe(true)
    }
    expect(screen.getByRole('link', { name: 'GitHub' })).toHaveAttribute('href', 'https://github.com/SAFFR0NM0NEY')
    expect(screen.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute('href', 'https://www.linkedin.com/in/jean-broodryk-034821208/')
  })

  it('explains the background and pending academic assessment', () => {
    const main = renderPage('/about')
    expect(main.getByText(/interest in programming began in 2011/)).toBeInTheDocument()
    expect(main.getByText(/NQF Level 7, is currently awaiting assessment feedback/)).toBeInTheDocument()
    expect(main.getByRole('heading', { name: 'Current professional activities' })).toBeInTheDocument()
  })

  it('separates concurrent work and formal employment while preserving role limitations', () => {
    const main = renderPage('/experience')
    const concurrent = main.getByRole('region', { name: 'Independent development & business' })
    expect(within(concurrent).getAllByRole('article')).toHaveLength(2)
    expect(within(main.getByRole('region', { name: 'Current employment' })).getAllByRole('article')).toHaveLength(1)
    const previous = within(main.getByRole('region', { name: 'Previous employment' })).getAllByRole('article')
    expect(previous.map(role => within(role).getByRole('heading').textContent)).toEqual(['Control Room Operator', 'Control Room Operator', 'Cashier — Part-Time', 'IT Support Specialist — Part-Time'])
    expect(within(previous[0]).getByText('Technical support in collaboration with the Head of IT.')).toBeInTheDocument()
    expect(within(previous[2]).getByText(/additional contribution rather than the formal employment position/)).toBeInTheDocument()
    expect(within(previous[3]).getByText('January 2016 – February 2022')).toBeInTheDocument()
  })

  it.each(['/projects', '/certifications', '/cv'])('keeps %s honest about unavailable content', path => {
    const main = renderPage(path)
    expect(main.getByRole('heading', { name: 'Content in preparation' })).toBeInTheDocument()
    expect(document.querySelector('a[download]')).toBeNull()
  })
})
