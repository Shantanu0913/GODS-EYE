# GOD'S EYE

GOD'S EYE is a modular AI-powered multi-camera visual intelligence prototype. It combines real
video processing foundations with clearly-labelled demonstration data. The synthetic identity
module never performs real biometric identification.

## Technology

- Backend: Python 3.12, FastAPI, OpenCV, SQLAlchemy
- Frontend: React 18, Vite, Tailwind CSS, Recharts, Leaflet, Lucide React
- Planned AI: Ultralytics YOLO and ByteTrack
- Database: PostgreSQL (Phase 1 demo APIs use in-memory seed data)

## Phase 1 checklist

- [x] Project structure
- [x] FastAPI health and demo-data APIs
- [x] React/Vite application
- [x] Futuristic command-centre layout
- [x] Working sidebar navigation
- [x] Overview metrics and demo charts
- [x] Live camera page with demo camera cards
- [x] Placeholder pages for later phases
- [ ] Real PostgreSQL persistence
- [ ] Video upload and OpenCV processing
- [ ] YOLO inference and tracking

## Quick start

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

In a second terminal:

```powershell
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`. The API documentation is at `http://localhost:8000/docs`.

## Phase boundaries

- Phase 1 provides the working dashboard shell and demo REST APIs.
- Live detection, tracking, uploads and real camera reconnection are pending later phases.
- Values described as demo or synthetic are never presented as real observations.

