import { useEffect, useState } from 'react'
import api from '../api/axiosClient'

const Classes = () => {
  const [classes, setClasses] = useState([])
  const [className, setClassName] = useState('')
  const [gradeLevel, setGradeLevel] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const loadClasses = async () => {
    setLoading(true)
    setError('')
    try {
      const response = await api.get('/classes')
      setClasses(response.data)
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to load classes')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadClasses()
  }, [])

  const handleCreate = async (event) => {
    event.preventDefault()
    setError('')
    try {
      await api.post('/classes', {
        class_name: className,
        grade_level: gradeLevel,
      })
      setClassName('')
      setGradeLevel('')
      loadClasses()
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to create class')
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this class?')) return
    setError('')
    try {
      await api.delete(`/classes/${id}`)
      setClasses((prev) => prev.filter((item) => item.class_id !== id))
    } catch (err) {
      setError(err.response?.data?.message || 'Delete failed')
    }
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-slate-900">Classes</h2>
          <p className="mt-1 text-sm text-slate-600">Manage available classes and grade levels.</p>
        </div>
      </div>

      {error && <div className="rounded-2xl bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</div>}

      <div className="grid gap-6 xl:grid-cols-[1fr_1.2fr]">
        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900">New class</h3>
          <form onSubmit={handleCreate} className="mt-6 space-y-4">
            <label className="block text-sm font-medium text-slate-700">
              Class name
              <input
                value={className}
                onChange={(e) => setClassName(e.target.value)}
                required
                className="mt-2 w-full"
              />
            </label>
            <label className="block text-sm font-medium text-slate-700">
              Grade level
              <input
                value={gradeLevel}
                onChange={(e) => setGradeLevel(e.target.value)}
                required
                className="mt-2 w-full"
              />
            </label>
            <button type="submit" className="w-full">Create class</button>
          </form>
        </section>

        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900">Class list</h3>
          <div className="mt-4">
            <div className="space-y-4 sm:hidden">
              {loading ? (
                <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 text-center text-sm text-slate-500">
                  Loading classes…
                </div>
              ) : classes.length ? (
                classes.map((item) => (
                  <div key={item.class_id} className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-sm text-slate-500">Class name</p>
                        <p className="text-base font-semibold text-slate-900">{item.class_name}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDelete(item.class_id)}
                        className="rounded-lg bg-rose-600 px-3 py-2 text-xs font-semibold text-white hover:bg-rose-700"
                      >
                        Delete
                      </button>
                    </div>
                    <div className="mt-3">
                      <p className="text-sm text-slate-500">Grade level</p>
                      <p className="text-sm text-slate-700">{item.grade_level}</p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 text-center text-sm text-slate-500">
                  No classes found.
                </div>
              )}
            </div>

            <div className="overflow-x-auto hidden sm:block">
              <table className="min-w-full text-left text-sm text-slate-700">
                <thead className="bg-slate-100 text-slate-700">
                  <tr>
                    <th className="px-4 py-3">Class Name</th>
                    <th className="px-4 py-3">Grade</th>
                    <th className="px-4 py-3">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <tr>
                      <td colSpan="3" className="px-4 py-6 text-center text-slate-500">Loading classes…</td>
                    </tr>
                  ) : classes.length ? (
                    classes.map((item) => (
                      <tr key={item.class_id} className="border-t border-slate-200">
                        <td className="px-4 py-3">{item.class_name}</td>
                        <td className="px-4 py-3">{item.grade_level}</td>
                        <td className="px-4 py-3">
                          <button
                            type="button"
                            onClick={() => handleDelete(item.class_id)}
                            className="rounded-lg bg-rose-600 px-3 py-1 text-xs font-semibold text-white hover:bg-rose-700"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="3" className="px-4 py-6 text-center text-slate-500">No classes found.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

export default Classes
