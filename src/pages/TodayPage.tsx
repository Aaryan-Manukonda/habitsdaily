import { useState } from 'react'
import { Link } from 'react-router'
import MedicineChecklist from '../components/MedicineChecklist'
import { buttonLinkClass } from '../components/styles'
import { clearUser, loadUser, type SignedInUser } from '../lib/auth'
import { googleSignOut } from '../lib/google'
import { toggleTaken } from '../lib/medicines'
import { ALL_DONE_MESSAGE, isAllDone, medicinesText } from '../lib/summary'
import { useMedicines } from '../lib/useMedicines'
import { useWaterDay } from '../lib/useWaterDay'
import { addGlass, glassesText } from '../lib/water'

const cardClass = 'mt-6 rounded-xl bg-white p-6 shadow-sm ring-1 ring-sky-200'
const linkClass = `mt-4 ${buttonLinkClass}`

function TodayPage() {
  const [water, setWater] = useWaterDay()
  const [medicines, setMedicines] = useMedicines()
  const [user, setUser] = useState<SignedInUser | null>(() =>
    loadUser(window.sessionStorage),
  )
  const allDone = isAllDone(water, medicines)

  function handleSignOut() {
    clearUser(window.sessionStorage)
    googleSignOut()
    setUser(null)
  }

  return (
    <main className="mx-auto max-w-2xl px-4 py-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-bold text-sky-800">Today</h1>
        {user ? (
          <div className="flex items-center gap-3">
            <p className="text-lg text-slate-900">
              Hi, {user.firstName} <span aria-hidden="true">👋</span>
            </p>
            <button
              type="button"
              onClick={handleSignOut}
              className="rounded-lg border-2 border-sky-700 bg-white px-4 py-1.5 font-semibold text-sky-800 hover:bg-sky-50 focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-sky-900"
            >
              Sign out
            </button>
          </div>
        ) : (
          <Link to="/signin" className={buttonLinkClass}>
            Sign in
          </Link>
        )}
      </div>

      <section aria-labelledby="summary-heading" className={cardClass}>
        <h2
          id="summary-heading"
          className="text-lg font-semibold text-slate-900"
        >
          Summary
        </h2>
        <div aria-live="polite" className="mt-3 space-y-2 text-2xl">
          <p>
            <span aria-hidden="true">💧 </span>
            <span className="font-bold text-sky-800">{glassesText(water)}</span>
          </p>
          <p>
            <span aria-hidden="true">✅ </span>
            <span className="font-bold text-sky-800">
              {medicinesText(medicines)}
            </span>
          </p>
          {allDone && (
            <p className="rounded-lg bg-green-50 px-4 py-3 text-xl font-bold text-green-800">
              {ALL_DONE_MESSAGE}
            </p>
          )}
        </div>
      </section>

      <section aria-labelledby="today-water-heading" className={cardClass}>
        <h2
          id="today-water-heading"
          className="text-lg font-semibold text-slate-900"
        >
          Water
        </h2>
        <button
          type="button"
          onClick={() => setWater(addGlass)}
          className="mt-3 w-full rounded-lg bg-sky-700 px-6 py-3 text-lg font-semibold text-white hover:bg-sky-800 focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-sky-900 sm:w-auto"
        >
          Add a glass
        </button>
        <div>
          <Link to="/app/water" className={linkClass}>
            Undo or change my goal
          </Link>
        </div>
      </section>

      <section aria-labelledby="today-medicines-heading" className={cardClass}>
        <h2
          id="today-medicines-heading"
          className="mb-3 text-lg font-semibold text-slate-900"
        >
          Medicines
        </h2>
        <MedicineChecklist
          state={medicines}
          onToggle={(id) => setMedicines((current) => toggleTaken(current, id))}
          emptyText="Nothing to tick yet."
        />
        <Link to="/app/medicines" className={linkClass}>
          Add or remove medicines
        </Link>
      </section>

      <Link to="/" className={`mt-8 ${buttonLinkClass}`}>
        <span aria-hidden="true">← </span>
        Back to the home page
      </Link>
    </main>
  )
}

export default TodayPage
