
import { MoreHorizontal } from 'lucide-react'
import { Link } from 'react-router-dom'
function RecentApplications() {
  const applications = [
    {
      company: 'Google',
      role: 'Frontend Developer',
      date: 'Dec 10, 2026',
      status: 'Interview',
    },
    {
      company: 'Microsoft',
      role: 'React Developer',
      date: 'Dec 08, 2026',
      status: 'Applied',
    },
    {
      company: 'Paystack',
      role: 'Software Engineer',
      date: 'Dec 05, 2026',
      status: 'Assessment',
    },
    {
      company: 'Flutterwave',
      role: 'UI Developer',
      date: 'Dec 02, 2026',
      status: 'Offer',
    },
  ]

  const statusColors = {
    Interview: 'bg-purple-100 text-purple-700',
    Applied: 'bg-blue-100 text-blue-700',
    Assessment: 'bg-orange-100 text-orange-700',
    Offer: 'bg-green-100 text-green-700',
  }

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm mt-8">

      {/* Table Header */}
      <div className="flex items-center justify-between p-6 border-b border-slate-200">
        <div>
          <h2 className="text-lg font-bold text-slate-800">
            Recent Applications
          </h2>

          <p className="text-sm text-slate-500 mt-1">
            Keep track of your latest job applications.
          </p>
        </div>

        <button className="text-sm font-medium text-blue-600 hover:text-blue-700">
         <Link
  to="/applications"
  className="text-sm font-medium text-blue-600 hover:text-blue-700"
>
  View All
</Link>
        </button>
      </div>

      {/* Applications Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left">

          <thead className="bg-slate-50 text-slate-500 text-sm">
            <tr>
              <th className="px-6 py-4 font-medium">Company</th>
              <th className="px-6 py-4 font-medium">Job Title</th>
              <th className="px-6 py-4 font-medium">Date Applied</th>
              <th className="px-6 py-4 font-medium">Status</th>
              <th className="px-6 py-4 font-medium">Action</th>
            </tr>
          </thead>

          <tbody>
            {applications.map((application) => (
              <tr
                key={application.company}
                className="border-t border-slate-100 hover:bg-slate-50"
              >
                <td className="px-6 py-4 font-semibold text-slate-800">
                  {application.company}
                </td>

                <td className="px-6 py-4 text-slate-600">
                  {application.role}
                </td>

                <td className="px-6 py-4 text-slate-500 text-sm">
                  {application.date}
                </td>

                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[application.status]}`}>
                    {application.status}
                  </span>
                </td>

                <td className="px-6 py-4">
                  <button className="text-slate-400 hover:text-slate-700">
                    <MoreHorizontal size={20} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>

    </div>
  )
}

export default RecentApplications
