import { Link } from 'react-router'

const features = [
  {
    icon: '💧',
    title: 'Water counter',
    text: 'Tap to add a glass of water and set your own daily goal.',
  },
  {
    icon: '✅',
    title: 'My medicines',
    text: 'List your medicines by time of day and tick them off when taken.',
  },
  {
    icon: '📋',
    title: 'Today summary',
    text: 'See at a glance what you have done today and what is still left.',
  },
]

function LandingPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12 sm:py-20">
      <section className="text-center" aria-labelledby="app-name">
        <h1
          id="app-name"
          className="text-4xl font-bold tracking-tight text-sky-800 sm:text-5xl"
        >
          HabitsDaily
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-lg text-slate-700">
          HabitsDaily helps busy people remember to drink enough water and tick
          off the medicines they have taken today.
        </p>
        <Link
          to="/signin"
          className="mt-8 inline-block rounded-lg bg-sky-700 px-6 py-3 text-lg font-semibold text-white hover:bg-sky-800 focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-sky-900"
        >
          Get started
        </Link>
      </section>

      <section className="mt-16" aria-labelledby="features-heading">
        <h2 id="features-heading" className="sr-only">
          Features
        </h2>
        <ul className="grid gap-6 sm:grid-cols-3">
          {features.map((feature) => (
            <li
              key={feature.title}
              className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-sky-200"
            >
              <span className="text-3xl" aria-hidden="true">
                {feature.icon}
              </span>
              <h3 className="mt-3 text-lg font-semibold text-slate-900">
                {feature.title}
              </h3>
              <p className="mt-2 text-slate-700">{feature.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <p className="mt-12 text-center text-sm text-slate-600">
        A learning project. Please use made-up data only.
      </p>
    </main>
  )
}

export default LandingPage
