import { NavLink, Outlet, useNavigate } from 'react-router-dom'

const navItems = [
  { label: 'Dashboard', to: '/dashboard' },
  { label: 'Students', to: '/students' },
  { label: 'Classes', to: '/classes' },
  { label: 'Reports', to: '/reports' },
]

const activeClass =
  'rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow-sm'
const inactiveClass =
  'rounded-xl px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100'

const Layout = () => {
  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem('sms_token')
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <header className="mb-6 flex flex-col gap-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Student Management System
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Secure admin portal with students, classes, and reports.
            </p>
          </div>

          <div className="flex w-full flex-wrap gap-2 sm:w-auto sm:justify-end">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  isActive ? activeClass : inactiveClass
                }
              >
                {item.label}
              </NavLink>
            ))}
            <button
              type="button"
              onClick={handleLogout}
              className="rounded-xl bg-rose-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-rose-700"
            >
              Logout
            </button>
          </div>
        </header>

        <main className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default Layout
