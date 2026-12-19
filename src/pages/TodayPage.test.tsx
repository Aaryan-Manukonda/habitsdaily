import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { describe, expect, it } from 'vitest'
import { loadUser, saveUser } from '../lib/auth'
import { saveMedicines } from '../lib/medicines'
import { ALL_DONE_MESSAGE } from '../lib/summary'
import { saveWaterDay, todayString } from '../lib/water'
import { mockMedicines } from '../mocks/medicines'
import TodayPage from './TodayPage'

function renderPage() {
  return render(
    <MemoryRouter>
      <TodayPage />
    </MemoryRouter>,
  )
}

function seed({
  glasses = 5,
  goal = 8,
  medicines = mockMedicines,
  takenIds = ['m1', 'm2'],
  date = todayString(),
} = {}) {
  saveWaterDay(window.localStorage, { date, glasses, goal })
  saveMedicines(window.localStorage, {
    medicines,
    takenDate: date,
    takenIds,
  })
}

describe('TodayPage', () => {
  it('shows water progress', () => {
    seed()
    renderPage()
    expect(screen.getByText('5 of 8 glasses')).toBeInTheDocument()
  })

  it('shows medicines progress', () => {
    seed()
    renderPage()
    expect(screen.getByText('2 of 3 medicines taken')).toBeInTheDocument()
  })

  it('shows the all done message when everything is done', () => {
    seed({ glasses: 8, takenIds: ['m1', 'm2', 'm3'] })
    renderPage()
    expect(screen.getByText(ALL_DONE_MESSAGE)).toBeInTheDocument()
  })

  it('hides the all done message when water is not done', () => {
    seed({ glasses: 7, takenIds: ['m1', 'm2', 'm3'] })
    renderPage()
    expect(screen.queryByText(ALL_DONE_MESSAGE)).not.toBeInTheDocument()
  })

  it('hides the all done message when a medicine is not ticked', () => {
    seed({ glasses: 8 })
    renderPage()
    expect(screen.queryByText(ALL_DONE_MESSAGE)).not.toBeInTheDocument()
  })

  it('with no medicines, only the water goal decides all done', () => {
    seed({ glasses: 8, medicines: [], takenIds: [] })
    renderPage()
    expect(screen.getByText('No medicines added')).toBeInTheDocument()
    expect(screen.getByText(ALL_DONE_MESSAGE)).toBeInTheDocument()
  })

  it('updates straight away when I add a glass or tick a medicine', async () => {
    seed({ glasses: 7 })
    renderPage()
    await userEvent.click(screen.getByRole('button', { name: 'Add a glass' }))
    expect(screen.getByText('8 of 8 glasses')).toBeInTheDocument()
    expect(screen.queryByText(ALL_DONE_MESSAGE)).not.toBeInTheDocument()

    await userEvent.click(
      screen.getByRole('checkbox', { name: 'Vitamin B12, evening' }),
    )
    expect(screen.getByText('3 of 3 medicines taken')).toBeInTheDocument()
    expect(screen.getByText(ALL_DONE_MESSAGE)).toBeInTheDocument()
  })

  it('starts a new day at zero but keeps the goal and list', () => {
    seed({ glasses: 8, takenIds: ['m1', 'm2', 'm3'], date: '2000-01-01' })
    renderPage()
    expect(screen.getByText('0 of 8 glasses')).toBeInTheDocument()
    expect(screen.getByText('0 of 3 medicines taken')).toBeInTheDocument()
    expect(screen.queryByText(ALL_DONE_MESSAGE)).not.toBeInTheDocument()
  })

  it('announces changes to screen readers', () => {
    seed()
    renderPage()
    expect(
      screen.getByText('5 of 8 glasses').closest('[aria-live="polite"]'),
    ).not.toBeNull()
  })

  it('says hello to a signed-in user and signs out', async () => {
    seed()
    saveUser(window.sessionStorage, { firstName: 'Mark' })
    renderPage()
    expect(screen.getByText(/Hi, Mark/)).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Sign out' }))
    expect(screen.queryByText(/Hi, Mark/)).not.toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Sign in' })).toHaveAttribute(
      'href',
      '/signin',
    )
    expect(loadUser(window.sessionStorage)).toBeNull()
  })

  it('gives no health advice', () => {
    seed()
    renderPage()
    expect(
      screen.queryByText(/you should|recommended/i),
    ).not.toBeInTheDocument()
  })
})
