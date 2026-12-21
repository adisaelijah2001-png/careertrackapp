import { useState } from 'react'

function ApplicationForm({ onAddApplication }) {
  const [formData, setFormData] = useState({
    company: '',
    role: '',
    date: '',
    status: 'Applied',
  })

  function handleChange(e) {
    const { name, value } = e.target

    setFormData({
      ...formData,
      [name]: value,
    })
  }

  function handleSubmit(e) {
    e.preventDefault()

    onAddApplication(formData)

    setFormData({
      company: '',
      role: '',
      date: '',
      status: 'Applied',
    })
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-xl bg-white p-6 shadow"
    >
      <h2 className="text-xl font-semibold text-slate-800">
        Add Application
      </h2>

      <input
        type="text"
        name="company"
        placeholder="Company name"
        value={formData.company}
        onChange={handleChange}
        className="w-full rounded-lg border p-3"
        required
      />

      <input
        type="text"
        name="role"
        placeholder="Job role"
        value={formData.role}
        onChange={handleChange}
        className="w-full rounded-lg border p-3"
        required
      />

      <input
        type="date"
        name="date"
        value={formData.date}
        onChange={handleChange}
        className="w-full rounded-lg border p-3"
        required
      />

      <select
        name="status"
        value={formData.status}
        onChange={handleChange}
        className="w-full rounded-lg border p-3"
      >
        <option value="Applied">Applied</option>
        <option value="Interview">Interview</option>
        <option value="Offer">Offer</option>
        <option value="Rejected">Rejected</option>
      </select>

      <button
        type="submit"
        className="rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700"
      >
        Save Application
      </button>
    </form>
  )
}

export default ApplicationForm