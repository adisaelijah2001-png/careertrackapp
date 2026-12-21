import { useEffect, useState } from 'react'

export const INTERVIEW_STORAGE_KEY = 'careertrack-interviews'

function loadInterviews() {
  try {
    const savedInterviews = localStorage.getItem(INTERVIEW_STORAGE_KEY)

    if (!savedInterviews) {
      return []
    }

    const parsedInterviews = JSON.parse(savedInterviews)

    if (!Array.isArray(parsedInterviews)) {
      return []
    }

    return parsedInterviews.filter((interview) =>
      interview &&
      typeof interview.id !== 'undefined' &&
      typeof interview.applicationId !== 'undefined' &&
      typeof interview.date === 'string' &&
      typeof interview.time === 'string' &&
      ['Online', 'In Person', 'Phone'].includes(interview.type),
    )
  } catch (error) {
    console.error('Could not load saved interviews:', error)
    return []
  }
}

function useInterviews() {
  const [interviews, setInterviews] = useState(loadInterviews)

  useEffect(() => {
    try {
      localStorage.setItem(INTERVIEW_STORAGE_KEY, JSON.stringify(interviews))
    } catch (error) {
      console.error('Could not save interviews:', error)
    }
  }, [interviews])

  function addInterview(interview) {
    setInterviews((previousInterviews) => [
      ...previousInterviews,
      { ...interview, id: Date.now() },
    ])
  }

  function editInterview(updatedInterview) {
    setInterviews((previousInterviews) =>
      previousInterviews.map((interview) =>
        interview.id === updatedInterview.id ? updatedInterview : interview,
      ),
    )
  }

  function cancelInterview(interviewId) {
    setInterviews((previousInterviews) =>
      previousInterviews.filter((interview) => interview.id !== interviewId),
    )
  }

  return {
    interviews,
    addInterview,
    editInterview,
    cancelInterview,
  }
}

export default useInterviews
