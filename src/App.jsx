import { Routes, Route } from 'react-router-dom'
import Sidebar from './components/sidebar'
import { BriefcaseBusiness, Send, CalendarCheck, Trophy, CircleX } from 'lucide-react'
import StatCard from './components/StatCard'
import RecentApplications from './components/RecentApplications'
import ApplicationProgress from './components/ApplicationProgress'
import Applications from './pages/Applications'
import InterviewCalendar from './pages/InterviewCalendar'
import useApplications from './hooks/useApplications'
import useInterviews from './hooks/useInterviews'

function App() {
  const { applications, addApplication, deleteApplication } = useApplications()
  const { interviews, addInterview, editInterview, cancelInterview } = useInterviews()

  const statusCounts = {
    Applied: applications.filter((application) => application.status === 'Applied').length,
    Interview: applications.filter((application) => application.status === 'Interview').length,
    Offer: applications.filter((application) => application.status === 'Offer').length,
    Rejected: applications.filter((application) => application.status === 'Rejected').length,
  }

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 sm:flex-row">

      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <main className="min-w-0 flex-1 p-4 sm:p-8">
        <Routes>
          
<Route
  path="/"
  element={
    <div>
      {/* Dashboard Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800">
          Dashboard
        </h1>

        <p className="text-slate-500 mt-2">
          Welcome back! Here's an overview of your job search.
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-5">

        <StatCard
          title="Total Applications"
          value={applications.length}
          subtitle="Your total job applications"
          icon={BriefcaseBusiness}
        />

        <StatCard
          title="Applied"
          value={statusCounts.Applied}
          subtitle="Applications submitted"
          icon={Send}
        />

        <StatCard
          title="Interviews"
          value={statusCounts.Interview}
          subtitle="Interviews scheduled"
          icon={CalendarCheck}
        />

        <StatCard
          title="Offers"
          value={statusCounts.Offer}
          subtitle="Offers received"
          icon={Trophy}
        />

        <StatCard
          title="Rejected"
          value={statusCounts.Rejected}
          subtitle="Applications rejected"
          icon={CircleX}
        />

      </div>
      <RecentApplications applications={applications} />
      <ApplicationProgress applications={applications} />
    </div>
  }
/>
          <Route
            path="/applications"
            element={
              <Applications
                applications={applications}
                addApplication={addApplication}
                deleteApplication={deleteApplication}
              />
            }
          />
          <Route
            path="/interviews"
            element={
              <InterviewCalendar
                applications={applications}
                interviews={interviews}
                addInterview={addInterview}
                editInterview={editInterview}
                cancelInterview={cancelInterview}
              />
            }
          />
          <Route path="/kanban" element={<h1>Kanban Board</h1>} />
          <Route path="/analytics" element={<h1>Analytics</h1>} />
          <Route path="/reminders" element={<h1>Reminders</h1>} />
          <Route path="/settings" element={<h1>Settings</h1>} />
        </Routes>
      </main>

    </div>
  )
}

export default App
