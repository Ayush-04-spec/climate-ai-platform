@echo off
echo ============================================================
echo Starting Climate Advisor AI - Frontend + Backend
echo ============================================================
echo.

echo Starting Django Backend...
start cmd /k "cd Climate-Data-Extraction-users-app\Climate-Data-Extraction-users-app && .\venv\Scripts\activate.bat && python manage.py runserver"

timeout /t 3 /nobreak > nul

echo Starting React Frontend...
start cmd /k "cd Frontend\Climora\Climora && npm run dev"

echo.
echo ============================================================
echo Both servers are starting!
echo ============================================================
echo.
echo Django Backend: http://localhost:8000
echo React Frontend: http://localhost:5173
echo.
echo Press any key to exit this window...
pause > nul
