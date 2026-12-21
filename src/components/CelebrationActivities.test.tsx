import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { CelebrationActivities } from './CelebrationActivities'

vi.mock('canvas-confetti', () => ({ default: vi.fn() }))

describe('celebration activities', () => {
  it('releases balloons and lets the visitor cut the cake', () => {
    const { container } = render(<CelebrationActivities />)

    fireEvent.click(screen.getByRole('button', { name: /balloons chhodein/i }))
    expect(container.querySelectorAll('.balloon')).toHaveLength(6)

    fireEvent.click(screen.getByRole('button', { name: /cake kaatein/i }))
    expect(screen.getByText('Yay, cake cut gaya!')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /cake cut ho gaya/i })).toBeDisabled()
    expect(container.querySelector('.cake-scene.is-cut .cake-slice')).toBeInTheDocument()
    expect(container.querySelector('.cake-scene.is-cut .cake-knife')).toBeInTheDocument()
    expect(container.querySelector('.cake-fruit path')).toBeInTheDocument()
    expect(container.querySelector('.cake-candle rect')).toBeInTheDocument()
    expect(container.querySelector('.cake-flame')).toBeInTheDocument()
  })
})
