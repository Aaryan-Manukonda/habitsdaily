import { useEffect, useState } from 'react'
import { loadWaterDay, saveWaterDay, todayString, type WaterDay } from './water'

/** Today's water day, loaded from and saved to this browser. */
export function useWaterDay() {
  const [day, setDay] = useState<WaterDay>(() =>
    loadWaterDay(window.localStorage, todayString()),
  )

  useEffect(() => {
    saveWaterDay(window.localStorage, day)
  }, [day])

  return [day, setDay] as const
}
