// api.js — Thin wrapper around fetch for the backend API
// All API calls go through this module. Components should call the Zustand
// store actions, not this directly — keeps fetch details out of the UI.

// Normalize trailing slashes so VITE_API_URL=http://x/ doesn't yield http://x//api/...
const API_BASE = (import.meta.env.VITE_API_URL || '/api').replace(/\/+$/, '')

// Helper that throws a typed error when the response is not OK
const request = async (path, options = {}) => {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })
  if (!res.ok) {
    const body = await res.json().catch(() => ({}))
    const message = body.error?.message || `Request failed: ${res.status}`
    const error = new Error(message)
    error.code = body.error?.code || 'UNKNOWN'
    throw error
  }
  return res.json()
}

export const fetchBoard = (boardId) =>
  request(`/boards/${boardId}`).then((res) => res.data.board)

export const fetchBoards = () =>
  request('/boards').then((res) => res.data.boards)

export const createBoard = (data) =>
  request('/boards', { method: 'POST', body: JSON.stringify(data) })
    .then((res) => res.data.board)

export const updateBoard = (boardId, data) =>
  request(`/boards/${boardId}`, { method: 'PUT', body: JSON.stringify(data) })
    .then((res) => res.data.board)

export const deleteBoard = (boardId) =>
  request(`/boards/${boardId}`, { method: 'DELETE' }).then((res) => res.data)

/**
 * Update a task. `data` may contain any of:
 * name, description, icon, status (board status name),
 * dueDate (ISO date string or null to clear), priority ('none'|'low'|'medium'|'high').
 */
export const updateTask = (taskId, data) =>
  request(`/tasks/${taskId}`, { method: 'PUT', body: JSON.stringify(data) })
    .then((res) => res.data.task)

export const updateTaskOrder = (taskId, order) =>
  request(`/tasks/${taskId}/order`, { method: 'PUT', body: JSON.stringify({ order }) })
    .then((res) => res.data.task)

export const deleteTask = (taskId) =>
  request(`/tasks/${taskId}`, { method: 'DELETE' })
    .then((res) => res.data)

/**
 * Create a task. Required: status, parentBoardId.
 * Optional: name, description, icon, order,
 * dueDate (ISO date string or null), priority ('none'|'low'|'medium'|'high').
 */
export const createTask = (data) =>
  request('/tasks', { method: 'POST', body: JSON.stringify(data) })
    .then((res) => res.data.task)

export const fetchActivity = (boardId, { limit = 50, before } = {}) => {
  const params = new URLSearchParams()
  params.set('limit', String(limit))
  if (before) params.set('before', before)
  return request(`/boards/${boardId}/activity?${params.toString()}`)
    .then((res) => res.data)
}
