
import { ArrowUpRight } from 'lucide-react'

function StatCard({ title, value, subtitle, icon: Icon }) {
  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">

      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-500">
          {title}
        </p>

        <div className="p-2 bg-blue-50 rounded-lg">
          <Icon size={20} className="text-blue-600" />
        </div>
      </div>

      <h2 className="text-3xl font-bold text-slate-800 mt-4">
        {value}
      </h2>

      <div className="flex items-center gap-1 mt-3">
        <ArrowUpRight size={16} className="text-green-600" />

        <p className="text-xs text-slate-500">
          {subtitle}
        </p>
      </div>

    </div>
  )
}

export default StatCard
