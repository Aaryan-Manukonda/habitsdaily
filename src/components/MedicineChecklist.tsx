import { isTaken, TIMES_OF_DAY, type MedicinesState } from '../lib/medicines'

type Props = {
  state: MedicinesState
  onToggle: (id: string) => void
  /** When given, each medicine gets a Remove button. */
  onRemove?: (id: string) => void
  emptyText: string
}

function MedicineChecklist({ state, onToggle, onRemove, emptyText }: Props) {
  if (state.medicines.length === 0) {
    return <p className="text-slate-700">{emptyText}</p>
  }

  return (
    <div className="space-y-5">
      {TIMES_OF_DAY.map(({ value, label }) => {
        const items = state.medicines.filter(
          (medicine) => medicine.time === value,
        )
        if (items.length === 0) return null
        const timeWord = label.toLowerCase()

        return (
          <div key={value}>
            <h3 className="font-semibold text-slate-900">{label}</h3>
            <ul className="mt-2 space-y-2">
              {items.map((medicine) => {
                const taken = isTaken(state, medicine.id)
                const checkboxId = `medicine-${medicine.id}`
                return (
                  <li
                    key={medicine.id}
                    className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white px-3 py-2"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <input
                        id={checkboxId}
                        type="checkbox"
                        checked={taken}
                        onChange={() => onToggle(medicine.id)}
                        className="size-5 shrink-0 accent-sky-700"
                      />
                      <label
                        htmlFor={checkboxId}
                        className={`break-words ${taken ? 'text-slate-500 line-through' : 'text-slate-900'}`}
                      >
                        {medicine.name}
                        <span className="sr-only">, {timeWord}</span>
                      </label>
                    </div>
                    {onRemove && (
                      <button
                        type="button"
                        onClick={() => onRemove(medicine.id)}
                        aria-label={`Remove ${medicine.name}, ${timeWord}`}
                        className="shrink-0 rounded-md px-3 py-1 text-sm font-medium text-red-700 underline hover:bg-red-50 focus-visible:outline-2 focus-visible:outline-red-700"
                      >
                        Remove
                      </button>
                    )}
                  </li>
                )
              })}
            </ul>
          </div>
        )
      })}
    </div>
  )
}

export default MedicineChecklist
