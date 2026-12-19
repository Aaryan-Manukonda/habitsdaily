import { useId, useState, type FormEvent } from 'react'
import { Link } from 'react-router'
import { buttonLinkClass } from '../components/styles'
import { useWaterDay } from '../lib/useWaterDay'
import {
  addGlass,
  glassesText,
  GOAL_ERROR,
  parseGoal,
  undoGlass,
} from '../lib/water'

function WaterPage() {
  const [day, setDay] = useWaterDay()
  const [goalInput, setGoalInput] = useState(String(day.goal))
  const [goalError, setGoalError] = useState<string | null>(null)
  const [goalSaved, setGoalSaved] = useState(false)
  const goalInputId = useId()
  const goalHintId = useId()
  const goalErrorId = useId()

  function handleGoalSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const goal = parseGoal(goalInput)
    if (goal === null) {
      setGoalError(GOAL_ERROR)
      setGoalSaved(false)
      return
    }
    setGoalError(null)
    setGoalSaved(true)
    setDay((current) => ({ ...current, goal }))
  }

  return (
    <main className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="text-3xl font-bold text-sky-800">Water</h1>
      <p className="mt-2 text-slate-700">
        Tap the button each time you drink a glass of water.
      </p>

      <section
        aria-labelledby="water-today-heading"
        className="mt-8 rounded-xl bg-white p-6 text-center shadow-sm ring-1 ring-sky-200"
      >
        <h2
          id="water-today-heading"
          className="text-lg font-semibold text-slate-900"
        >
          Today
        </h2>
        <p aria-live="polite" className="mt-2 text-4xl font-bold text-sky-800">
          {glassesText(day)}
        </p>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => setDay(addGlass)}
            className="rounded-lg bg-sky-700 px-6 py-3 text-lg font-semibold text-white hover:bg-sky-800 focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-sky-900"
          >
            Add a glass
          </button>
          <button
            type="button"
            onClick={() => setDay(undoGlass)}
            disabled={day.glasses === 0}
            className="rounded-lg border-2 border-sky-700 bg-white px-6 py-3 text-lg font-semibold text-sky-800 hover:bg-sky-50 focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-sky-900 disabled:cursor-not-allowed disabled:border-slate-300 disabled:text-slate-500 disabled:hover:bg-white"
          >
            Undo
          </button>
        </div>
      </section>

      <section
        aria-labelledby="water-goal-heading"
        className="mt-6 rounded-xl bg-white p-6 shadow-sm ring-1 ring-sky-200"
      >
        <h2
          id="water-goal-heading"
          className="text-lg font-semibold text-slate-900"
        >
          Daily goal
        </h2>
        <form noValidate onSubmit={handleGoalSubmit} className="mt-3">
          <label
            htmlFor={goalInputId}
            className="block font-medium text-slate-900"
          >
            Daily goal (glasses)
          </label>
          <p id={goalHintId} className="text-sm text-slate-600">
            A whole number from 1 to 20. This is your own goal, not advice.
          </p>
          <div className="mt-2 flex flex-col gap-3 sm:flex-row">
            <input
              id={goalInputId}
              type="number"
              inputMode="numeric"
              min={1}
              max={20}
              step={1}
              value={goalInput}
              onChange={(event) => {
                setGoalInput(event.target.value)
                setGoalSaved(false)
              }}
              aria-invalid={goalError !== null}
              aria-describedby={
                goalError ? `${goalHintId} ${goalErrorId}` : goalHintId
              }
              className="w-full rounded-lg border-2 border-slate-400 px-3 py-2 text-lg focus-visible:border-sky-700 focus-visible:outline-2 focus-visible:outline-sky-700 aria-invalid:border-red-700 sm:w-32"
            />
            <button
              type="submit"
              className="rounded-lg bg-sky-700 px-5 py-2 font-semibold text-white hover:bg-sky-800 focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-sky-900"
            >
              Save goal
            </button>
          </div>
          {goalError && (
            <p
              id={goalErrorId}
              role="alert"
              className="mt-2 font-medium text-red-700"
            >
              {goalError}
            </p>
          )}
          <p role="status" className="mt-2 text-green-800">
            {goalSaved ? 'Goal saved.' : ''}
          </p>
        </form>
      </section>

      <Link to="/app" className={`mt-8 ${buttonLinkClass}`}>
        <span aria-hidden="true">← </span>
        Back to Today
      </Link>
    </main>
  )
}

export default WaterPage
