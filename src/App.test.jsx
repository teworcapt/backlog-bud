import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'

describe('Backlog Bud', () => {
  it('renders the main garden page', () => {
    render(<App />)

    expect(
      screen.getByRole('heading', { name: 'My Garden' })
    ).toBeInTheDocument()

    expect(
      screen.getByRole('button', { name: /add game/i })
    ).toBeInTheDocument()
  })

  it('opens the add game form', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(
      screen.getByRole('button', { name: /add game/i })
    )

    expect(screen.getByText('Cancel')).toBeInTheDocument()
  })

  it('closes the add game form when cancel is clicked', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(
      screen.getByRole('button', { name: /add game/i })
    )

    await user.click(screen.getByText('Cancel'))

    expect(screen.queryByText('Cancel')).not.toBeInTheDocument()
  })
})