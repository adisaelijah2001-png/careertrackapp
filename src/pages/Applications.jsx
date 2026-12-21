import { Plus } from 'lucide-react'

function Applications() {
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
          className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          <Plus size={18} />
          Add Application
        </button>
      </div>
    </section>
  )
}

export default Applications