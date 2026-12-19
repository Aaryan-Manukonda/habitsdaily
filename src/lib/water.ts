export type WaterDay = {
  /** Local date, like "2026-12-18" */
  date: string
  /** Glasses logged on that date, 0 or more */
  glasses: number
  /** Daily goal, a whole number from MIN_GOAL to MAX_GOAL */
  goal: number
}

export const DEFAULT_GOAL = 8
export const MIN_GOAL = 1
export const MAX_GOAL = 20
export const WATER_STORAGE_KEY = 'habitsdaily.water'
export const GOAL_ERROR = 'Please enter a whole number from 1 to 20'

/** Today's date on this device, as "YYYY-MM-DD". */
export function todayString(now: Date = new Date()): string {
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

/** For example "5 of 8 glasses" or "0 of 1 glass". */
export function glassesText(day: WaterDay): string {
  return `${day.glasses} of ${day.goal} ${day.goal === 1 ? 'glass' : 'glasses'}`
}

export function addGlass(day: WaterDay): WaterDay {
  return { ...day, glasses: day.glasses + 1 }
}

export function undoGlass(day: WaterDay): WaterDay {
  return { ...day, glasses: Math.max(0, day.glasses - 1) }
}

function isValidGoal(value: unknown): value is number {
  return (
    typeof value === 'number' &&
    Number.isInteger(value) &&
    value >= MIN_GOAL &&
    value <= MAX_GOAL
  )
}

/** Turns what the user typed into a goal, or null if it is not a whole number from 1 to 20. */
export function parseGoal(input: string): number | null {
  const text = input.trim()
  if (!/^\d+$/.test(text)) return null
  const goal = Number(text)
  return isValidGoal(goal) ? goal : null
}

/**
 * Reads the saved water day. Anything missing or broken falls back to safe
 * defaults. On a new day the glasses go back to 0 but the goal is kept.
 */
export function loadWaterDay(storage: Storage, today: string): WaterDay {
  const fresh: WaterDay = { date: today, glasses: 0, goal: DEFAULT_GOAL }

  const raw = storage.getItem(WATER_STORAGE_KEY)
  if (raw === null) return fresh

  let data: unknown
  try {
    data = JSON.parse(raw)
  } catch {
    return fresh
  }
  if (typeof data !== 'object' || data === null) return fresh

  const { date, glasses, goal } = data as Record<string, unknown>
  const savedGoal = isValidGoal(goal) ? goal : DEFAULT_GOAL

  if (
    date !== today ||
    typeof glasses !== 'number' ||
    !Number.isInteger(glasses) ||
    glasses < 0
  ) {
    return { ...fresh, goal: savedGoal }
  }

  return { date: today, glasses, goal: savedGoal }
}

export function saveWaterDay(storage: Storage, day: WaterDay): void {
  storage.setItem(WATER_STORAGE_KEY, JSON.stringify(day))
}
