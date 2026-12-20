# Route Design

## Route Table

| Path | Component | Purpose |
|------|-----------|---------|
| `/` | `HomePage` | Lists boards; creates, opens, and deletes boards |
| `/board/:boardId` | `BoardPage` | Main board view |

## Route Flow

```
User visits "/"
       │
       ▼
  HomePage mounts
       │
       ▼
  GET /api/boards (list board summaries)
       │
       ├── Select a board → navigate("/board/:boardId")
       └── Create a board → POST /api/boards → open new board
```

### Direct visit to `/board/:boardId`
```
User visits "/board/abc123"
       │
       ▼
  BoardPage mounts
       │
       ▼
  GET /api/boards/abc123
       │
       ├── Success → render board
       └── 404 → show "Board not found" + link to create new
```

## Implementation Notes

- Use `react-router-dom` v6 with `createBrowserRouter`
- `HomePage` uses Zustand actions for board list and mutations
- `BoardPage` uses `useParams()` for `boardId`
- No nested routes — flat structure
- No layout routes — each page is self-contained
