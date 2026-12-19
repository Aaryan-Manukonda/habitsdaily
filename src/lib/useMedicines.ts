import { useEffect, useState } from 'react'
import { loadMedicines, saveMedicines, type MedicinesState } from './medicines'
import { todayString } from './water'

/** The medicines list and today's ticks, loaded from and saved to this browser. */
export function useMedicines() {
  const [state, setState] = useState<MedicinesState>(() =>
    loadMedicines(window.localStorage, todayString()),
  )

  useEffect(() => {
    saveMedicines(window.localStorage, state)
  }, [state])

  return [state, setState] as const
}
