# fullstack-task-board — Projekt-Status (Session-Handoff)

> **Stand: 2026-12-20.** `main` enthält die gemergten PRs #35, #40 und #42. Issue #11 ist das letzte offene Produkt-Issue. Issue #43 erfasst diese Dokument-Synchronisierung.

## Was in DIESER Session dazugekommen ist

- **Entwicklungsumgebung aufgesetzt**
  - Node.js/npm waren auf dem System nicht installiert → nvm + Node v24.21.0 + npm v11.19.0 installiert.
  - Projekt-Dependencies via `npm install` installiert.
  - `client/package.json`: fehlende `react-router-dom` und `zustand` ergänzt (Code importierte sie, aber sie waren nicht gelistet).
- **Dev-Server gestartet**
  - Läuft in einer `screen`-Session namens `fullstack-task-board`.
  - Client: `http://localhost:5173`
  - Server: `http://localhost:5001`
  - MongoDB startet automatisch im Speicher.

## Historische Features (für Kontext)

In chronologischer Reihenfolge (Issues 1 → 21):

- **Issues #1–#7** — Grundgerüst: Vite + Express monorepo, MongoDB/Mongoose, React Router, Zustand, Tailwind, optimistische Updates.
- **Issue #8 — Add new task** (PR #16, `7426847`)
- **Issue #9 — Auto-create board on first visit** (PR #15, `0688eab`)
- **Issue #10 — Connect frontend to backend** (PR #18, `8b8058a`)
- **Issue #12 — Light/dark theme** (PR #17, `5cffb68`)
- **Issue #13 — Manage board statuses** (PR #20, `37da4d3`)
- **Issue #14 — Polish UI** (PR #19, `a86b965`)
- **Issue #21 — Activity feed** (PR #22, `eca8f54`) — gemergt.

## Aktueller Status

```
$ npm run test --workspace=client
 Test Files  20 passed (20)
      Tests  216 passed (216)

$ npm run test --workspace=server
ℹ tests 63
ℹ pass 63
ℹ fail 0

$ npm run lint --workspace=client
exit code: 0, no warnings

$ npm run build
exit code: 0
```

## GitHub-Issue-Status

| Aufgabe | Status |
|---------|--------|
| [Issue #23: StatusManager- und ActivityFeed-UI-Polish](https://github.com/ahmadkhalil2021/fullstack-task-board/issues/23) | Geschlossen |
| [Issue #24: Design-Tokens und gemeinsame UI-Bausteine](https://github.com/ahmadkhalil2021/fullstack-task-board/issues/24) | Geschlossen |
| Mehr-Board-Übersicht: [Issue #39](https://github.com/ahmadkhalil2021/fullstack-task-board/issues/39) | Erledigt — PR #40 gemergt |
| Board-Löschdialog: [Issue #41](https://github.com/ahmadkhalil2021/fullstack-task-board/issues/41) | Erledigt — PR #42 gemergt |
| [Issue #11: Vercel-Deployment vorbereiten](https://github.com/ahmadkhalil2021/fullstack-task-board/issues/11) | Offen — letzter Projektschritt |

## Was als Nächstes ansteht

| Issue | Task | Status |
|-------|------|--------|
| #11 | Vercel-Deployment vorbereiten und live testen | Offen — zuletzt erledigen |

## Weiterarbeiten

### 1. Dev-Server

Läuft bereits in einer `screen`-Session:

```bash
# Logs ansehen
cat /tmp/opencode/fullstack-task-board-dev.log

# In die Session einhängen
screen -r fullstack-task-board

# Abkoppeln
# → Ctrl+A, dann D

# Stoppen
screen -S fullstack-task-board -X quit
```

### 2. Browser URLs

- Home: `http://localhost:5173/` — zeigt die Board-Übersicht; dort lassen sich Boards erstellen, öffnen und löschen.
- Direktes Board: `http://localhost:5173/board/<id>`.

### 3. Test-Commands

```bash
export NVM_DIR="$HOME/.nvm" && [ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"
npm test                    # beide Workspaces
npm run test --workspace=client
npm run test --workspace=server
npm run lint --workspace=client
```

### 4. Wichtige Files

- `AGENTS.md` — Projekt-Conventions (MUST READ)
- `docs/adr/` — 8 Architektur-Entscheidungen
- `docs/implementation-plans/` — bilingual Pläne pro Issue
- `client/src/store/useBoardStore.js` — Single source of truth
- `server/routes/` — REST Endpoints

### Env-Var Quick-Reference

| Variable | Where | Purpose |
|----------|-------|---------|
| `MONGODB_URI` | `server/.env` | MongoDB Connection String (lokal im Speicher, wenn leer) |
| `VITE_API_URL` | `client/.env` | API Base URL (default `/api`) |
| `PORT` | server | Server-Port (default 5001) |

⚠ **NEVER put actual values in this file.** Values live in `.env.local` (gitignored).

---

*Erledigt (historisch):*
- Issues #1–#7 (Grundgerüst)
- Issues #8, #9, #10, #12, #13, #14, #21
