import { Link } from 'react-router'

function AppPage() {
  return (
    <main className="mx-auto max-w-2xl px-4 py-12 text-center">
      <h1 className="text-3xl font-bold text-sky-800">Today</h1>
      <p className="mt-4 text-slate-700">
        Your water counter and medicines list are coming soon.
      </p>
      <Link
        to="/"
        className="mt-6 inline-block text-sky-800 underline hover:text-sky-900"
      >
        Back to the home page
      </Link>
    </main>
  )
}

export default AppPage
