# fullstack-task-board — Projekt-Status (Session-Handoff)

> **Stand: 2026-12-20.** Lint: Exit 0 ohne Warnungen. Build: Exit 0. Tests: 275/275 bestanden.
> `main` enthält PR #35. Der lokale Mehr-Board-Commit `9fc84b2` ist noch nicht gemergt.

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
      Tests  214 passed (214)

$ npm run test --workspace=server
ℹ tests 61
ℹ pass 61
ℹ fail 0

$ npm run lint --workspace=client
exit code: 0, no warnings

$ npm run build
exit code: 0
```

## Offene Aufgaben

| Aufgabe | Status |
|---------|--------|
| Mehr-Board-Änderungen aus lokalem Commit `9fc84b2` prüfen und in einem eigenen Issue/PR einreichen | Lokal; noch nicht in `main` |
| API-Netzwerkfehler vereinheitlichen; vor Umsetzung eigenes Issue und PR anlegen | Offen |
| Doppelte API-Mocks in den Client-Tests zusammenführen; vor Umsetzung eigenes Issue und PR anlegen | Offen |
| [Issue #11: Vercel-Deployment vorbereiten](https://github.com/ahmadkhalil2021/fullstack-task-board/issues/11) | Offen, im Backlog; letzter Projektschritt |

## Was als Nächstes ansteht (priorisiert)

| Prio | Task | Aufwand |
|------|------|---------|
| 1 | Mehr-Board-Commit prüfen; eigenen Issue und PR anlegen, danach Board-Erstellen, Öffnen und Löschen im Browser prüfen | Small |
| 2 | API-Netzwerkfehler vereinheitlichen; Issue und PR vor Umsetzung anlegen | Small |
| 3 | Doppelte API-Mocks zusammenführen; Issue und PR vor Umsetzung anlegen | Small |
| 4 | Issue #11: Vercel-Deployment planen; vor Umsetzung einen eigenen PR anlegen. Als letzter Projektschritt. | Medium |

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

- Home: `http://localhost:5173/` — erstellt automatisch ein Board und leitet weiter.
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
