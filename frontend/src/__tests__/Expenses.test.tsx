import React from 'react'
import { render, screen, waitFor } from '@testing-library/react'
import Expenses from '../pages/Expenses'
import * as api from '../api/expenses'

vi.mock('../api/expenses')

const mocked = api as jest.Mocked<typeof api>

describe('Expenses page', () => {
  beforeEach(() => {
    mocked.fetchExpenses.mockResolvedValue({ items: [{ id: 1, amount: 10, note: 'Coffee' }], total: 1 })
  })

  it('renders list and pagination', async () => {
    render(<Expenses />)
    await waitFor(() => expect(mocked.fetchExpenses).toHaveBeenCalled())
    expect(screen.getByText('Expenses')).toBeInTheDocument()
    expect(screen.getByText('Coffee')).toBeInTheDocument()
  })
})
