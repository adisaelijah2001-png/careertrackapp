import { BriefcaseBusiness, Search, Trash2 } from 'lucide-react'

const statusColors = {
  Applied: 'bg-blue-100 text-blue-700',
  Interview: 'bg-purple-100 text-purple-700',
  Offer: 'bg-green-100 text-green-700',
  Rejected: 'bg-red-100 text-red-700',
}

function ApplicationList({ applications, searchText, statusFilter, onDelete }) {
  const filteredApplications = applications.filter((application) => {
    const search = searchText.toLowerCase()
    const matchesSearch =
      application.company.toLowerCase().includes(search) ||
      application.role.toLowerCase().includes(search)
    const matchesStatus =
      statusFilter === 'All' || application.status === statusFilter

    return matchesSearch && matchesStatus
  })

  function formatDate(date) {
    const [year, month, day] = date.split('-')
    return new Date(year, month - 1, day).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    })
  }

  if (applications.length === 0) {
    return (
      <div className="mt-6 rounded-xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
        <BriefcaseBusiness className="mx-auto text-slate-400" size={40} />
        <h2 className="mt-4 text-lg font-bold text-slate-800">
          No applications yet
        </h2>
        <p className="mt-2 text-sm text-slate-500">
          Add your first application to start tracking your job search.
        </p>
      </div>
    )
  }

  if (filteredApplications.length === 0) {
    return (
      <div className="mt-6 rounded-xl border border-slate-200 bg-white px-6 py-12 text-center">
        <Search className="mx-auto text-slate-400" size={40} />
        <h2 className="mt-4 text-lg font-bold text-slate-800">
          No matching applications
        </h2>
        <p className="mt-2 text-sm text-slate-500">
          Try a different company, role or status filter.
        </p>
      </div>
    )
  }

  return (
    <div className="mt-6 space-y-3">
      {filteredApplications.map((application) => (
        <article
          key={application.id}
          className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <h2 className="truncate text-lg font-bold text-slate-800">
                {application.company}
              </h2>
              <p className="mt-1 text-sm text-slate-600">{application.role}</p>
            </div>

            <button
              type="button"
              onClick={() => onDelete(application.id)}
              className="shrink-0 rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600"
              aria-label={`Delete application for ${application.company}`}
              title="Delete application"
            >
              <Trash2 size={18} />
            </button>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
            <p className="text-sm text-slate-500">
              Applied: {formatDate(application.date)}
            </p>
            <span
              className={`rounded-full px-3 py-1 text-xs font-medium ${statusColors[application.status]}`}
            >
              {application.status}
            </span>
          </div>
        </article>
      ))}
    </div>
  )
}

export default ApplicationList
