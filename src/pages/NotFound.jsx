import { Link } from 'react-router-dom'

const NotFound = () => (
  <div className="rounded-3xl border border-slate-200 bg-white p-10 shadow-sm text-center">
    <h1 className="text-3xl font-semibold text-slate-900">Page not found</h1>
    <p className="mt-3 text-sm text-slate-600">The page you are looking for does not exist.</p>
    <Link to="/dashboard" className="mt-6 inline-block rounded-xl bg-sky-600 px-5 py-2 text-sm font-semibold text-white hover:bg-sky-700">
      Back to dashboard
    </Link>
  </div>
)

export default NotFound
