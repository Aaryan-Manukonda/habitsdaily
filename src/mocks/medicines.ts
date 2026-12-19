import type { Medicine } from '../lib/medicines'

/** Made-up example medicines, used in tests. Never real data. */
export const mockMedicines: Medicine[] = [
  { id: 'm1', name: 'Vitamin D', time: 'morning' },
  { id: 'm2', name: 'Iron supplements', time: 'afternoon' },
  { id: 'm3', name: 'Vitamin B12', time: 'evening' },
]
