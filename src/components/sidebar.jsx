
import {
  LayoutDashboard,
  BriefcaseBusiness,
  CalendarDays,
  Columns3,
  ChartNoAxesColumn,
  Bell,
  Settings,
} from 'lucide-react'

import { NavLink } from 'react-router-dom'

function Sidebar() {
  const menuItems = [
    {
      name: 'Dashboard',
      path: '/',
      icon: LayoutDashboard,
    },
    {
      name: 'My Applications',
      path: '/applications',
      icon: BriefcaseBusiness,
    },
    {
      name: 'Interview Calendar',
      path: '/interviews',
      icon: CalendarDays,
    },
    {
      name: 'Kanban Board',
      path: '/kanban',
      icon: Columns3,
    },
    {
      name: 'Analytics',
      path: '/analytics',
      icon: ChartNoAxesColumn,
    },
    {
      name: 'Reminders',
      path: '/reminders',
      icon: Bell,
    },
  ]

  return (
    <aside className="w-64 min-h-screen bg-slate-900 text-white p-5">

      <h1 className="text-2xl font-bold mb-10">
        Career<span className="text-blue-400">Track</span>
      </h1>

      <p className="text-xs text-slate-400 uppercase mb-4">
        Main Menu
      </p>

      <nav className="space-y-2">

        {menuItems.map((item) => {
          const Icon = item.icon

          return (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                  isActive
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-300 hover:bg-slate-800'
                }`
              }
            >
              <Icon size={20} />
              <span>{item.name}</span>
            </NavLink>
          )
        })}

      </nav>

      <div className="mt-12">
        <NavLink
          to="/settings"
          className="flex items-center gap-3 px-4 py-3 rounded-lg text-slate-300 hover:bg-slate-800"
        >
          <Settings size={20} />
          <span>Settings</span>
        </NavLink>
      </div>

    </aside>
  )
}

export default Sidebar
