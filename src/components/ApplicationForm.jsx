function ApplicationForm() {
  return (
    <form className="space-y-4">
      <div>
        <label htmlFor="company" className="block font-medium text-slate-700">
          Company name
        </label>
        <input
          id="company"
          name="company"
          type="text"
          placeholder="e.g. Google"
          required
          className="mt-1 w-full rounded-lg border border-slate-300 p-2"
        />
      </div>

      <div>
        <label htmlFor="role" className="block font-medium text-slate-700">
          Job title
        </label>
        <input
          id="role"
          name="role"
          type="text"
          placeholder="e.g. Frontend Developer"
          required
          className="mt-1 w-full rounded-lg border border-slate-300 p-2"
        />
      </div>

      <div>
        <label htmlFor="date" className="block font-medium text-slate-700">
          Date applied
        </label>
        <input
          id="date"
          name="date"
          type="date"
          required
          className="mt-1 w-full rounded-lg border border-slate-300 p-2"
        />
      </div>

      <div>
        <label htmlFor="status" className="block font-medium text-slate-700">
          Status
        </label>
        <select
          id="status"
          name="status"
          defaultValue="Applied"
          className="mt-1 w-full rounded-lg border border-slate-300 p-2"
        >
          <option>Saved</option>
          <option>Applied</option>
          <option>Assessment</option>
          <option>Interview</option>
          <option>Offer</option>
          <option>Rejected</option>
          <option>Withdrawn</option>
        </select>
      </div>
    </form>
  )
}

export default ApplicationForm