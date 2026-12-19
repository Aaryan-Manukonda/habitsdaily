import { countTaken, type MedicinesState } from './medicines'
import type { WaterDay } from './water'

export const ALL_DONE_MESSAGE = 'All done for today! 🎉'
export const NO_MEDICINES_TEXT = 'No medicines added'

export function medicinesText(state: MedicinesState): string {
  const total = state.medicines.length
  if (total === 0) return NO_MEDICINES_TEXT
  return `${countTaken(state)} of ${total} ${total === 1 ? 'medicine' : 'medicines'} taken`
}

/** Water goal reached and every medicine ticked (no medicines counts as done). */
export function isAllDone(water: WaterDay, medicines: MedicinesState): boolean {
  return (
    water.glasses >= water.goal &&
    countTaken(medicines) === medicines.medicines.length
  )
}
