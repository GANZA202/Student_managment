import { useEffect, useState } from 'react'
import api from '../api/axiosClient'

const initialForm = {
  first_name: '',
  last_name: '',
  age: '',
  gender: 'Male',
  class_id: '',
}

const Students = () => {
  const [students, setStudents] = useState([])
  const [classes, setClasses] = useState([])
  const [form, setForm] = useState(initialForm)
  const [editingId, setEditingId] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const loadData = async () => {
    setLoading(true)
    setError('')
    try {
      const [studentRes, classRes] = await Promise.all([
        api.get('/students'),
        api.get('/classes'),
      ])
      setStudents(studentRes.data)
      setClasses(classRes.data)
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to load data')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadData()
  }, [])

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    try {
      if (editingId) {
        await api.put(`/students/${editingId}`, form)
      } else {
        await api.post('/students', {
          ...form,
          age: Number(form.age),
        })
      }
      setForm(initialForm)
      setEditingId(null)
      loadData()
    } catch (err) {
      setError(err.response?.data?.message || 'Could not save student')
    }
  }

  const handleEdit = (student) => {
    setEditingId(student.student_id)
    setForm({
      first_name: student.first_name,
      last_name: student.last_name,
      age: student.age,
      gender: student.gender,
      class_id: student.class_id,
    })
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this student?')) return
    setError('')
    try {
      await api.delete(`/students/${id}`)
      setStudents((prev) => prev.filter((item) => item.student_id !== id))
    } catch (err) {
      setError(err.response?.data?.message || 'Delete failed')
    }
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-slate-900">Students</h2>
          <p className="mt-1 text-sm text-slate-600">Create, update, and delete student records.</p>
        </div>
      </div>

      {error && <div className="rounded-2xl bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</div>}

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900">{editingId ? 'Update student' : 'Add student'}</h3>
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm font-medium text-slate-700">
                First name
                <input
                  name="first_name"
                  value={form.first_name}
                  onChange={handleChange}
                  required
                  className="mt-2 w-full"
                />
              </label>
              <label className="block text-sm font-medium text-slate-700">
                Last name
                <input
                  name="last_name"
                  value={form.last_name}
                  onChange={handleChange}
                  required
                  className="mt-2 w-full"
                />
              </label>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <label className="block text-sm font-medium text-slate-700">
                Age
                <input
                  type="number"
                  name="age"
                  min="1"
                  value={form.age}
                  onChange={handleChange}
                  required
                  className="mt-2 w-full"
                />
              </label>
              <label className="block text-sm font-medium text-slate-700">
                Gender
                <select name="gender" value={form.gender} onChange={handleChange} className="mt-2 w-full">
                  <option>Male</option>
                  <option>Female</option>
                  <option>Other</option>
                </select>
              </label>
              <label className="block text-sm font-medium text-slate-700">
                Class
                <select name="class_id" value={form.class_id} onChange={handleChange} required className="mt-2 w-full">
                  <option value="">Select a class</option>
                  {classes.map((item) => (
                    <option key={item.class_id} value={item.class_id}>
                      {item.class_name}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <button type="submit" className="w-full">
              {editingId ? 'Update student' : 'Add student'}
            </button>
          </form>
        </section>

        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900">Students</h3>
          <div className="mt-4">
            <div className="space-y-4 sm:hidden">
              {loading ? (
                <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 text-center text-sm text-slate-500">
                  Loading students…
                </div>
              ) : students.length ? (
                students.map((student) => (
                  <div key={student.student_id} className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
                    <div className="flex flex-col gap-3">
                      <div>
                        <p className="text-sm text-slate-500">Name</p>
                        <p className="text-base font-semibold text-slate-900">{student.first_name} {student.last_name}</p>
                      </div>
                      <div className="grid gap-2 sm:grid-cols-2">
                        <div>
                          <p className="text-sm text-slate-500">Class</p>
                          <p className="text-sm text-slate-700">{student.class_name}</p>
                        </div>
                        <div>
                          <p className="text-sm text-slate-500">Age</p>
                          <p className="text-sm text-slate-700">{student.age}</p>
                        </div>
                        <div>
                          <p className="text-sm text-slate-500">Gender</p>
                          <p className="text-sm text-slate-700">{student.gender}</p>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => handleEdit(student)}
                          className="rounded-lg bg-slate-900 px-3 py-2 text-xs font-semibold text-white hover:bg-slate-800"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(student.student_id)}
                          className="rounded-lg bg-rose-600 px-3 py-2 text-xs font-semibold text-white hover:bg-rose-700"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 text-center text-sm text-slate-500">
                  No students found.
                </div>
              )}
            </div>

            <div className="overflow-x-auto hidden sm:block">
              <table className="min-w-full text-left text-sm text-slate-700">
                <thead className="bg-slate-100 text-slate-700">
                  <tr>
                    <th className="px-4 py-3">Name</th>
                    <th className="px-4 py-3">Class</th>
                    <th className="px-4 py-3">Age</th>
                    <th className="px-4 py-3">Gender</th>
                    <th className="px-4 py-3">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <tr>
                      <td colSpan="5" className="px-4 py-6 text-center text-slate-500">Loading students…</td>
                    </tr>
                  ) : students.length ? (
                    students.map((student) => (
                      <tr key={student.student_id} className="border-t border-slate-200">
                        <td className="px-4 py-3">{student.first_name} {student.last_name}</td>
                        <td className="px-4 py-3">{student.class_name}</td>
                        <td className="px-4 py-3">{student.age}</td>
                        <td className="px-4 py-3">{student.gender}</td>
                        <td className="px-4 py-3 space-x-2">
                          <button
                            type="button"
                            onClick={() => handleEdit(student)}
                            className="rounded-lg bg-slate-900 px-3 py-1 text-xs font-semibold text-white hover:bg-slate-800"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(student.student_id)}
                            className="rounded-lg bg-rose-600 px-3 py-1 text-xs font-semibold text-white hover:bg-rose-700"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="5" className="px-4 py-6 text-center text-slate-500">No students found.</td>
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

export default Students
