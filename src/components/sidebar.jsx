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
    <aside className="w-full shrink-0 bg-slate-900 p-4 text-white sm:w-64 sm:min-h-screen sm:p-5">

      <h1 className="mb-4 text-2xl font-bold sm:mb-10">
        Career<span className="text-blue-400">Track</span>
      </h1>

      <p className="mb-3 text-xs uppercase text-slate-400 sm:mb-4">
        Main Menu
      </p>

      <nav className="flex gap-2 overflow-x-auto pb-2 sm:block sm:space-y-2 sm:overflow-visible sm:pb-0">

        {menuItems.map((item) => {
          const Icon = item.icon

          return (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 transition sm:gap-3 sm:px-4 sm:py-3 ${
                  isActive
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-300 hover:bg-slate-800'
                }`
              }
            >
              <Icon size={20} />
              <span className="whitespace-nowrap text-sm sm:text-base">{item.name}</span>
            </NavLink>
          )
        })}

      </nav>

      <div className="mt-2 sm:mt-12">
        <NavLink
          to="/settings"
          className="flex items-center gap-3 rounded-lg px-4 py-2 text-slate-300 hover:bg-slate-800 sm:py-3"
        >
          <Settings size={20} />
          <span>Settings</span>
        </NavLink>
      </div>

    </aside>
  )
}

export default Sidebar
