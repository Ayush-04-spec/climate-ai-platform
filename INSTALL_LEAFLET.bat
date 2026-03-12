@echo off
echo ============================================================
echo Installing Leaflet Map Dependencies
echo ============================================================
echo.

cd Frontend\Climora\Climora

echo Installing leaflet and react-leaflet...
call npm install

echo.
echo ============================================================
echo Installation Complete!
echo ============================================================
echo.
echo Now restart the frontend server:
echo npm run dev
echo.
echo Then open: http://localhost:5173
echo.
pause
