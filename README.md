# GOD'S EYE

GOD'S EYE is a Phase 1 command-centre prototype for an authorized, multi-camera visual analytics
system. It currently provides a React dashboard connected to a FastAPI service with clearly
labelled demonstration inventory and metrics. The camera cards are **not live video feeds**.

The application does not identify real people. Synthetic identities, video processing, object
detection, and tracking are not implemented in this phase.

## Implemented in Phase 1

- Dark responsive command-centre UI with working navigation to all nine sidebar destinations.
- Overview dashboard populated from the backend API.
- Simulated camera inventory and explicitly-labelled demo camera previews.
- Simulated object counts, activity chart, detection chart, events, and host-performance values.
- Live backend availability indicator with retry and user-visible API errors.
- FastAPI health, cameras, events, and overview analytics endpoints.
- Consistent JSON response envelope and configured CORS for local Vite origins.
- Backend API tests.

## Planned / not implemented

- PostgreSQL persistence (no database connection or schema is used in this phase).
- Camera creation, editing, stream connection, playback, or processing controls.
- Video upload and OpenCV processing.
- YOLO inference, ByteTrack, movement analytics, and event generation.
- Synthetic identity demonstration records and timelines.
- Interactive camera map, report export, and real operational analytics.
- Search and notifications; these controls are visibly marked as planned.

All seed camera states and coordinates are demonstration values. The health endpoint's
`data.status` reflects the real API response; CPU, GPU, FPS, and inference values are simulated
and listed in `meta.simulated_fields`.

## Technology

- Backend: Python 3.12, FastAPI, Pydantic Settings, Uvicorn
- Frontend: Node.js LTS, React 18, Vite 6, Tailwind CSS 4, Recharts, Lucide React
- Testing: pytest, FastAPI TestClient/httpx
- PostgreSQL, SQLAlchemy, OpenCV, Ultralytics YOLO, ByteTrack, and Leaflet are planned
  technologies, not active Phase 1 integrations.

## Prerequisites

- Windows 10/11 with PowerShell
- Python 3.12+
- Node.js LTS and npm
- VS Code (recommended)

No PostgreSQL server or AI model weights are required for Phase 1.

## Run in VS Code

Open the project folder in VS Code. Use two integrated PowerShell terminals, one for each server.

### Backend terminal

```powershell
Set-Location .\backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
Copy-Item .env.example .env
python -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

If PowerShell blocks environment activation, either allow it for the current terminal with
`Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass`, then activate, or run the venv
interpreter directly:

```powershell
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

### Frontend terminal

```powershell
Set-Location .\frontend
npm install
npm run dev
```

Open `http://localhost:5173`. The Vite client calls `http://localhost:8000/api/v1` by default.
To use a different backend URL, create `frontend/.env.local` with:

```dotenv
VITE_API_URL=http://localhost:8000/api/v1
```

For a different browser origin, add that exact origin to `ALLOWED_ORIGINS` in `backend/.env`
(comma-separated; no path component), then restart FastAPI.

## Tests and build

Run backend tests from the `backend` directory:

```powershell
.\.venv\Scripts\python.exe -m pytest -q
```

Build the frontend from the `frontend` directory:

```powershell
npm run build
```

## API endpoints

Base URL: `http://localhost:8000/api/v1`

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/health` | Live API availability plus simulated system metrics |
| GET | `/cameras` | Demo camera inventory |
| GET | `/cameras/{camera_id}` | One demo camera; unknown IDs return HTTP 404 |
| GET | `/events` | Demo event list |
| GET | `/analytics/overview` | Demo metrics and chart series |

Successful responses use:

```json
{
  "data": {},
  "meta": {
    "demo": true,
    "simulated_fields": []
  }
}
```

Error responses use `data: null`, the same `meta` shape, and an `error` object containing a
status code and message. Health reports `meta.demo: false` because the API response itself is
live; simulated host values are identified individually in `meta.simulated_fields`.

## Known limitations

- API data is held in static in-memory seed values and resets with application restarts.
- Demo camera statuses do not indicate real camera connectivity.
- Camera preview cards are visual placeholders labelled `DEMO FEED · NO VIDEO`.
- The host-performance values are not measured from the machine.
- API connection status confirms only that the health endpoint responds; it does not claim
  database, camera, or AI processing availability.
- No biometric identification, real-person cross-camera identity matching, or real-person
  movement history is implemented.
