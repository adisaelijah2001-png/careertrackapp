import { useEffect, useState } from 'react'

export const STORAGE_KEY = 'careertrack-applications'

const validStatuses = ['Applied', 'Interview', 'Offer', 'Rejected']

function loadApplications() {
  try {
    const savedApplications = localStorage.getItem(STORAGE_KEY)

    if (!savedApplications) {
      return []
    }

    const parsedApplications = JSON.parse(savedApplications)

    if (!Array.isArray(parsedApplications)) {
      return []
    }

    return parsedApplications.filter((application) =>
      application &&
      typeof application.id !== 'undefined' &&
      typeof application.company === 'string' &&
      typeof application.role === 'string' &&
      typeof application.date === 'string' &&
      validStatuses.includes(application.status),
    )
  } catch (error) {
    console.error('Could not load saved applications:', error)
    return []
  }
}

function useApplications() {
  const [applications, setApplications] = useState(loadApplications)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(applications))
    } catch (error) {
      console.error('Could not save applications:', error)
    }
  }, [applications])

  function addApplication(newApplication) {
    setApplications((previousApplications) => [
      ...previousApplications,
      {
        ...newApplication,
        id: Date.now(),
      },
    ])
  }

  function deleteApplication(applicationId) {
    setApplications((previousApplications) =>
      previousApplications.filter((application) => application.id !== applicationId),
    )
  }

  return {
    applications,
    addApplication,
    deleteApplication,
  }
}

export default useApplications
