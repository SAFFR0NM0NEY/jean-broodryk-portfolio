import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { describe, expect, it } from 'vitest'
import { App } from '../App'
import { ProfileImage } from '../components/ProfileImage'
import { readFileSync } from 'node:fs'

describe('publication preparation', () => {
  it('updates descriptions and social metadata when navigating between detail and unknown routes', () => {
    const view = render(<MemoryRouter initialEntries={['/projects/classweave']}><App /></MemoryRouter>)
    expect(document.head.querySelector('meta[property="og:title"]')).toHaveAttribute('content', 'ClassWeave | Jean Louis Broodryk')
    expect(document.head.querySelector('meta[name="description"]')).toHaveAttribute('content', 'Desktop timetable planning application.')
    view.unmount()
    render(<MemoryRouter initialEntries={['/projects/unknown']}><App /></MemoryRouter>)
    expect(document.head.querySelector('meta[name="robots"]')).toHaveAttribute('content', 'noindex, follow')
    expect(document.head.querySelector('meta[property="og:description"]')).toHaveAttribute('content', 'This address does not match a portfolio page.')
  })

  it('omits a missing photograph and renders supplied accessible image data', () => {
    const view = render(<ProfileImage />)
    expect(screen.queryByRole('img')).toBeNull()
    view.rerender(<ProfileImage photograph={{ src: '/approved-photo.jpg', alt: 'Professional portrait of Jean Louis Broodryk' }} />)
    expect(screen.getByRole('img')).toHaveAttribute('alt', 'Professional portrait of Jean Louis Broodryk')
    expect(screen.getByRole('img')).toHaveAttribute('src', '/approved-photo.jpg')
  })

  it('configures static Hosting only with no project binding', () => {
    const config = JSON.parse(readFileSync('firebase.json', 'utf8'))
    expect(Object.keys(config)).toEqual(['hosting'])
    expect(config.hosting.public).toBe('dist')
    expect(config.hosting.rewrites).toEqual([{ source: '**', destination: '/index.html' }])
    expect(config.hosting.site).toBeUndefined()
    expect(config.hosting.target).toBeUndefined()
  })
})
