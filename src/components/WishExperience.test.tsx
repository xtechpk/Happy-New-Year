import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { WishExperience } from './WishExperience'

vi.mock('canvas-confetti', () => ({ default: vi.fn() }))

describe('wish card form', () => {
  it('requires a name and generates a personalized card', () => {
    const onToast = vi.fn()
    render(<WishExperience onToast={onToast} />)

    const createButton = screen.getByRole('button', { name: /card banayein/i })
    expect(createButton).toBeDisabled()

    fireEvent.change(screen.getByLabelText(/name/i), { target: { value: 'Amina' } })
    expect(createButton).toBeEnabled()
    fireEvent.click(createButton)

    expect(
      screen.getByRole('article', { name: /new year greeting card for amina/i }),
    ).toBeInTheDocument()
    expect(screen.getByText('Happy New Year')).toBeInTheDocument()
    const firstMessage = screen.getByText(/Mere pyare dost, Amina!/).textContent
    const firstDesign = screen.getByText('Winter sparkle')

    fireEvent.click(screen.getByRole('button', { name: /dobara/i }))
    expect(screen.getByText(/Mere pyare dost, Amina!/).textContent).not.toBe(firstMessage)
    expect(screen.getByDisplayValue('Amina')).toBeInTheDocument()
    expect(firstDesign).toBeInTheDocument()

    fireEvent.click(createButton)
    expect(screen.getByText('Aurora glow')).toBeInTheDocument()
  })
})
