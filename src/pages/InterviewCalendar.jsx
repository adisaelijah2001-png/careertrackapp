import { useState } from 'react'
import { CalendarDays, ChevronLeft, ChevronRight, Clock, MapPin, Plus, Video } from 'lucide-react'
import { Link } from 'react-router-dom'

const emptyInterview = {
  applicationId: '',
  date: '',
  time: '',
  type: 'Online',
  details: '',
}

function toDateKey(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function InterviewCalendar({ applications, interviews, addInterview, editInterview, cancelInterview }) {
  const [month, setMonth] = useState(() => {
    const now = new Date()
    return new Date(now.getFullYear(), now.getMonth(), 1)
  })
  const [selectedDate, setSelectedDate] = useState(toDateKey(new Date()))
  const [showForm, setShowForm] = useState(false)
  const [editingInterview, setEditingInterview] = useState(null)
  const [formData, setFormData] = useState(emptyInterview)

  const year = month.getFullYear()
  const monthIndex = month.getMonth()
  const firstDay = new Date(year, monthIndex, 1)
  const lastDay = new Date(year, monthIndex + 1, 0)
  const calendarStart = new Date(year, monthIndex, 1 - firstDay.getDay())

  const calendarDays = Array.from({ length: 42 }, (_, index) => {
    const date = new Date(calendarStart)
    date.setDate(calendarStart.getDate() + index)
    return date
  })

  const currentInterviews = interviews.filter((interview) =>
    applications.some((application) =>
      String(application.id) === String(interview.applicationId),
    ),
  )

  const selectedInterviews = currentInterviews.filter(
    (interview) => interview.date === selectedDate,
  )

  const now = new Date()
  const upcomingInterviews = currentInterviews
    .filter((interview) => new Date(`${interview.date}T${interview.time}`) >= now)
    .sort((first, second) =>
      `${first.date}T${first.time}`.localeCompare(`${second.date}T${second.time}`),
    )

  function getApplication(applicationId) {
    return applications.find((application) =>
      String(application.id) === String(applicationId),
    )
  }

  function formatDate(date) {
    const [yearValue, monthValue, dayValue] = date.split('-')
    return new Date(yearValue, monthValue - 1, dayValue).toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    })
  }

  function formatTime(time) {
    const [hourValue, minuteValue] = time.split(':')
    return new Date(2000, 0, 1, hourValue, minuteValue).toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
    })
  }

  function handleChange(event) {
    const { name, value } = event.target
    setFormData((previous) => ({ ...previous, [name]: value }))
  }

  function openScheduleForm(date = selectedDate) {
    setEditingInterview(null)
    setFormData({
      ...emptyInterview,
      applicationId: applications[0]?.id || '',
      date,
    })
    setShowForm(true)
  }

  function startEditing(interview) {
    setEditingInterview(interview)
    setFormData({
      applicationId: interview.applicationId,
      date: interview.date,
      time: interview.time,
      type: interview.type,
      details: interview.details || '',
    })
    setShowForm(true)
  }

  function handleSubmit(event) {
    event.preventDefault()

    if (editingInterview) {
      editInterview({
        ...editingInterview,
        ...formData,
        applicationId: String(formData.applicationId),
      })
    } else {
      addInterview({
        ...formData,
        applicationId: String(formData.applicationId),
      })
    }

    setSelectedDate(formData.date)
    setShowForm(false)
    setEditingInterview(null)
  }

  function handleCancel(interview) {
    const application = getApplication(interview.applicationId)
    const company = application?.company || 'this application'
    const shouldCancel = window.confirm(`Cancel the interview for ${company}?`)

    if (shouldCancel) {
      cancelInterview(interview.id)
    }
  }

  if (applications.length === 0) {
    return (
      <section>
        <h1 className="text-3xl font-bold text-slate-800">Interview Calendar</h1>
        <div className="mt-6 rounded-xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
          <CalendarDays className="mx-auto text-slate-400" size={40} />
          <h2 className="mt-4 text-lg font-bold text-slate-800">No applications available</h2>
          <p className="mt-2 text-sm text-slate-500">
            Add a job application before scheduling an interview.
          </p>
          <Link
            to="/applications"
            className="mt-5 inline-block rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
          >
            Go to My Applications
          </Link>
        </div>
      </section>
    )
  }

  return (
    <section>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Interview Calendar</h1>
          <p className="mt-2 text-slate-500">Schedule and manage upcoming interviews.</p>
        </div>
        <button
          type="button"
          onClick={() => openScheduleForm(selectedDate)}
          className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          <Plus size={18} />
          Schedule Interview
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="mt-6 grid gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:grid-cols-2 sm:p-6">
          <h2 className="text-xl font-bold text-slate-800 sm:col-span-2">
            {editingInterview ? 'Edit Interview' : 'New Interview'}
          </h2>

          <label className="text-sm font-medium text-slate-700">
            Job application
            <select
              name="applicationId"
              value={formData.applicationId}
              onChange={handleChange}
              required
              className="mt-2 w-full rounded-lg border border-slate-300 p-3 font-normal"
            >
              {applications.map((application) => (
                <option key={application.id} value={application.id}>
                  {application.company} — {application.role}
                </option>
              ))}
            </select>
          </label>

          <label className="text-sm font-medium text-slate-700">
            Interview date
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
              className="mt-2 w-full rounded-lg border border-slate-300 p-3 font-normal"
            />
          </label>

          <label className="text-sm font-medium text-slate-700">
            Interview time
            <input
              type="time"
              name="time"
              value={formData.time}
              onChange={handleChange}
              required
              className="mt-2 w-full rounded-lg border border-slate-300 p-3 font-normal"
            />
          </label>

          <label className="text-sm font-medium text-slate-700">
            Interview type
            <select
              name="type"
              value={formData.type}
              onChange={handleChange}
              className="mt-2 w-full rounded-lg border border-slate-300 p-3 font-normal"
            >
              <option value="Online">Online</option>
              <option value="In Person">In Person</option>
              <option value="Phone">Phone</option>
            </select>
          </label>

          <label className="text-sm font-medium text-slate-700 sm:col-span-2">
            Meeting link or location (optional)
            <input
              type="text"
              name="details"
              value={formData.details}
              onChange={handleChange}
              placeholder="https://meeting.example.com or office address"
              className="mt-2 w-full rounded-lg border border-slate-300 p-3 font-normal"
            />
          </label>

          <div className="flex gap-3 sm:col-span-2">
            <button type="submit" className="rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700">
              {editingInterview ? 'Save Changes' : 'Schedule'}
            </button>
            <button
              type="button"
              onClick={() => {
                setShowForm(false)
                setEditingInterview(null)
              }}
              className="rounded-lg border border-slate-300 px-5 py-2 text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1.6fr)_minmax(280px,1fr)]">
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
          <div className="mb-4 flex items-center justify-between">
            <button
              type="button"
              onClick={() => setMonth(new Date(year, monthIndex - 1, 1))}
              className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-800"
              aria-label="Previous month"
            >
              <ChevronLeft size={20} />
            </button>

            <h2 className="font-bold text-slate-800">
              {month.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
            </h2>

            <button
              type="button"
              onClick={() => setMonth(new Date(year, monthIndex + 1, 1))}
              className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-800"
              aria-label="Next month"
            >
              <ChevronRight size={20} />
            </button>
          </div>

          <div className="grid grid-cols-7 text-center text-xs font-medium text-slate-500">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((dayName) => (
              <div key={dayName} className="py-2">{dayName}</div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-px overflow-hidden rounded-lg border border-slate-200 bg-slate-200">
            {calendarDays.map((date) => {
              const dateKey = toDateKey(date)
              const dayInterviews = currentInterviews.filter((interview) => interview.date === dateKey)
              const isCurrentMonth = date.getMonth() === monthIndex
              const isSelected = selectedDate === dateKey

              return (
                <button
                  type="button"
                  key={dateKey}
                  onClick={() => setSelectedDate(dateKey)}
                  className={`min-h-16 p-1 text-left sm:min-h-24 sm:p-2 ${
                    isCurrentMonth ? 'bg-white' : 'bg-slate-50 text-slate-400'
                  } ${isSelected ? 'ring-2 ring-inset ring-blue-500' : ''}`}
                >
                  <span className="text-xs font-medium sm:text-sm">{date.getDate()}</span>
                  {dayInterviews.length > 0 && (
                    <div className="mt-1 flex flex-wrap gap-1">
                      {dayInterviews.slice(0, 3).map((interview) => (
                        <span key={interview.id} className="h-1.5 w-1.5 rounded-full bg-blue-600 sm:h-2 sm:w-2" />
                      ))}
                    </div>
                  )}
                </button>
              )
            })}
          </div>

          <div className="mt-4">
            <h3 className="font-bold text-slate-800">{formatDate(selectedDate)}</h3>
            {selectedInterviews.length === 0 ? (
              <p className="mt-2 text-sm text-slate-500">No interviews scheduled for this day.</p>
            ) : (
              <div className="mt-3 space-y-3">
                {selectedInterviews.map((interview) => {
                  const application = getApplication(interview.applicationId)
                  return (
                    <div key={interview.id} className="rounded-lg border border-slate-200 p-3">
                      <p className="font-semibold text-slate-800">{application.company}</p>
                      <p className="text-sm text-slate-500">{application.role}</p>
                      <div className="mt-2 flex flex-wrap gap-3 text-xs text-slate-600">
                        <span className="flex items-center gap-1"><Clock size={14} />{formatTime(interview.time)}</span>
                        {interview.type === 'Online' ? <span className="flex items-center gap-1"><Video size={14} />{interview.type}</span> : <span className="flex items-center gap-1"><MapPin size={14} />{interview.type}</span>}
                      </div>
                      {interview.details && <p className="mt-2 break-all text-sm text-slate-600">{interview.details}</p>}
                      <div className="mt-3 flex gap-3 text-sm">
                        <button type="button" onClick={() => startEditing(interview)} className="font-medium text-blue-600 hover:text-blue-700">Edit</button>
                        <button type="button" onClick={() => handleCancel(interview)} className="font-medium text-red-600 hover:text-red-700">Cancel</button>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
          <h2 className="text-lg font-bold text-slate-800">Upcoming Interviews</h2>
          {upcomingInterviews.length === 0 ? (
            <p className="mt-4 text-sm text-slate-500">No upcoming interviews scheduled.</p>
          ) : (
            <div className="mt-4 space-y-3">
              {upcomingInterviews.map((interview) => {
                const application = getApplication(interview.applicationId)
                return (
                  <article key={interview.id} className="rounded-lg border border-slate-200 p-4">
                    <p className="font-semibold text-slate-800">{application.company}</p>
                    <p className="text-sm text-slate-500">{application.role}</p>
                    <p className="mt-2 text-sm text-slate-600">{formatDate(interview.date)} at {formatTime(interview.time)}</p>
                    <p className="mt-1 text-sm text-slate-500">{interview.type}</p>
                    <div className="mt-3 flex gap-3 text-sm">
                      <button type="button" onClick={() => startEditing(interview)} className="font-medium text-blue-600 hover:text-blue-700">Edit</button>
                      <button type="button" onClick={() => handleCancel(interview)} className="font-medium text-red-600 hover:text-red-700">Cancel</button>
                    </div>
                  </article>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default InterviewCalendar
