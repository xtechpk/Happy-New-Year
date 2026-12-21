import { act, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { Countdown } from './Countdown'
import { getCountdown } from '../hooks/useCountdown'

vi.mock('canvas-confetti', () => ({ default: vi.fn() }))

describe('countdown', () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  it('calculates the remaining time without going below zero', () => {
    const result = getCountdown(10_000, 1_000)

    expect(result).toMatchObject({
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 9,
      isComplete: false,
    })
    expect(getCountdown(1_000, 1_001).isComplete).toBe(true)
  })

  it('shows the celebration at local midnight on New Year', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date(2026, 11, 31, 23, 59, 59))
    render(<Countdown />)

    expect(screen.queryByText(/Happy New Year 2027/i)).not.toBeInTheDocument()
    act(() => {
      vi.advanceTimersByTime(1_000)
    })

    expect(screen.getByRole('status')).toHaveTextContent('Happy New Year 2027!')
  })
})
