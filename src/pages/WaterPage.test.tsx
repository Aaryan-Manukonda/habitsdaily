import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { describe, expect, it } from 'vitest'
import { GOAL_ERROR, saveWaterDay, todayString } from '../lib/water'
import { mockWaterDay } from '../mocks/water'
import WaterPage from './WaterPage'

function renderPage() {
  return render(
    <MemoryRouter>
      <WaterPage />
    </MemoryRouter>,
  )
}

function seedToday(glasses = mockWaterDay.glasses, goal = mockWaterDay.goal) {
  saveWaterDay(window.localStorage, { date: todayString(), glasses, goal })
}

describe('WaterPage', () => {
  it('shows the saved count and goal', () => {
    seedToday()
    renderPage()
    expect(screen.getByText('3 of 8 glasses')).toBeInTheDocument()
  })

  it('adds a glass', async () => {
    seedToday()
    renderPage()
    await userEvent.click(screen.getByRole('button', { name: 'Add a glass' }))
    expect(screen.getByText('4 of 8 glasses')).toBeInTheDocument()
  })

  it('undoes a glass', async () => {
    seedToday()
    renderPage()
    await userEvent.click(screen.getByRole('button', { name: 'Undo' }))
    expect(screen.getByText('2 of 8 glasses')).toBeInTheDocument()
  })

  it('disables Undo at 0 so the count cannot go below 0', () => {
    renderPage()
    expect(screen.getByText('0 of 8 glasses')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Undo' })).toBeDisabled()
  })

  it('keeps the count after a refresh', async () => {
    seedToday()
    const { unmount } = renderPage()
    await userEvent.click(screen.getByRole('button', { name: 'Add a glass' }))
    unmount()
    renderPage()
    expect(screen.getByText('4 of 8 glasses')).toBeInTheDocument()
  })

  it('starts a new day at 0 but keeps the goal', () => {
    saveWaterDay(window.localStorage, {
      date: '2000-01-01',
      glasses: 6,
      goal: 5,
    })
    renderPage()
    expect(screen.getByText('0 of 5 glasses')).toBeInTheDocument()
  })

  it('saves a new goal', async () => {
    seedToday()
    renderPage()
    const input = screen.getByLabelText('Daily goal (glasses)')
    await userEvent.clear(input)
    await userEvent.type(input, '10')
    await userEvent.click(screen.getByRole('button', { name: 'Save goal' }))
    expect(screen.getByText('3 of 10 glasses')).toBeInTheDocument()
    expect(screen.getByRole('status')).toHaveTextContent('Goal saved.')
  })

  it.each(['0', '21', '2.5', ''])(
    'rejects the goal %j and shows an error',
    async (value) => {
      seedToday()
      renderPage()
      const input = screen.getByLabelText('Daily goal (glasses)')
      await userEvent.clear(input)
      if (value) await userEvent.type(input, value)
      await userEvent.click(screen.getByRole('button', { name: 'Save goal' }))
      expect(screen.getByRole('alert')).toHaveTextContent(GOAL_ERROR)
      expect(input).toHaveAttribute('aria-invalid', 'true')
      expect(screen.getByText('3 of 8 glasses')).toBeInTheDocument()
    },
  )

  it('allows going over the goal', async () => {
    seedToday(8)
    renderPage()
    await userEvent.click(screen.getByRole('button', { name: 'Add a glass' }))
    expect(screen.getByText('9 of 8 glasses')).toBeInTheDocument()
  })

  it('uses "glass" for a goal of 1', () => {
    seedToday(0, 1)
    renderPage()
    expect(screen.getByText('0 of 1 glass')).toBeInTheDocument()
  })

  it('announces count changes to screen readers', () => {
    seedToday()
    renderPage()
    expect(screen.getByText('3 of 8 glasses')).toHaveAttribute(
      'aria-live',
      'polite',
    )
  })

  it('gives no advice about how much to drink', () => {
    renderPage()
    expect(screen.queryByText(/you should/i)).not.toBeInTheDocument()
    expect(screen.queryByText(/recommended/i)).not.toBeInTheDocument()
  })
})
