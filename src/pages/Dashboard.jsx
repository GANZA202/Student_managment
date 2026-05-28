import { useEffect, useState } from 'react'
import api from '../api/axiosClient'

const Dashboard = () => {
  const [stats, setStats] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const loadStats = async () => {
      setLoading(true)
      setError('')
      try {
        const response = await api.get('/dashboard/stats')
        setStats(response.data)
      } catch (err) {
        setError(err.response?.data?.message || 'Unable to load dashboard stats')
      } finally {
        setLoading(false)
      }
    }

    loadStats()
  }, [])

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-slate-900">Dashboard</h2>
          <p className="mt-1 text-sm text-slate-600">Live statistics from the backend.</p>
        </div>
      </div>

      {error && <div className="rounded-2xl bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</div>}

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm text-slate-500">Total classes</p>
          <p className="mt-3 text-3xl font-semibold text-slate-900">
            {loading ? 'Loading…' : stats?.totalClasses ?? '—'}
          </p>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm text-slate-500">Total students</p>
          <p className="mt-3 text-3xl font-semibold text-slate-900">
            {loading ? 'Loading…' : stats?.totalStudents ?? '—'}
          </p>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm text-slate-500">Recent students</p>
          <p className="mt-3 text-3xl font-semibold text-slate-900">
            {loading ? 'Loading…' : stats?.recentStudents?.length ?? '—'}
          </p>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_1.5fr]">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900">Students per class</h3>
          <div className="mt-4 space-y-3">
            {stats?.studentsPerClass?.length ? (
              stats.studentsPerClass.map((item) => (
                <div key={item.class_name} className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3">
                  <span>{item.class_name}</span>
                  <span className="font-semibold text-slate-900">{item.total}</span>
                </div>
              ))
            ) : (
              <p className="text-sm text-slate-500">No data available.</p>
            )}
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900">Recent students</h3>
          <div className="mt-4 space-y-3">
            {stats?.recentStudents?.length ? (
              stats.recentStudents.map((student) => (
                <div key={student.student_id} className="rounded-2xl bg-slate-50 p-4">
                  <p className="font-semibold text-slate-900">
                    {student.first_name} {student.last_name}
                  </p>
                  <p className="text-sm text-slate-600">Class: {student.class_name}</p>
                </div>
              ))
            ) : (
              <p className="text-sm text-slate-500">No recent students found.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
