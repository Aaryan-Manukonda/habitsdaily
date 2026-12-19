import { describe, expect, it } from 'vitest'
import { mockWaterDay } from '../mocks/water'
import {
  addGlass,
  DEFAULT_GOAL,
  glassesText,
  loadWaterDay,
  parseGoal,
  saveWaterDay,
  todayString,
  undoGlass,
  WATER_STORAGE_KEY,
} from './water'

describe('todayString', () => {
  it('formats a date as YYYY-MM-DD with leading zeros', () => {
    expect(todayString(new Date(2026, 0, 5))).toBe('2026-01-05')
  })
})

describe('glassesText', () => {
  it('writes the count and goal', () => {
    expect(glassesText(mockWaterDay)).toBe('3 of 8 glasses')
    expect(glassesText({ ...mockWaterDay, glasses: 0, goal: 1 })).toBe(
      '0 of 1 glass',
    )
  })
})

describe('addGlass and undoGlass', () => {
  it('adds one glass', () => {
    expect(addGlass(mockWaterDay).glasses).toBe(4)
  })

  it('undoes one glass', () => {
    expect(undoGlass(mockWaterDay).glasses).toBe(2)
  })

  it('never goes below 0', () => {
    expect(undoGlass({ ...mockWaterDay, glasses: 0 }).glasses).toBe(0)
  })
})

describe('parseGoal', () => {
  it.each([
    ['1', 1],
    ['20', 20],
    [' 10 ', 10],
  ])('accepts %j', (input, expected) => {
    expect(parseGoal(input)).toBe(expected)
  })

  it.each(['0', '21', '2.5', '', '   ', '-3', 'abc', '1e1'])(
    'rejects %j',
    (input) => {
      expect(parseGoal(input)).toBeNull()
    },
  )
})

describe('loadWaterDay', () => {
  const today = mockWaterDay.date

  it('starts at 0 glasses with the default goal when nothing is saved', () => {
    expect(loadWaterDay(window.localStorage, today)).toEqual({
      date: today,
      glasses: 0,
      goal: DEFAULT_GOAL,
    })
  })

  it('keeps the count and goal on the same day', () => {
    saveWaterDay(window.localStorage, mockWaterDay)
    expect(loadWaterDay(window.localStorage, today)).toEqual(mockWaterDay)
  })

  it('resets glasses to 0 on a new day but keeps the goal', () => {
    saveWaterDay(window.localStorage, {
      date: '2026-12-17',
      glasses: 6,
      goal: 5,
    })
    expect(loadWaterDay(window.localStorage, today)).toEqual({
      date: today,
      glasses: 0,
      goal: 5,
    })
  })

  it('falls back to safe defaults when saved data is broken', () => {
    window.localStorage.setItem(WATER_STORAGE_KEY, '{not json')
    expect(loadWaterDay(window.localStorage, today).goal).toBe(DEFAULT_GOAL)
  })

  it('ignores a saved goal outside 1 to 20 and negative glasses', () => {
    window.localStorage.setItem(
      WATER_STORAGE_KEY,
      JSON.stringify({ date: today, glasses: -2, goal: 99 }),
    )
    expect(loadWaterDay(window.localStorage, today)).toEqual({
      date: today,
      glasses: 0,
      goal: DEFAULT_GOAL,
    })
  })
})
