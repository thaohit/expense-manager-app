import React from 'react'
import { render, screen, waitFor } from '@testing-library/react'
import Categories from '../pages/Categories'
import * as api from '../api/categories'

vi.mock('../api/categories')

const mocked = api as jest.Mocked<typeof api>

describe('Categories page', () => {
  beforeEach(() => {
    mocked.fetchCategories.mockResolvedValue([{ id: 1, name: 'Food' }])
    mocked.createCategory.mockResolvedValue({ id: 2, name: 'Travel' })
  })

  it('renders list', async () => {
    render(<Categories />)
    await waitFor(() => expect(mocked.fetchCategories).toHaveBeenCalled())
    expect(screen.getByText('Categories')).toBeInTheDocument()
    expect(screen.getByText('Food')).toBeInTheDocument()
  })
})
