export type TimeOfDay = 'morning' | 'afternoon' | 'evening'

export const TIMES_OF_DAY: { value: TimeOfDay; label: string }[] = [
  { value: 'morning', label: 'Morning' },
  { value: 'afternoon', label: 'Afternoon' },
  { value: 'evening', label: 'Evening' },
]

export type Medicine = {
  id: string
  /** Made-up name, 1 to MAX_NAME_LENGTH characters */
  name: string
  time: TimeOfDay
}

export type MedicinesState = {
  medicines: Medicine[]
  /** The local date the ticks belong to, like "2026-12-18" */
  takenDate: string
  /** Ids of the medicines ticked on takenDate */
  takenIds: string[]
}

export const MAX_NAME_LENGTH = 40
export const NAME_ERROR = 'Please enter a name from 1 to 40 characters'
export const TIME_ERROR = 'Please choose morning, afternoon or evening'
export const EXAMPLE_MEDICINES = [
  'Vitamin D',
  'Iron supplements',
  'Vitamin B12',
] as const
export const MEDICINES_STORAGE_KEY = 'habitsdaily.medicines'

/** Returns the trimmed name, or null if it is empty or too long. */
export function parseName(input: string): string | null {
  const name = input.trim()
  return name.length >= 1 && name.length <= MAX_NAME_LENGTH ? name : null
}

export function isTimeOfDay(value: unknown): value is TimeOfDay {
  return value === 'morning' || value === 'afternoon' || value === 'evening'
}

export function emptyMedicines(today: string): MedicinesState {
  return { medicines: [], takenDate: today, takenIds: [] }
}

export function addMedicine(
  state: MedicinesState,
  medicine: Medicine,
): MedicinesState {
  return { ...state, medicines: [...state.medicines, medicine] }
}

export function removeMedicine(
  state: MedicinesState,
  id: string,
): MedicinesState {
  return {
    ...state,
    medicines: state.medicines.filter((medicine) => medicine.id !== id),
    takenIds: state.takenIds.filter((takenId) => takenId !== id),
  }
}

export function toggleTaken(state: MedicinesState, id: string): MedicinesState {
  const takenIds = state.takenIds.includes(id)
    ? state.takenIds.filter((takenId) => takenId !== id)
    : [...state.takenIds, id]
  return { ...state, takenIds }
}

export function isTaken(state: MedicinesState, id: string): boolean {
  return state.takenIds.includes(id)
}

export function countTaken(state: MedicinesState): number {
  return state.medicines.filter((medicine) => isTaken(state, medicine.id))
    .length
}

function isMedicine(value: unknown): value is Medicine {
  if (typeof value !== 'object' || value === null) return false
  const { id, name, time } = value as Record<string, unknown>
  return (
    typeof id === 'string' &&
    id.length > 0 &&
    typeof name === 'string' &&
    parseName(name) === name &&
    isTimeOfDay(time)
  )
}

/**
 * Reads the saved medicines. Broken entries are dropped. On a new day the
 * list is kept but all ticks are cleared.
 */
export function loadMedicines(storage: Storage, today: string): MedicinesState {
  const empty = emptyMedicines(today)

  const raw = storage.getItem(MEDICINES_STORAGE_KEY)
  if (raw === null) return empty

  let data: unknown
  try {
    data = JSON.parse(raw)
  } catch {
    return empty
  }
  if (typeof data !== 'object' || data === null) return empty

  const { medicines, takenDate, takenIds } = data as Record<string, unknown>
  const validMedicines = Array.isArray(medicines)
    ? medicines.filter(isMedicine)
    : []
  const knownIds = new Set(validMedicines.map((medicine) => medicine.id))
  const validTakenIds =
    takenDate === today && Array.isArray(takenIds)
      ? takenIds.filter(
          (id): id is string => typeof id === 'string' && knownIds.has(id),
        )
      : []

  return {
    medicines: validMedicines,
    takenDate: today,
    takenIds: validTakenIds,
  }
}

export function saveMedicines(storage: Storage, state: MedicinesState): void {
  storage.setItem(MEDICINES_STORAGE_KEY, JSON.stringify(state))
}
