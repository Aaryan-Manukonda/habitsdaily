import { Link } from 'react-router'
import { buttonLinkClass } from '../components/styles'

const cardClass = 'mt-6 rounded-xl bg-white p-6 shadow-sm ring-1 ring-sky-200'

function AboutPage() {
  return (
    <main className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="text-3xl font-bold text-sky-800">About HabitsDaily</h1>
      <p className="mt-2 text-lg text-slate-700">
        HabitsDaily helps busy people remember to drink enough water and tick
        off the medicines they have taken today.
      </p>

      <section aria-labelledby="what-heading" className={cardClass}>
        <h2 id="what-heading" className="text-xl font-semibold text-slate-900">
          What the app does
        </h2>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-slate-700">
          <li>Count the glasses of water you drink today.</li>
          <li>Set your own daily goal, from 1 to 20 glasses.</li>
          <li>Keep a list of your medicines by time of day.</li>
          <li>Tick each medicine off when you have taken it.</li>
          <li>See your whole day on one Today summary.</li>
        </ul>
      </section>

      <section aria-labelledby="project-heading" className={cardClass}>
        <h2
          id="project-heading"
          className="text-xl font-semibold text-slate-900"
        >
          A learning project
        </h2>
        <p className="mt-3 text-slate-700">
          HabitsDaily was built by a high-school student as part of a course on
          building web apps with AI tools. It is a practice project, not a
          finished medical product.
        </p>
      </section>

      <section aria-labelledby="data-heading" className={cardClass}>
        <h2 id="data-heading" className="text-xl font-semibold text-slate-900">
          Your data
        </h2>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-slate-700">
          <li>
            <strong>All data is fake.</strong> Please use made-up names only,
            never real health information.
          </li>
          <li>
            Everything stays in this browser on this device. Nothing is sent to
            a server.
          </li>
          <li>Your glasses and ticks start again at zero every new day.</li>
        </ul>
      </section>

      <section
        aria-labelledby="disclaimer-heading"
        className="mt-6 rounded-xl bg-amber-50 p-6 ring-1 ring-amber-200"
      >
        <h2
          id="disclaimer-heading"
          className="text-xl font-semibold text-amber-950"
        >
          Not medical advice
        </h2>
        <p className="mt-3 text-amber-950">
          For education only. Not medical advice. HabitsDaily does not diagnose,
          calculate doses or tell you how much to drink. Always follow the
          advice of your doctor or pharmacist. In an emergency, call your local
          emergency number.
        </p>
      </section>

      <Link to="/app" className={`mt-8 ${buttonLinkClass}`}>
        Open the tracker
      </Link>
    </main>
  )
}

export default AboutPage
