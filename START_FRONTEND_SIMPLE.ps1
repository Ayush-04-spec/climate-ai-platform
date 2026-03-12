# PowerShell script to start React Frontend
Write-Host "============================================================" -ForegroundColor Cyan
Write-Host "Starting React Frontend Server" -ForegroundColor Cyan
Write-Host "============================================================" -ForegroundColor Cyan
Write-Host ""

# Navigate to frontend directory
Set-Location "Frontend\Climora\Climora"

Write-Host "Installing dependencies..." -ForegroundColor Yellow
npm install

Write-Host ""
Write-Host "============================================================" -ForegroundColor Cyan
Write-Host "Starting React Dev Server on http://localhost:5173" -ForegroundColor Green
Write-Host "============================================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Press Ctrl+C to stop the server" -ForegroundColor Yellow
Write-Host ""

npm run dev
