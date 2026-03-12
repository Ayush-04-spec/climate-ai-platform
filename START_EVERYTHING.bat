@echo off
echo ============================================================
echo Starting Full Climate Data Application
echo ============================================================
echo.
echo This will start:
echo 1. Django Backend (http://localhost:8000)
echo 2. React Frontend (http://localhost:5173)
echo.
echo Two terminal windows will open.
echo Close them to stop the servers.
echo ============================================================
echo.

REM Start Django Backend
start "Django Backend" cmd /k "cd Climate-Data-Extraction-users-app\Climate-Data-Extraction-users-app && FIX_AND_START.bat"

REM Wait 5 seconds for backend to start
timeout /t 5 /nobreak

REM Start React Frontend
start "React Frontend" cmd /k "cd Frontend\Climora\Climora && npm run dev"

echo.
echo ============================================================
echo Both servers are starting...
echo.
echo Django Backend: http://localhost:8000
echo React Frontend: http://localhost:5173
echo.
echo Access the application at: http://localhost:5173
echo ============================================================
pause
