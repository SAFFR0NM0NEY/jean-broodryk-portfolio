import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { describe, expect, it } from 'vitest'
import { App } from '../App'
import { projects } from '../data/projects'
import { certifications } from '../data/certifications'
import { formatDate, recordedValidity, todayInSouthAfrica } from '../utils/dates'

const renderRoute = (path: string) => render(<MemoryRouter initialEntries={[path]}><App /></MemoryRouter>)

describe('professional registers', () => {
  it('records precisely the approved inventory and source links', () => {
    expect(projects).toHaveLength(18)
    expect(new Set(projects.map(item => item.slug)).size).toBe(18)
    expect(['Independent', 'Commercial', 'Institutional'].map(category => projects.filter(item => item.category === category).length)).toEqual([10, 7, 1])
    expect(projects.filter(item => item.sourceUrl).map(item => item.name)).toEqual(['ClassWeave', 'FolioScope', 'TransferPilot', 'CaseDesk'])
    expect(projects.filter(item => item.liveUrl).map(item => item.name)).toEqual(['Torvanta Global Website'])
    expect(certifications).toHaveLength(14)
    expect(new Set(certifications.map(item => item.name)).size).toBe(14)
    expect(new Set(certifications.map(item => item.id)).size).toBe(14)
    for (const credential of certifications) {
      expect(formatDate(credential.awarded)).not.toContain('Invalid')
      if (credential.expires) expect(credential.expires > credential.awarded).toBe(true)
    }
  })

  it('filters categories and restores the full list', async () => {
    const user = userEvent.setup()
    renderRoute('/projects')
    for (const [category, count] of [['Independent', 10], ['Commercial', 7], ['Institutional', 1], ['All', 18]] as const) {
      await user.click(screen.getByRole('button', { name: category }))
      expect(screen.getAllByRole('article')).toHaveLength(count)
      expect(screen.getByRole('button', { name: category })).toHaveAttribute('aria-pressed', 'true')
    }
  })

  it.each(projects)('renders the $name detail route', project => {
    renderRoute(`/projects/${project.slug}`)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(project.name)
    expect(document.title).toBe(`${project.name} | Jean Louis Broodryk`)
    const main = within(screen.getByRole('main'))
    expect(main.queryByRole('link', { name: 'Public source repository' })?.getAttribute('href') ?? undefined).toBe(project.sourceUrl)
    expect(main.queryByRole('link', { name: 'Public website' })?.getAttribute('href') ?? undefined).toBe(project.liveUrl)
    expect(main.queryByRole('img')).toBeNull()
    expect(document.querySelector('a[download]')).toBeNull()
  })

  it('recovers from an unknown project', () => {
    renderRoute('/projects/unknown')
    expect(screen.getByRole('heading', { name: 'Page not found' })).toBeInTheDocument()
  })

  it('falls back to all projects for an unknown category', () => {
    renderRoute('/projects?category=unknown')
    expect(screen.getAllByRole('article')).toHaveLength(18)
  })

  it('loads a category URL directly', () => {
    renderRoute('/projects?category=Commercial')
    expect(screen.getAllByRole('article')).toHaveLength(7)
  })

  it('shows recorded validity without invented provider verification', () => {
    renderRoute('/certifications')
    expect(screen.getAllByRole('article')).toHaveLength(14)
    expect(screen.getByText(/Provider status has not been independently verified/)).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: 'Official verification' })).toBeNull()
    expect(screen.getByRole('heading', { name: 'Microsoft Certified: Azure Developer Associate' })).toBeInTheDocument()
  })

  it('preserves education limitations and absent contact/download assets', () => {
    renderRoute('/education')
    expect(screen.getByText(/enrolment, credits and qualification award are not recorded/)).toBeInTheDocument()
    expect(screen.getByText(/programme title and formal completion status remain unconfirmed/)).toBeInTheDocument()
  })
})

describe('calendar date validity', () => {
  it('includes expiry day, handles the following day and no-expiry records', () => {
    expect(recordedValidity('2027-06-21', '2027-06-20')).toBe('Within recorded validity')
    expect(recordedValidity('2027-06-21', '2027-06-21')).toBe('Within recorded validity')
    expect(recordedValidity('2027-06-21', '2027-06-22')).toBe('Expired by recorded date')
    expect(recordedValidity(null, '2040-01-01')).toBe('No recorded expiry')
    expect(formatDate('2026-12-09')).toBe('9 December 2026')
    expect(todayInSouthAfrica(new Date('2026-12-08T22:01:00Z'))).toBe('2026-12-09')
  })
})
