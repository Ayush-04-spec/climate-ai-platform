@echo off
echo ============================================================
echo Starting React Frontend Server
echo ============================================================
echo.

cd "Frontend\Climora\Climora"

echo Installing dependencies...
call npm install

echo.
echo ============================================================
echo Starting React Dev Server on http://localhost:5173
echo ============================================================
echo.
echo Press Ctrl+C to stop the server
echo.

npm run dev
pause
