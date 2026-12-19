import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { describe, expect, it } from 'vitest'
import { NAME_ERROR, saveMedicines, TIME_ERROR } from '../lib/medicines'
import { todayString } from '../lib/water'
import { mockMedicines } from '../mocks/medicines'
import MedicinesPage from './MedicinesPage'

function renderPage() {
  return render(
    <MemoryRouter>
      <MedicinesPage />
    </MemoryRouter>,
  )
}

function seed(takenIds: string[] = []) {
  saveMedicines(window.localStorage, {
    medicines: mockMedicines,
    takenDate: todayString(),
    takenIds,
  })
}

async function addMedicine(name: string, time?: string) {
  const input = screen.getByLabelText('Medicine name')
  await userEvent.clear(input)
  if (name) await userEvent.type(input, name)
  if (time) await userEvent.click(screen.getByRole('radio', { name: time }))
  await userEvent.click(screen.getByRole('button', { name: 'Add medicine' }))
}

describe('MedicinesPage', () => {
  it('shows a message when the list is empty', () => {
    renderPage()
    expect(
      screen.getByText('No medicines yet. Add one above.'),
    ).toBeInTheDocument()
    expect(screen.queryByRole('checkbox')).not.toBeInTheDocument()
  })

  it('adds a medicine under the right time of day', async () => {
    renderPage()
    await addMedicine('Vitamin D', 'Morning')
    expect(screen.getByRole('heading', { name: 'Morning' })).toBeInTheDocument()
    expect(
      screen.getByRole('checkbox', { name: 'Vitamin D, morning' }),
    ).toBeInTheDocument()
    expect(screen.getByRole('status')).toHaveTextContent('Vitamin D added.')
    expect(screen.getByLabelText('Medicine name')).toHaveValue('')
  })

  it('fills the name box when I pick an example', async () => {
    renderPage()
    await userEvent.click(
      screen.getByRole('button', { name: 'Iron supplements' }),
    )
    expect(screen.getByLabelText('Medicine name')).toHaveValue(
      'Iron supplements',
    )
  })

  it('requires a time of day', async () => {
    renderPage()
    await addMedicine('Vitamin D')
    expect(screen.getByRole('alert')).toHaveTextContent(TIME_ERROR)
    expect(screen.queryByRole('checkbox')).not.toBeInTheDocument()
  })

  it.each([
    ['empty', ''],
    ['only spaces', '   '],
    ['41 characters', 'a'.repeat(41)],
  ])('rejects a name that is %s', async (_label, name) => {
    renderPage()
    await addMedicine(name, 'Evening')
    expect(screen.getByRole('alert')).toHaveTextContent(NAME_ERROR)
    expect(screen.getByLabelText('Medicine name')).toHaveAttribute(
      'aria-invalid',
      'true',
    )
    expect(screen.queryByRole('checkbox')).not.toBeInTheDocument()
  })

  it('accepts a name of exactly 40 characters', async () => {
    renderPage()
    await addMedicine('b'.repeat(40), 'Afternoon')
    expect(screen.getAllByRole('checkbox')).toHaveLength(1)
  })

  it('groups medicines by time of day', () => {
    seed()
    renderPage()
    for (const time of ['Morning', 'Afternoon', 'Evening']) {
      expect(screen.getByRole('heading', { name: time })).toBeInTheDocument()
    }
  })

  it('removes a medicine', async () => {
    seed()
    renderPage()
    await userEvent.click(
      screen.getByRole('button', { name: 'Remove Vitamin D, morning' }),
    )
    expect(
      screen.queryByRole('checkbox', { name: 'Vitamin D, morning' }),
    ).not.toBeInTheDocument()
    expect(screen.getAllByRole('checkbox')).toHaveLength(2)
  })

  it('keeps the list after a refresh', async () => {
    const { unmount } = renderPage()
    await addMedicine('Vitamin B12', 'Evening')
    unmount()
    renderPage()
    expect(
      screen.getByRole('checkbox', { name: 'Vitamin B12, evening' }),
    ).toBeInTheDocument()
  })

  it('ticks and unticks a medicine', async () => {
    seed()
    renderPage()
    const checkbox = screen.getByRole('checkbox', {
      name: 'Vitamin D, morning',
    })
    await userEvent.click(checkbox)
    expect(checkbox).toBeChecked()
    await userEvent.click(checkbox)
    expect(checkbox).not.toBeChecked()
  })

  it('shows the fake data reminder and has no dose field', () => {
    renderPage()
    expect(
      screen.getByText('Use made-up names only. This is a learning project.'),
    ).toBeInTheDocument()
    expect(screen.queryByLabelText(/dose|amount/i)).not.toBeInTheDocument()
  })

  it('labels every field', () => {
    renderPage()
    const timeGroup = screen.getByRole('group', { name: 'Time of day' })
    expect(within(timeGroup).getAllByRole('radio')).toHaveLength(3)
    expect(screen.getByLabelText('Medicine name')).toBeInTheDocument()
  })
})
