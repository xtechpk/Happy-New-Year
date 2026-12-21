import { useEffect, useState } from 'react'

export interface CountdownValue {
  days: number
  hours: number
  minutes: number
  seconds: number
  isComplete: boolean
}

const newYearTarget = new Date(2027, 0, 1, 0, 0, 0)

export function getCountdown(targetTime: number, now: number): CountdownValue {
  const difference = Math.max(0, targetTime - now)
  const secondsTotal = Math.floor(difference / 1000)
  return {
    days: Math.floor(secondsTotal / 86_400),
    hours: Math.floor((secondsTotal % 86_400) / 3_600),
    minutes: Math.floor((secondsTotal % 3_600) / 60),
    seconds: secondsTotal % 60,
    isComplete: difference === 0,
  }
}

export function useCountdown(targetDate = newYearTarget): CountdownValue {
  const [countdown, setCountdown] = useState(() =>
    getCountdown(targetDate.getTime(), Date.now()),
  )

  useEffect(() => {
    const update = () => setCountdown(getCountdown(targetDate.getTime(), Date.now()))
    update()
    const intervalId = window.setInterval(update, 1000)
    window.addEventListener('focus', update)
    document.addEventListener('visibilitychange', update)
    return () => {
      window.clearInterval(intervalId)
      window.removeEventListener('focus', update)
      document.removeEventListener('visibilitychange', update)
    }
  }, [targetDate])

  return countdown
}
