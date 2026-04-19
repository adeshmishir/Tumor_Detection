@echo off
echo =======================================
echo   NeuroGuard AI - Local Launch Script
echo =======================================

:: 1. Start Backend in new window
echo Starting FastAPI Backend (Port 8000)...
start cmd /k "cd backend && pip install -r requirements.txt && python main.py"

:: 2. Start Frontend in new window
echo Starting Vite Frontend (Port 5173)...
start cmd /k "npm install && npm run dev"

echo =======================================
echo Both Backend and Frontend are launching!
echo Backend:  http://localhost:8000
echo Frontend: http://localhost:5173
echo =======================================
pause
