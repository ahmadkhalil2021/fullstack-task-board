// HomePage.jsx — Board directory at "/".
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useBoardStore } from '../store/useBoardStore.js'
import ThemeToggle from '../components/ThemeToggle.jsx'

const HomePage = () => {
  const navigate = useNavigate()
  const boards = useBoardStore((s) => s.boards)
  const isLoading = useBoardStore((s) => s.boardsLoading)
  const error = useBoardStore((s) => s.boardsError)
  const fetchBoards = useBoardStore((s) => s.fetchBoards)
  const createBoard = useBoardStore((s) => s.createBoard)
  const deleteBoard = useBoardStore((s) => s.deleteBoard)
  const [name, setName] = useState('')
  const [actionError, setActionError] = useState(null)
  const [isCreating, setIsCreating] = useState(false)

  useEffect(() => {
    fetchBoards()
  }, [fetchBoards])

  const handleCreate = async (event) => {
    event.preventDefault()
    const boardName = name.trim()
    if (!boardName || isCreating) return

    setIsCreating(true)
    setActionError(null)
    try {
      const boardId = await createBoard({ name: boardName })
      navigate(`/board/${boardId}`)
    } catch (err) {
      setActionError(err?.message || 'Could not create board. Please try again.')
    } finally {
      setIsCreating(false)
    }
  }

  const handleDelete = async (board) => {
    if (!window.confirm(`Delete “${board.name}” and all its tasks?`)) return
    setActionError(null)
    try {
      await deleteBoard(board._id)
    } catch (err) {
      setActionError(err?.message || 'Could not delete board. Please try again.')
    }
  }

  return (
    <main className="min-h-screen bg-surface-subtle text-surface-text">
      <header className="border-b border-surface-border bg-surface-raised">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <div>
            <h1 className="text-2xl font-bold">Your boards</h1>
            <p className="mt-1 text-sm text-surface-text-muted">Keep your projects organized in one place.</p>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <form onSubmit={handleCreate} className="mb-8 flex flex-col gap-3 rounded-card border border-surface-border bg-surface-raised p-4 sm:flex-row">
          <label htmlFor="new-board-name" className="sr-only">New board name</label>
          <input
            id="new-board-name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            maxLength={100}
            placeholder="Name your new board"
            className="min-h-11 min-w-0 flex-1 rounded border border-surface-border-strong bg-surface-subtle px-3 text-surface-text placeholder:text-surface-text-subtle focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          />
          <button
            type="submit"
            disabled={!name.trim() || isCreating}
            className="min-h-11 rounded-lg bg-primary px-5 py-2 font-medium text-white transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface-subtle disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isCreating ? 'Creating…' : 'Create board'}
          </button>
        </form>

        {(actionError || (error && boards.length > 0)) && (
          <p role="alert" className="mb-6 rounded border border-danger-muted-strong bg-danger-muted px-4 py-3 text-danger-text">
            {actionError || error}
          </p>
        )}

        {isLoading ? (
          <p role="status" className="py-12 text-center text-surface-text-muted">Loading boards…</p>
        ) : error ? (
          <div className="rounded-card border border-danger-muted-strong bg-danger-muted px-6 py-10 text-center">
            <p role="alert" className="text-danger-text">{error}</p>
            <button
              type="button"
              onClick={fetchBoards}
              className="mt-4 rounded-lg bg-primary px-4 py-2 font-medium text-white hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              Try again
            </button>
          </div>
        ) : boards.length === 0 ? (
          <div className="rounded-card border border-dashed border-surface-border-strong bg-surface-raised px-6 py-16 text-center">
            <h2 className="text-lg font-semibold">No boards yet</h2>
            <p className="mt-2 text-sm text-surface-text-muted">Create a board above to get started.</p>
          </div>
        ) : (
          <section aria-label="Boards" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {boards.map((board) => (
              <article key={board._id} className="group rounded-card border border-surface-border bg-surface-raised p-5 shadow-card transition-colors hover:border-primary/60">
                <button
                  type="button"
                  onClick={() => navigate(`/board/${board._id}`)}
                  className="block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <h2 className="truncate text-lg font-semibold">{board.name}</h2>
                  <p className="mt-2 min-h-10 line-clamp-2 text-sm text-surface-text-muted">
                    {board.description || 'No description'}
                  </p>
                  <p className="mt-4 text-xs text-surface-text-subtle">
                    {board.taskCount ?? 0} {(board.taskCount ?? 0) === 1 ? 'task' : 'tasks'}
                  </p>
                </button>
                <div className="mt-4 flex justify-end border-t border-surface-border pt-3">
                  <button
                    type="button"
                    onClick={() => handleDelete(board)}
                    aria-label={`Delete ${board.name}`}
                    className="rounded px-2 py-1 text-sm text-surface-text-subtle hover:bg-danger-muted hover:text-danger focus:outline-none focus-visible:ring-2 focus-visible:ring-danger"
                  >
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </section>
        )}
      </div>
    </main>
  )
}

export default HomePage
