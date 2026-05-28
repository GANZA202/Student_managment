import { useState } from 'react'
import api from '../api/axiosClient'

const Reports = () => {
  const [from, setFrom] = useState('')
  const [to, setTo] = useState('')
  const [reports, setReports] = useState([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSearch = async (event) => {
    event.preventDefault()
    setError('')
    setLoading(true)

    try {
      const response = await api.get('/reports', {
        params: { from, to },
      })
      setReports(response.data.reports || [])
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to fetch reports')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-slate-900">Reports</h2>
          <p className="mt-1 text-sm text-slate-600">Filter students by registration date range.</p>
        </div>
      </div>

      {error && <div className="rounded-2xl bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</div>}

      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <form onSubmit={handleSearch} className="grid gap-4 sm:grid-cols-3 sm:items-end">
          <label className="block text-sm font-medium text-slate-700">
            From
            <input
              type="date"
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              required
              className="mt-2 w-full"
            />
          </label>
          <label className="block text-sm font-medium text-slate-700">
            To
            <input
              type="date"
              value={to}
              onChange={(e) => setTo(e.target.value)}
              required
              className="mt-2 w-full"
            />
          </label>
          <button type="submit" className="w-full sm:w-auto">
            {loading ? 'Loading…' : 'Fetch reports'}
          </button>
        </form>
      </section>

      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h3 className="text-lg font-semibold text-slate-900">Report results</h3>
        <div className="mt-4">
          <div className="space-y-4 sm:hidden">
            {loading ? (
              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 text-center text-sm text-slate-500">
                Searching for reports…
              </div>
            ) : reports.length ? (
              reports.map((item) => (
                <div key={item.student_id} className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
                  <div className="flex flex-col gap-3">
                    <div>
                      <p className="text-sm text-slate-500">Student</p>
                      <p className="text-base font-semibold text-slate-900">{item.first_name} {item.last_name}</p>
                    </div>
                    <div className="grid gap-2 sm:grid-cols-2">
                      <div>
                        <p className="text-sm text-slate-500">Class</p>
                        <p className="text-sm text-slate-700">{item.class_name}</p>
                      </div>
                      <div>
                        <p className="text-sm text-slate-500">Gender</p>
                        <p className="text-sm text-slate-700">{item.gender}</p>
                      </div>
                      <div className="sm:col-span-2">
                        <p className="text-sm text-slate-500">Date</p>
                        <p className="text-sm text-slate-700">{new Date(item.created_at).toLocaleDateString()}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 text-center text-sm text-slate-500">
                {loading ? 'Searching for reports…' : 'No report data yet.'}
              </div>
            )}
          </div>

          <div className="overflow-x-auto hidden sm:block">
            <table className="min-w-full text-left text-sm text-slate-700">
              <thead className="bg-slate-100 text-slate-700">
                <tr>
                  <th className="px-4 py-3">Student</th>
                  <th className="px-4 py-3">Class</th>
                  <th className="px-4 py-3">Gender</th>
                  <th className="px-4 py-3">Date</th>
                </tr>
              </thead>
              <tbody>
                {reports.length ? (
                  reports.map((item) => (
                    <tr key={item.student_id} className="border-t border-slate-200">
                      <td className="px-4 py-3">{item.first_name} {item.last_name}</td>
                      <td className="px-4 py-3">{item.class_name}</td>
                      <td className="px-4 py-3">{item.gender}</td>
                      <td className="px-4 py-3">{new Date(item.created_at).toLocaleDateString()}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4" className="px-4 py-6 text-center text-slate-500">
                      {loading ? 'Searching for reports…' : 'No report data yet.'}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Reports
