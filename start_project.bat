@echo off
echo =======================================
echo   NeuroScan - Local Launch Script
echo =======================================

:: 1. Start Backend in new window
echo Starting FastAPI Backend (Port 8000)...
start cmd /k "cd backend && python main.py"

:: 2. Start Frontend in new window
echo Starting Next.js Frontend (Port 3000)...
start cmd /k "npm run dev"

echo =======================================
echo Both Backend and Frontend are launching!
echo Backend:  http://localhost:8000
echo Frontend: http://localhost:3000
echo =======================================
pause
