
import { Routes, Route } from 'react-router-dom'
import Sidebar from './components/sidebar'
import { BriefcaseBusiness, Send, CalendarCheck, Trophy, } from 'lucide-react'
import StatCard from './components/StatCard'
import RecentApplications from './components/RecentApplications'
import ApplicationProgress from './components/ApplicationProgress'
import Applications from './pages/Applications'
import ApplicationForm from './components/ApplicationForm'
function App() {
  return (
    <div className="flex min-h-screen bg-slate-50">

      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <main className="flex-1 p-8">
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
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">

        <StatCard
          title="Total Applications"
          value="24"
          subtitle="Your total job applications"
          icon={BriefcaseBusiness}
        />

        <StatCard
          title="Applied"
          value="15"
          subtitle="Applications submitted"
          icon={Send}
        />

        <StatCard
          title="Interviews"
          value="5"
          subtitle="Interviews scheduled"
          icon={CalendarCheck}
        />

        <StatCard
          title="Offers"
          value="2"
          subtitle="Offers received"
          icon={Trophy}
        />

      </div>
      <RecentApplications />
      <ApplicationProgress />
      <Applications />
      <ApplicationForm />
    </div>
  }
/>
          <Route path="/applications" element={<Applications />} />
          <Route path="/interviews" element={<h1>Interview Calendar</h1>} />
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
