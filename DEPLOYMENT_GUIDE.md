# NYAYASETU — Setup & Production Deployment Guide

## Architecture Overview
- **Frontend (`frontend/`):** React 18 + Vite 6 + Tailwind CSS (`dist/` static SPA) — deploy on **Vercel**.
- **Backend (`backend/`):** Python FastAPI + SQLAlchemy + Google OR-Tools + IBM Qiskit QAOA (local simulator) — deploy separately on **Render**, **Railway**, **Fly.io**, or Docker.
- **Database:** SQLite (`backend/nyayasetu.db`) included for immediate local/demo startup with all existing records, or PostgreSQL via `DATABASE_URL`.

> **Honest Limitations:**
> - **Qiskit QAOA** runs on a local `StatevectorSampler` simulator (`QUANTUM_BACKEND_MODE=simulator`); real IBM Quantum hardware requires external IBM credentials and is not claimed.
> - **External Government Registries** (AP EPDS/Ration Card, MeeSeva/Income Cert, UIDAI/UDID, Cross-Scheme Benefit Registry, live hospital API) are not connected; medical certificate number lookup uses the internal synthetic table `synthetic_medical_certificates`.
> - **Waterbody Potential module** does not exist anywhere in this codebase or prior project archives.

---

## 1. Local Development

### Backend
```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
copy .env.example .env
uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload
```
- Health check: `http://127.0.0.1:8000/health`
- DB connectivity check: `http://127.0.0.1:8000/api/connection-test`

### Frontend
```powershell
cd frontend
npm install
npm run dev -- --host 127.0.0.1 --port 5173
```
- Open: `http://127.0.0.1:5173/`
- Backend connectivity UI: `http://127.0.0.1:5173/backend-test`

### Demo Credentials
- **Demo Government Officer:** `EMP-WGD-ADM-001` / `Admin@123` *(or one-click button on `/login/officer`)*
- **Demo Registered Citizen:** `citizen.demo@nyayasetu.in` (`PER-WG-00001` / `WG-FAM-0001`) / `Citizen@123` *(or one-click button on `/login/citizen`)*

---

## 2. Production Deployment

### Step A — Deploy Backend (`backend/`) on Render (or Railway / Fly.io)
1. Push this extracted project to a GitHub repository.
2. On **Render**, choose **New → Blueprint** (uses `render.yaml`) or **New Web Service** with:
   - **Root Directory:** `backend`
   - **Build Command:** `pip install --no-cache-dir -r requirements.txt`
   - **Start Command:** `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
   - **Health Check Path:** `/health`
3. Configure Environment Variables (see `backend/.env.example`):
   - `APP_ENV=production`
   - `DATABASE_URL` *(set to managed PostgreSQL URI for persistent production data, e.g., `postgresql+psycopg2://USER:PASS@HOST:5432/nyayasetu`)*
   - `JWT_SECRET_KEY` *(strong 64-character random string)*
   - `CORS_ORIGINS` *(include your Vercel domain, e.g., `https://your-app.vercel.app`)*
   - `QUANTUM_BACKEND_MODE=simulator`
   - `QISKIT_MAX_QUBITS=8`
   - Optional: `GEMINI_API_KEY` / `OPENAI_API_KEY` (leave blank to use the built-in bilingual NayanaBot engine)

### Step B — Deploy Frontend (`frontend/`) on Vercel
1. On **Vercel**, import the same GitHub repository.
2. Root `vercel.json` builds `frontend/` automatically (`npm --prefix frontend install`, `npm --prefix frontend run build`, output `frontend/dist`).
   - *Alternatively*, set **Root Directory** to `frontend` (uses `frontend/vercel.json`).
3. Add Environment Variable in Vercel Project Settings:
   - `VITE_API_BASE_URL=https://YOUR-BACKEND-DOMAIN/api`
4. Deploy. Deep-link routes (`/officer/quantum`, `/citizen/applications`, etc.) are handled by the SPA rewrite rule in `vercel.json`.
5. Update `CORS_ORIGINS` on your backend to include the live Vercel URL and redeploy the backend if needed.

### Step C — Verify Production
1. Visit `https://YOUR-APP.vercel.app/backend-test` and confirm **Frontend**, **Python Backend**, **Database**, and **API Communication** all show **Connected**.
2. Test Demo Officer login, Demo Citizen login, Family Registration (including skipping optional Ration Card), OR-Tools Optimizer, and Qiskit QAOA (Simulator).

---

## 3. External Credentials (Optional / Not Bundled)
- `DATABASE_URL` (PostgreSQL connection string if moving off local SQLite)
- `JWT_SECRET_KEY` (generate freshly for production)
- `GEMINI_API_KEY` or `OPENAI_API_KEY` (optional LLM backend for NayanaBot)
- Government registry APIs (AP EPDS, MeeSeva, UIDAI, UDID, hospital API) — require official government authorization/credentials (not publicly available).
