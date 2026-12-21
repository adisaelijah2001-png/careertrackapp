function ApplicationProgress() {
  const stages = [
    { name: 'Applied', count: 15 },
    { name: 'Assessment', count: 2 },
    { name: 'Interview', count: 5 },
    { name: 'Offer', count: 2 },
  ]

  const total = stages.reduce((sum, stage) => sum + stage.count, 0)

  return (
    <section className="bg-white rounded-xl border border-slate-200 shadow-sm mt-8 p-6">
      <h2 className="text-lg font-bold text-slate-800">
        Application Progress
      </h2>

      <p className="text-sm text-slate-500 mt-1">
        See how your applications are spread across stages.
      </p>

      <div className="space-y-4 mt-6">
        {stages.map((stage) => {
          const percentage = total === 0 ? 0 : (stage.count / total) * 100

          return (
            <div key={stage.name}>
              <div className="flex justify-between text-sm mb-2">
                <span className="font-medium text-slate-700">
                  {stage.name}
                </span>
                <span className="text-slate-500">
                  {stage.count}
                </span>
              </div>

              <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-blue-600 rounded-full"
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default ApplicationProgress