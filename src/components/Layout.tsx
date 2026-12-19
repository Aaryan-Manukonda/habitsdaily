import { Outlet } from 'react-router'

function Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-sky-100 text-slate-900">
      <div className="flex-1">
        <Outlet />
      </div>
      <footer className="border-t border-sky-200 bg-white px-4 py-6 text-center text-sm text-slate-700">
        <p>
          For education only. Not medical advice. In an emergency, call your
          local emergency number.
        </p>
      </footer>
    </div>
  )
}

export default Layout
