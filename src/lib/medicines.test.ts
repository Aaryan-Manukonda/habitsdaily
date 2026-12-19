import { describe, expect, it } from 'vitest'
import { mockMedicines } from '../mocks/medicines'
import {
  addMedicine,
  countTaken,
  emptyMedicines,
  isTimeOfDay,
  loadMedicines,
  MEDICINES_STORAGE_KEY,
  parseName,
  removeMedicine,
  saveMedicines,
  toggleTaken,
  type MedicinesState,
} from './medicines'

const today = '2026-12-18'
const withList: MedicinesState = {
  medicines: mockMedicines,
  takenDate: today,
  takenIds: ['m1'],
}

describe('parseName', () => {
  it('trims and accepts 1 to 40 characters', () => {
    expect(parseName('  Vitamin D  ')).toBe('Vitamin D')
    expect(parseName('a')).toBe('a')
    expect(parseName('a'.repeat(40))).toBe('a'.repeat(40))
  })

  it.each(['', '   ', 'a'.repeat(41)])('rejects %j', (input) => {
    expect(parseName(input)).toBeNull()
  })
})

describe('isTimeOfDay', () => {
  it('only accepts morning, afternoon and evening', () => {
    expect(isTimeOfDay('morning')).toBe(true)
    expect(isTimeOfDay('evening')).toBe(true)
    expect(isTimeOfDay('night')).toBe(false)
    expect(isTimeOfDay(undefined)).toBe(false)
  })
})

describe('list changes', () => {
  it('adds a medicine', () => {
    const state = addMedicine(emptyMedicines(today), mockMedicines[0])
    expect(state.medicines).toEqual([mockMedicines[0]])
  })

  it('ticks and unticks a medicine', () => {
    const ticked = toggleTaken(withList, 'm2')
    expect(countTaken(ticked)).toBe(2)
    expect(countTaken(toggleTaken(ticked, 'm2'))).toBe(1)
  })

  it('removing a medicine also removes its tick', () => {
    const state = removeMedicine(withList, 'm1')
    expect(state.medicines).toHaveLength(2)
    expect(state.takenIds).toEqual([])
    expect(countTaken(state)).toBe(0)
  })
})

describe('loadMedicines', () => {
  it('starts empty when nothing is saved', () => {
    expect(loadMedicines(window.localStorage, today)).toEqual(
      emptyMedicines(today),
    )
  })

  it('keeps the list and ticks on the same day', () => {
    saveMedicines(window.localStorage, withList)
    expect(loadMedicines(window.localStorage, today)).toEqual(withList)
  })

  it('keeps the list but clears ticks on a new day', () => {
    saveMedicines(window.localStorage, {
      ...withList,
      takenDate: '2026-12-17',
      takenIds: ['m1', 'm2', 'm3'],
    })
    expect(loadMedicines(window.localStorage, today)).toEqual({
      medicines: mockMedicines,
      takenDate: today,
      takenIds: [],
    })
  })

  it('falls back to an empty list when saved data is broken', () => {
    window.localStorage.setItem(MEDICINES_STORAGE_KEY, 'oops{')
    expect(loadMedicines(window.localStorage, today)).toEqual(
      emptyMedicines(today),
    )
  })

  it('drops invalid medicines and unknown ticks', () => {
    window.localStorage.setItem(
      MEDICINES_STORAGE_KEY,
      JSON.stringify({
        medicines: [
          mockMedicines[0],
          { id: 'x1', name: '', time: 'morning' },
          { id: 'x2', name: 'Fine name', time: 'midnight' },
          { id: 'x3', name: 'a'.repeat(41), time: 'evening' },
          'not a medicine',
        ],
        takenDate: today,
        takenIds: ['m1', 'x1', 'ghost', 42],
      }),
    )
    expect(loadMedicines(window.localStorage, today)).toEqual({
      medicines: [mockMedicines[0]],
      takenDate: today,
      takenIds: ['m1'],
    })
  })
})
