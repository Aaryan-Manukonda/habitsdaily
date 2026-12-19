import { Link } from 'react-router'
import { buttonLinkClass } from '../components/styles'

const cardClass = 'mt-6 rounded-xl bg-white p-6 shadow-sm ring-1 ring-sky-200'

const waterReasons = [
  {
    title: 'Busy and focused',
    text: 'When you are deep in work or school, it is easy not to notice you are thirsty until much later.',
  },
  {
    title: 'No reminder in sight',
    text: 'If there is no water bottle or cup nearby, drinking simply does not come to mind.',
  },
  {
    title: 'Hard to keep count',
    text: 'By the afternoon, most people cannot remember how many glasses they have already had.',
  },
]

const medicineReasons = [
  {
    title: 'Routines change',
    text: 'A late start, a trip or a busy weekend can break the habit of taking a medicine at the same time.',
  },
  {
    title: '“Did I already take it?”',
    text: 'Taking a medicine is a quick, everyday action, so it is easy to forget whether you did it today.',
  },
  {
    title: 'More than one medicine',
    text: 'Different medicines at different times of day are harder to keep track of in your head.',
  },
]

const solutions = [
  {
    problem: 'Hard to keep count of water',
    solution: 'One tap adds a glass, and Undo fixes a mis-tap.',
  },
  {
    problem: 'No clear target',
    solution:
      'You choose your own daily goal and see progress like “5 of 8 glasses”.',
  },
  {
    problem: '“Did I already take it?”',
    solution: 'Tick each medicine off. The tick shows it is done for today.',
  },
  {
    problem: 'Medicines at different times',
    solution: 'Your list is grouped into morning, afternoon and evening.',
  },
  {
    problem: 'Yesterday gets mixed up with today',
    solution: 'Glasses and ticks reset automatically every new day.',
  },
  {
    problem: 'Checking everything takes time',
    solution:
      'The Today summary shows your whole day at a glance, with “All done” at the end.',
  },
]

function ReasonList({ items }: { items: { title: string; text: string }[] }) {
  return (
    <ul className="mt-3 space-y-3">
      {items.map((item) => (
        <li key={item.title}>
          <h3 className="font-semibold text-slate-900">{item.title}</h3>
          <p className="text-slate-700">{item.text}</p>
        </li>
      ))}
    </ul>
  )
}

function LearnPage() {
  return (
    <main className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="text-3xl font-bold text-sky-800">Learn</h1>
      <p className="mt-2 text-lg text-slate-700">
        Why do people forget to drink water or take their medicines, and how can
        a simple tracker help?
      </p>

      <section aria-labelledby="water-reasons-heading" className={cardClass}>
        <h2
          id="water-reasons-heading"
          className="text-xl font-semibold text-slate-900"
        >
          <span aria-hidden="true">💧 </span>Why people forget to drink water
        </h2>
        <ReasonList items={waterReasons} />
      </section>

      <section aria-labelledby="medicine-reasons-heading" className={cardClass}>
        <h2
          id="medicine-reasons-heading"
          className="text-xl font-semibold text-slate-900"
        >
          <span aria-hidden="true">✅ </span>Why people forget their medicines
        </h2>
        <ReasonList items={medicineReasons} />
      </section>

      <section aria-labelledby="solutions-heading" className={cardClass}>
        <h2
          id="solutions-heading"
          className="text-xl font-semibold text-slate-900"
        >
          How HabitsDaily helps
        </h2>
        <dl className="mt-3 space-y-3">
          {solutions.map((item) => (
            <div
              key={item.problem}
              className="rounded-lg border border-slate-200 p-3"
            >
              <dt className="font-semibold text-slate-900">{item.problem}</dt>
              <dd className="mt-1 text-slate-700">{item.solution}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section
        aria-labelledby="ask-heading"
        className="mt-6 rounded-xl bg-amber-50 p-6 ring-1 ring-amber-200"
      >
        <h2 id="ask-heading" className="text-xl font-semibold text-amber-950">
          Questions about your health?
        </h2>
        <p className="mt-3 text-amber-950">
          HabitsDaily only helps you remember. It does not tell you how much
          water to drink or how to take a medicine. Ask a doctor or pharmacist
          for advice that is right for you.
        </p>
      </section>

      <Link to="/app" className={`mt-8 ${buttonLinkClass}`}>
        Try the tracker
      </Link>
    </main>
  )
}

export default LearnPage
