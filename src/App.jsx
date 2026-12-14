
import { Routes, Route } from 'react-router-dom'
import Sidebar from './components/sidebar'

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
                <h1 className="text-3xl font-bold text-slate-800">
                  Welcome to CareerTrack
                </h1>

                <p className="text-slate-500 mt-2">
                  Track your job applications and manage your career journey.
                </p>
              </div>
            }
          />

          <Route path="/applications" element={<h1>My Applications</h1>} />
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
