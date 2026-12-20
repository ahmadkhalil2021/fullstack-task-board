// __tests__/home-page.test.jsx — Tests for the board directory.

import { describe, it, expect, beforeEach, vi } from 'vitest'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createMemoryRouter, RouterProvider } from 'react-router-dom'
import HomePage from '../pages/HomePage.jsx'
import { useBoardStore } from '../store/useBoardStore.js'

const { navigateMock } = vi.hoisted(() => ({
  navigateMock: vi.fn(),
}))
vi.mock('react-router-dom', async (importOriginal) => {
  const actual = await importOriginal()
  return { ...actual, useNavigate: () => navigateMock }
})

vi.mock('../lib/api.js', () => ({
  fetchBoard: vi.fn(),
  fetchBoards: vi.fn(),
  createBoard: vi.fn(),
  updateBoard: vi.fn(),
  deleteBoard: vi.fn(),
  updateTask: vi.fn(),
  updateTaskOrder: vi.fn(),
  deleteTask: vi.fn(),
  createTask: vi.fn(),
  fetchActivity: vi.fn(),
}))

const renderHome = () => {
  const router = createMemoryRouter(
    [{ path: '/', element: <HomePage /> }],
    { initialEntries: ['/'] }
  )
  return render(<RouterProvider router={router} />)
}

beforeEach(() => {
  vi.clearAllMocks()
  useBoardStore.setState({
    board: null,
    boards: [],
    boardsLoading: false,
    boardsError: null,
    isLoading: false,
    error: null,
  })
})

describe('HomePage', () => {
  it('lists boards and their task counts', async () => {
    const { fetchBoards } = await import('../lib/api.js')
    fetchBoards.mockResolvedValue([
      { _id: 'board-1', name: 'Project Alpha', description: 'First project', taskCount: 3 },
    ])
    renderHome()
    expect(await screen.findByRole('heading', { name: 'Project Alpha' })).toBeInTheDocument()
    expect(screen.getByText('3 tasks')).toBeInTheDocument()
  })

  it('shows a retry state instead of the empty state when loading fails', async () => {
    const user = userEvent.setup()
    const { fetchBoards } = await import('../lib/api.js')
    fetchBoards
      .mockRejectedValueOnce(new Error('Could not load boards'))
      .mockResolvedValueOnce([
        { _id: 'board-1', name: 'Project Alpha', description: '', taskCount: 1 },
      ])
    renderHome()

    expect(await screen.findByText('Could not load boards')).toBeInTheDocument()
    expect(screen.queryByText('No boards yet')).not.toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Try again' }))

    expect(await screen.findByRole('heading', { name: 'Project Alpha' })).toBeInTheDocument()
    expect(fetchBoards).toHaveBeenCalledTimes(2)
  })

  it('creates a board and opens it', async () => {
    const user = userEvent.setup()
    const { fetchBoards, createBoard } = await import('../lib/api.js')
    fetchBoards.mockResolvedValue([])
    createBoard.mockResolvedValue({
      _id: 'board-new',
      name: 'New project',
      description: '',
      tasks: [],
    })
    renderHome()
    await user.type(await screen.findByLabelText('New board name'), 'New project')
    await user.click(screen.getByRole('button', { name: 'Create board' }))
    await waitFor(() => {
      expect(createBoard).toHaveBeenCalledWith({ name: 'New project' })
      expect(navigateMock).toHaveBeenCalledWith('/board/board-new')
    })
  })

  it('deletes a board after confirmation', async () => {
    const user = userEvent.setup()
    const { fetchBoards, deleteBoard } = await import('../lib/api.js')
    fetchBoards.mockResolvedValue([
      { _id: 'board-1', name: 'Project Alpha', description: '', taskCount: 1 },
    ])
    deleteBoard.mockResolvedValue({ message: 'Board deleted' })
    renderHome()
    await user.click(await screen.findByRole('button', { name: 'Delete Project Alpha' }))
    expect(screen.getByRole('alertdialog', { name: 'Delete Project Alpha?' })).toHaveTextContent(
      'This also deletes all tasks and activity history on this board.'
    )
    await user.click(screen.getByRole('button', { name: 'Delete board' }))
    await waitFor(() => expect(deleteBoard).toHaveBeenCalledWith('board-1'))
  })

  it('cancels deletion and restores focus to the trigger', async () => {
    const user = userEvent.setup()
    const { fetchBoards, deleteBoard } = await import('../lib/api.js')
    fetchBoards.mockResolvedValue([
      { _id: 'board-1', name: 'Project Alpha', description: '', taskCount: 1 },
    ])
    renderHome()
    const trigger = await screen.findByRole('button', { name: 'Delete Project Alpha' })
    await user.click(trigger)

    expect(screen.getByRole('button', { name: 'Cancel' })).toHaveFocus()
    await user.click(screen.getByRole('button', { name: 'Cancel' }))

    expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument()
    expect(trigger).toHaveFocus()
    expect(deleteBoard).not.toHaveBeenCalled()
  })

  it('closes on Escape or backdrop click without deleting', async () => {
    const user = userEvent.setup()
    const { fetchBoards, deleteBoard } = await import('../lib/api.js')
    fetchBoards.mockResolvedValue([
      { _id: 'board-1', name: 'Project Alpha', description: '', taskCount: 1 },
    ])
    renderHome()
    const trigger = await screen.findByRole('button', { name: 'Delete Project Alpha' })

    await user.click(trigger)
    expect(screen.getByTestId('board-directory-content')).toHaveAttribute('inert')
    await user.keyboard('{Escape}')
    expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument()
    expect(trigger).toHaveFocus()

    await user.click(trigger)
    document.body.setAttribute('tabindex', '-1')
    document.body.focus()
    fireEvent.keyDown(document, { key: 'Tab' })
    expect(screen.getByRole('button', { name: 'Cancel' })).toHaveFocus()
    document.body.removeAttribute('tabindex')
    await user.click(screen.getByTestId('delete-board-backdrop'))
    expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument()
    expect(trigger).toHaveFocus()
    expect(deleteBoard).not.toHaveBeenCalled()
  })

  it('keeps the board and shows an error when deletion fails', async () => {
    const user = userEvent.setup()
    const { fetchBoards, deleteBoard } = await import('../lib/api.js')
    fetchBoards.mockResolvedValue([
      { _id: 'board-1', name: 'Project Alpha', description: '', taskCount: 1 },
    ])
    deleteBoard.mockRejectedValue(new Error('Delete failed'))
    renderHome()
    await user.click(await screen.findByRole('button', { name: 'Delete Project Alpha' }))
    await user.click(screen.getByRole('button', { name: 'Delete board' }))

    expect(await screen.findByRole('alert')).toHaveTextContent('Delete failed')
    expect(screen.getByRole('heading', { name: 'Project Alpha' })).toBeInTheDocument()
  })
})
