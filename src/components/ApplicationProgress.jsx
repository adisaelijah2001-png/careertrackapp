function ApplicationProgress({ applications }) {
  const stages = ['Applied', 'Interview', 'Offer', 'Rejected'].map((name) => ({
    name,
    count: applications.filter((application) => application.status === name).length,
  }))

  const total = applications.length

  return (
    <section className="mt-8 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-lg font-bold text-slate-800">
        Application Progress
      </h2>

      <p className="mt-1 text-sm text-slate-500">
        See how your applications are spread across stages.
      </p>

      {total === 0 ? (
        <p className="mt-6 text-sm text-slate-500">
          Application progress will appear after you add your first application.
        </p>
      ) : (
        <div className="mt-6 space-y-4">
          {stages.map((stage) => {
            const percentage = total === 0 ? 0 : (stage.count / total) * 100

            return (
              <div key={stage.name}>
                <div className="mb-2 flex justify-between text-sm">
                  <span className="font-medium text-slate-700">
                    {stage.name}
                  </span>
                  <span className="text-slate-500">
                    {stage.count}
                  </span>
                </div>

                <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-blue-600"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            )
          })}
        </div>
      )}
    </section>
  )
}

export default ApplicationProgress