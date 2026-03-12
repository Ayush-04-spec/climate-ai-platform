@echo off
echo ============================================================
echo Starting React Frontend - Climate Advisor AI
echo ============================================================
echo.

REM Get the directory where this script is located
set SCRIPT_DIR=%~dp0

REM Navigate to frontend directory
cd "%SCRIPT_DIR%Frontend\Climora\Climora"

echo Current directory: %CD%
echo.
echo Installing dependencies (first time only)...
call npm install

echo.
echo ============================================================
echo Starting Vite Dev Server
echo ============================================================
echo.
echo Frontend will be available at: http://localhost:5173
echo Backend is running at: http://127.0.0.1:8000
echo.
echo Press Ctrl+C to stop
echo.

npm run dev
pause
