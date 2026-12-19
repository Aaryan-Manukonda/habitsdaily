import { Link, NavLink, Outlet } from 'react-router'

const navItems = [
  { to: '/app', label: 'Tracker' },
  { to: '/learn', label: 'Learn' },
  { to: '/about', label: 'About' },
]

function navLinkClass({ isActive }: { isActive: boolean }): string {
  return `rounded-md px-3 py-2 font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-900 ${
    isActive
      ? 'bg-sky-700 text-white'
      : 'text-sky-900 hover:bg-sky-100 hover:text-sky-950'
  }`
}

function Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-sky-100 text-slate-900">
      <header className="border-b border-sky-200 bg-white">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-2 px-4 py-3">
          <Link
            to="/"
            className="rounded-md text-xl font-bold text-sky-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-900"
          >
            <span aria-hidden="true">💧 </span>HabitsDaily
          </Link>
          <nav aria-label="Main">
            <ul className="flex gap-1">
              {navItems.map((item) => (
                <li key={item.to}>
                  <NavLink to={item.to} end className={navLinkClass}>
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>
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
