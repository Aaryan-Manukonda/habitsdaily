import { BrowserRouter, Route, Routes } from 'react-router'

function Home() {
  return (
    <main className="mx-auto max-w-2xl p-6">
      <h1 className="text-3xl font-bold text-sky-700">HabitsDaily</h1>
      <p className="mt-2 text-slate-700">
        The app is set up. Pages coming soon.
      </p>
    </main>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
