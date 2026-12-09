import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { describe, expect, it } from 'vitest'
import { App } from '../App'
import { sections } from '../data/portfolio'

describe('portfolio navigation', () => {
  it.each(sections)('renders $label directly', section => {
    render(<MemoryRouter initialEntries={[section.path]}><App /></MemoryRouter>)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(section.path === '/' ? 'Jean Louis Broodryk' : section.label)
    expect(screen.getByRole('link', { name: section.label })).toHaveAttribute('aria-current', 'page')
  })

  it('opens the menu, navigates, closes it and focuses content', async () => {
    const user = userEvent.setup()
    render(<MemoryRouter><App /></MemoryRouter>)
    const menu = screen.getByRole('button', { name: /menu/i })
    await user.click(menu)
    expect(menu).toHaveAttribute('aria-expanded', 'true')
    await user.click(screen.getByRole('link', { name: 'Projects' }))
    expect(menu).toHaveAttribute('aria-expanded', 'false')
    expect(screen.getByRole('main')).toHaveFocus()
    expect(document.title).toBe('Projects | Jean Louis Broodryk')
  })

  it('provides a recovery link for unknown routes', () => {
    render(<MemoryRouter initialEntries={['/missing']}><App /></MemoryRouter>)
    expect(screen.getByRole('heading', { name: 'Page not found' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Return home' })).toHaveAttribute('href', '/')
  })
})
