import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router'
import { describe, expect, it } from 'vitest'
import Layout from '../components/Layout'
import AboutPage from './AboutPage'
import LandingPage from './LandingPage'
import LearnPage from './LearnPage'

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/app" element={<h1>Tracker page</h1>} />
          <Route path="/learn" element={<LearnPage />} />
          <Route path="/about" element={<AboutPage />} />
        </Route>
      </Routes>
    </MemoryRouter>,
  )
}

describe('menu bar', () => {
  it('has links to every main page', () => {
    renderAt('/')
    const nav = screen.getByRole('navigation', { name: 'Main' })
    expect(within(nav).getByRole('link', { name: 'Tracker' })).toHaveAttribute(
      'href',
      '/app',
    )
    expect(within(nav).getByRole('link', { name: 'Learn' })).toHaveAttribute(
      'href',
      '/learn',
    )
    expect(within(nav).getByRole('link', { name: 'About' })).toHaveAttribute(
      'href',
      '/about',
    )
  })

  it('marks the current page', () => {
    renderAt('/learn')
    const nav = screen.getByRole('navigation', { name: 'Main' })
    expect(within(nav).getByRole('link', { name: 'Learn' })).toHaveAttribute(
      'aria-current',
      'page',
    )
  })

  it('Get started goes straight to the tracker', async () => {
    renderAt('/')
    await userEvent.click(screen.getByRole('link', { name: 'Get started' }))
    expect(
      screen.getByRole('heading', { name: 'Tracker page' }),
    ).toBeInTheDocument()
  })
})

describe('AboutPage', () => {
  it('explains the app, the learning project, fake data and the disclaimer', () => {
    renderAt('/about')
    expect(
      screen.getByRole('heading', { name: 'About HabitsDaily' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: 'A learning project' }),
    ).toBeInTheDocument()
    expect(screen.getByText('All data is fake.')).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: 'Not medical advice' }),
    ).toBeInTheDocument()
  })
})

describe('LearnPage', () => {
  it('explains why people forget and how the app helps', () => {
    renderAt('/learn')
    expect(
      screen.getByRole('heading', {
        name: /why people forget to drink water/i,
      }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', {
        name: /why people forget their medicines/i,
      }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: 'How HabitsDaily helps' }),
    ).toBeInTheDocument()
  })

  it('sends health questions to a doctor or pharmacist', () => {
    renderAt('/learn')
    expect(screen.getByText(/ask a doctor or pharmacist/i)).toBeInTheDocument()
    expect(screen.queryByText(/you should drink/i)).not.toBeInTheDocument()
  })
})
