import { BriefcaseBusiness, MoreHorizontal } from 'lucide-react'
import { Link } from 'react-router-dom'

function RecentApplications({ applications }) {
  const recentApplications = [...applications]
    .sort((first, second) => second.date.localeCompare(first.date))
    .slice(0, 5)

  const statusColors = {
    Applied: 'bg-blue-100 text-blue-700',
    Interview: 'bg-purple-100 text-purple-700',
    Offer: 'bg-green-100 text-green-700',
    Rejected: 'bg-red-100 text-red-700',
  }

  function formatDate(date) {
    const [year, month, day] = date.split('-')
    return new Date(year, month - 1, day).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    })
  }

  return (
    <div className="mt-8 rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-slate-200 p-6">
        <div>
          <h2 className="text-lg font-bold text-slate-800">
            Recent Applications
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Keep track of your latest job applications.
          </p>
        </div>

        <Link
          to="/applications"
          className="text-sm font-medium text-blue-600 hover:text-blue-700"
        >
          View All
        </Link>
      </div>

      {recentApplications.length === 0 ? (
        <div className="px-6 py-12 text-center">
          <BriefcaseBusiness className="mx-auto text-slate-400" size={40} />
          <h3 className="mt-4 font-bold text-slate-800">No applications yet</h3>
          <p className="mt-2 text-sm text-slate-500">
            Add an application to see it here.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-sm text-slate-500">
              <tr>
                <th className="px-6 py-4 font-medium">Company</th>
                <th className="px-6 py-4 font-medium">Job Title</th>
                <th className="px-6 py-4 font-medium">Date Applied</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium">Action</th>
              </tr>
            </thead>

            <tbody>
              {recentApplications.map((application) => (
                <tr
                  key={application.id}
                  className="border-t border-slate-100 hover:bg-slate-50"
                >
                  <td className="px-6 py-4 font-semibold text-slate-800">
                    {application.company}
                  </td>

                  <td className="px-6 py-4 text-slate-600">
                    {application.role}
                  </td>

                  <td className="px-6 py-4 text-sm text-slate-500">
                    {formatDate(application.date)}
                  </td>

                  <td className="px-6 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${statusColors[application.status]}`}
                    >
                      {application.status}
                    </span>
                  </td>

                  <td className="px-6 py-4">
                    <Link
                      to="/applications"
                      className="text-slate-400 hover:text-slate-700"
                      aria-label={`View ${application.company} applications`}
                    >
                      <MoreHorizontal size={20} />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default RecentApplications
