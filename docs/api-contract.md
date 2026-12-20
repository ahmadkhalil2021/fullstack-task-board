# API Contract

## Base URL
```
/api
```

## Standard Response Shapes

### Success (200)
```json
{
  "data": { ... }
}
```

### Created (201)
```json
{
  "data": { ... }
}
```

### Error (4xx, 5xx)
```json
{
  "error": {
    "code": "NOT_FOUND",
    "message": "Human-readable description"
  }
}
```

---

## Boards

### `GET /api/boards`
List all boards for the board directory. Each result includes `name`, `description`, `updatedAt`, and `taskCount` without loading task documents.

**Response 200**
```json
{
  "data": {
    "boards": [
      {
        "_id": "64b2f1a...",
        "name": "My Task Board",
        "description": "",
        "updatedAt": "2026-08-04T...",
        "taskCount": 5
      }
    ]
  }
}
```

---

### `GET /api/boards/:boardId`
Retrieve a board with its tasks populated.

**Response 200**
```json
{
  "data": {
    "board": {
      "_id": "64b2f1a...",
      "name": "My Task Board",
      "description": "",
      "tasks": [
        {
          "_id": "64b2f1b...",
          "name": "Task in Progress",
          "description": "",
          "icon": "⏰",
          "status": "In Progress"
        },
        {
          "_id": "64b2f1c...",
          "name": "Task Completed",
          "description": "",
          "icon": "🏋️",
          "status": "Completed"
        },
        {
          "_id": "64b2f1d...",
          "name": "Task Won't Do",
          "description": "",
          "icon": "☕",
          "status": "Won't do"
        }
      ],
      "createdAt": "2026-08-04T...",
      "updatedAt": "2026-08-04T..."
    }
  }
}
```

**Response 404**
```json
{
  "error": {
    "code": "NOT_FOUND",
    "message": "Board not found"
  }
}
```

---

### `POST /api/boards`
Create a new board with one default task per configured status.

**Request Body**
```json
{
  "name": "My Task Board",
  "description": ""
}
```
All fields optional. Defaults applied if missing.

**Response 201**
```json
{
  "data": {
    "board": {
      "_id": "64b2f1a...",
      "name": "My Task Board",
      "description": "",
      "statuses": ["Backlog", "Ready", "In progress", "In review", "Done"],
      "tasks": [ ... ],
      "createdAt": "2026-08-04T...",
      "updatedAt": "2026-08-04T..."
    }
  }
}
```

**Response 400**
```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Name must be a string"
  }
}
```

---

### `PUT /api/boards/:boardId`
Update board name and/or description.

**Request Body**
```json
{
  "name": "Updated Board Name",
  "description": "Updated description"
}
```
All fields optional. Only provided fields are updated.

**Response 200**
```json
{
  "data": {
    "board": {
      "_id": "64b2f1a...",
      "name": "Updated Board Name",
      "description": "Updated description",
      "tasks": [ ... ],
      "createdAt": "2026-08-04T...",
      "updatedAt": "2026-08-04T..."
    }
  }
}
```

---

### `DELETE /api/boards/:boardId`
Delete a board and all its tasks (cascade).

**Response 200**
```json
{
  "data": {
    "message": "Board deleted"
  }
}
```

---

## Tasks

### `POST /api/tasks`
Create a new task in a board column (used by the "Add new task" button).

**Request Body**
```json
{
  "name": "New Task",
  "description": "",
  "icon": "⏰",
  "status": "Backlog",
  "order": -1,
  "dueDate": "2026-08-30",
  "priority": "high",
  "parentBoardId": "64b2f1a..."
}
```
`parentBoardId` and `status` are required. `name`, `description`, `icon`, `order`, `dueDate`, and `priority` are optional (defaults applied if missing). `status` must be one of the board's `statuses`; `order` must be a number. `dueDate` accepts `YYYY-MM-DD` or an ISO-8601 date-time, or `null`; `priority` must be one of `none`, `low`, `medium`, `high`.

**Response 201**
```json
{
  "data": {
    "task": {
      "_id": "64b2f1e...",
      "name": "New Task",
      "description": "",
      "icon": "⏰",
      "status": "Backlog",
      "order": -1,
      "dueDate": "2026-08-30T00:00:00.000Z",
      "priority": "high",
      "createdAt": "2026-08-04T...",
      "updatedAt": "2026-08-04T..."
    }
  }
}
```

**Response 400**
```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "parentBoardId is required"
  }
}
```
Invalid date/priority values use the messages `dueDate must be a valid ISO date or null` and `priority must be one of: none, low, medium, high`.

Reference: `server/routes/tasks.js`.

---

### `PUT /api/tasks/:taskId`
Update a task's fields.

**Request Body**
```json
{
  "name": "Updated task name",
  "description": "Updated description",
  "icon": "🚀",
  "status": "Completed",
  "dueDate": "2026-09-15",
  "priority": "medium"
}
```
All fields optional. Only provided fields are updated; `dueDate: null` clears the date, while omitting it leaves the current value untouched.

**Response 200**
```json
{
  "data": {
    "task": {
      "_id": "64b2f1b...",
      "name": "Updated task name",
      "description": "Updated description",
      "icon": "🚀",
      "status": "Completed",
      "dueDate": "2026-09-15T00:00:00.000Z",
      "priority": "medium",
      "createdAt": "2026-08-04T...",
      "updatedAt": "2026-08-04T..."
    }
  }
}
```

**Valid `status` values**: any string in the parent board's `statuses` array. The API loads the board, looks up the task, and validates the new `status` against `board.statuses`. If the status is not in the list, returns `400 VALIDATION_ERROR`. Invalid `dueDate`/`priority` values return `dueDate must be a valid ISO date or null` / `priority must be one of: none, low, medium, high`.

---

### `DELETE /api/tasks/:taskId`
Delete a task and remove its reference from the board.

**Response 200**
```json
{
  "data": {
    "message": "Task deleted"
  }
}
```

---

## Error Codes

| Code | HTTP | When |
|------|------|------|
| `NOT_FOUND` | 404 | Board or task doesn't exist |
| `VALIDATION_ERROR` | 400 | Invalid request body (wrong types, missing required) |
| `INVALID_STATUS` | 400 | Task status not in allowed list |
| `INTERNAL_ERROR` | 500 | Unexpected server error |
