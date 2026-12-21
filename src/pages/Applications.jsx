import { Plus, Search } from 'lucide-react'
import { useEffect, useState } from 'react'
import ApplicationForm from '../components/ApplicationForm'
import ApplicationList from '../components/ApplicationList'

const STORAGE_KEY = 'careertrack-applications'

function loadApplications() {
  try {
    const savedApplications = localStorage.getItem(STORAGE_KEY)

    if (!savedApplications) {
      return []
    }

    const parsedApplications = JSON.parse(savedApplications)

    if (!Array.isArray(parsedApplications)) {
      return []
    }

    return parsedApplications.filter((application) =>
      application &&
      typeof application.id !== 'undefined' &&
      typeof application.company === 'string' &&
      typeof application.role === 'string' &&
      typeof application.date === 'string' &&
      ['Applied', 'Interview', 'Offer', 'Rejected'].includes(application.status),
    )
  } catch (error) {
    console.error('Could not load saved applications:', error)
    return []
  }
}

function Applications() {
  const [showForm, setShowForm] = useState(false)
  const [applications, setApplications] = useState(loadApplications)
  const [searchText, setSearchText] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(applications))
    } catch (error) {
      console.error('Could not save applications:', error)
    }
  }, [applications])

  function handleAddApplication(newApplication) {
    setApplications((previousApplications) => [
      ...previousApplications,
      {
        ...newApplication,
        id: Date.now(),
      },
    ])

    setShowForm(false)
  }

  function handleDeleteApplication(applicationId) {
    const shouldDelete = window.confirm(
      'Are you sure you want to delete this application?',
    )

    if (shouldDelete) {
      setApplications((previousApplications) =>
        previousApplications.filter((application) => application.id !== applicationId),
      )
    }
  }

  return (
    <section>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">
            My Applications
          </h1>
          <p className="mt-2 text-slate-500">
            Manage and track your job applications.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowForm((isShowing) => !isShowing)}
          className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          <Plus size={18} />
          {showForm ? 'Close Form' : 'Add Application'}
        </button>
      </div>

      {showForm && (
        <div className="mt-6 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
          <h2 className="mb-4 text-xl font-bold text-slate-800">
            New Application
          </h2>
          <ApplicationForm onAddApplication={handleAddApplication} />
        </div>
      )}

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <label className="relative block">
          <span className="sr-only">Search applications</span>
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            type="search"
            value={searchText}
            onChange={(event) => setSearchText(event.target.value)}
            placeholder="Search by company or role"
            className="w-full rounded-lg border border-slate-300 bg-white py-3 pl-10 pr-3 text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </label>

        <label>
          <span className="sr-only">Filter by status</span>
          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-3 text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          >
            <option value="All">All statuses</option>
            <option value="Applied">Applied</option>
            <option value="Interview">Interview</option>
            <option value="Offer">Offer</option>
            <option value="Rejected">Rejected</option>
          </select>
        </label>
      </div>

      <ApplicationList
        applications={applications}
        searchText={searchText}
        statusFilter={statusFilter}
        onDelete={handleDeleteApplication}
      />
    </section>
  )
}

export default Applications