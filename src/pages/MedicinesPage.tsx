import { useId, useState, type FormEvent } from 'react'
import { Link } from 'react-router'
import MedicineChecklist from '../components/MedicineChecklist'
import { buttonLinkClass } from '../components/styles'
import {
  addMedicine,
  EXAMPLE_MEDICINES,
  NAME_ERROR,
  parseName,
  removeMedicine,
  TIME_ERROR,
  TIMES_OF_DAY,
  toggleTaken,
  type TimeOfDay,
} from '../lib/medicines'
import { useMedicines } from '../lib/useMedicines'

type FormErrors = { name?: string; time?: string }

function MedicinesPage() {
  const [state, setState] = useMedicines()
  const [name, setName] = useState('')
  const [time, setTime] = useState<TimeOfDay | ''>('')
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState('')
  const nameId = useId()
  const nameErrorId = useId()
  const examplesLabelId = useId()
  const timeErrorId = useId()

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const parsedName = parseName(name)
    const newErrors: FormErrors = {}
    if (parsedName === null) newErrors.name = NAME_ERROR
    if (time === '') newErrors.time = TIME_ERROR
    setErrors(newErrors)
    if (parsedName === null || time === '') {
      setStatus('')
      return
    }
    setState((current) =>
      addMedicine(current, { id: crypto.randomUUID(), name: parsedName, time }),
    )
    setName('')
    setTime('')
    setStatus(`${parsedName} added.`)
  }

  function handleRemove(id: string) {
    const medicine = state.medicines.find((item) => item.id === id)
    setState((current) => removeMedicine(current, id))
    if (medicine) setStatus(`${medicine.name} removed.`)
  }

  return (
    <main className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="text-3xl font-bold text-sky-800">My medicines</h1>
      <p className="mt-2 text-slate-700">
        Add the medicines you want to tick off each day.
      </p>

      <section
        aria-labelledby="add-medicine-heading"
        className="mt-8 rounded-xl bg-white p-6 shadow-sm ring-1 ring-sky-200"
      >
        <h2
          id="add-medicine-heading"
          className="text-lg font-semibold text-slate-900"
        >
          Add a medicine
        </h2>
        <p className="mt-1 rounded-md bg-amber-50 px-3 py-2 text-sm font-medium text-amber-900">
          Use made-up names only. This is a learning project.
        </p>

        <form noValidate onSubmit={handleSubmit} className="mt-4 space-y-5">
          <div>
            <label
              htmlFor={nameId}
              className="block font-medium text-slate-900"
            >
              Medicine name
            </label>
            <input
              id={nameId}
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              aria-invalid={errors.name !== undefined}
              aria-describedby={errors.name ? nameErrorId : undefined}
              autoComplete="off"
              className="mt-1 w-full rounded-lg border-2 border-slate-400 px-3 py-2 text-lg focus-visible:border-sky-700 focus-visible:outline-2 focus-visible:outline-sky-700 aria-invalid:border-red-700"
            />
            {errors.name && (
              <p
                id={nameErrorId}
                role="alert"
                className="mt-1 font-medium text-red-700"
              >
                {errors.name}
              </p>
            )}
            <div
              role="group"
              aria-labelledby={examplesLabelId}
              className="mt-3 flex flex-wrap items-center gap-2"
            >
              <span id={examplesLabelId} className="text-sm text-slate-700">
                Or pick an example:
              </span>
              {EXAMPLE_MEDICINES.map((example) => (
                <button
                  key={example}
                  type="button"
                  onClick={() => {
                    setName(example)
                    setErrors((current) => ({ ...current, name: undefined }))
                  }}
                  className="rounded-full border border-sky-700 px-3 py-1 text-sm text-sky-800 hover:bg-sky-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-900"
                >
                  {example}
                </button>
              ))}
            </div>
          </div>

          <fieldset
            aria-invalid={errors.time !== undefined}
            aria-describedby={errors.time ? timeErrorId : undefined}
          >
            <legend className="font-medium text-slate-900">Time of day</legend>
            <div className="mt-2 flex flex-col gap-2 sm:flex-row sm:gap-6">
              {TIMES_OF_DAY.map((option) => (
                <label
                  key={option.value}
                  className="flex items-center gap-2 text-slate-900"
                >
                  <input
                    type="radio"
                    name="time-of-day"
                    value={option.value}
                    checked={time === option.value}
                    onChange={() => {
                      setTime(option.value)
                      setErrors((current) => ({ ...current, time: undefined }))
                    }}
                    className="size-5 accent-sky-700"
                  />
                  {option.label}
                </label>
              ))}
            </div>
            {errors.time && (
              <p
                id={timeErrorId}
                role="alert"
                className="mt-1 font-medium text-red-700"
              >
                {errors.time}
              </p>
            )}
          </fieldset>

          <button
            type="submit"
            className="rounded-lg bg-sky-700 px-6 py-3 text-lg font-semibold text-white hover:bg-sky-800 focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-sky-900"
          >
            Add medicine
          </button>
          <p role="status" className="text-green-800">
            {status}
          </p>
        </form>
      </section>

      <section
        aria-labelledby="medicine-list-heading"
        className="mt-6 rounded-xl bg-white p-6 shadow-sm ring-1 ring-sky-200"
      >
        <h2
          id="medicine-list-heading"
          className="mb-3 text-lg font-semibold text-slate-900"
        >
          Today&apos;s list
        </h2>
        <MedicineChecklist
          state={state}
          onToggle={(id) => setState((current) => toggleTaken(current, id))}
          onRemove={handleRemove}
          emptyText="No medicines yet. Add one above."
        />
      </section>

      <Link to="/app" className={`mt-8 ${buttonLinkClass}`}>
        <span aria-hidden="true">← </span>
        Back to Today
      </Link>
    </main>
  )
}

export default MedicinesPage
