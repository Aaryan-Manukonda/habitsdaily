import { Link } from 'react-router'

function AppPage() {
  return (
    <main className="mx-auto max-w-2xl px-4 py-12 text-center">
      <h1 className="text-3xl font-bold text-sky-800">Today</h1>
      <p className="mt-4 text-slate-700">
        Your Today summary and medicines list are coming soon.
      </p>
      <nav aria-label="App sections" className="mt-6">
        <Link
          to="/app/water"
          className="inline-block rounded-lg bg-sky-700 px-6 py-3 text-lg font-semibold text-white hover:bg-sky-800 focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-sky-900"
        >
          💧 Water
        </Link>
      </nav>
      <Link
        to="/"
        className="mt-8 inline-block text-sky-800 underline hover:text-sky-900"
      >
        Back to the home page
      </Link>
    </main>
  )
}

export default AppPage
