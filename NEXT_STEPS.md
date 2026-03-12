# 🚀 NEXT STEPS - Start Your Application

## Current Status
✅ Django Backend is RUNNING on http://127.0.0.1:8000/
⏳ React Frontend needs to be started

## Option 1: Quick Start (Recommended)
Double-click `START_EVERYTHING.bat` in the root folder
- This will start both backend and frontend automatically
- Two terminal windows will open

## Option 2: Manual Start Frontend Only
Since your backend is already running, just start the frontend:

### Open a NEW PowerShell window and run:
```powershell
cd Frontend\Climora\Climora
npm run dev
```

Or double-click: `Frontend/Climora/Climora/START_FRONTEND.bat`

## What Happens Next
1. React dev server starts on http://localhost:5173
2. Open browser to http://localhost:5173
3. You'll see the Climora dashboard with:
   - Map for selecting coordinates
   - Date range inputs
   - Climate data visualization
   - 🤖 Chatbot button (bottom-right corner)

## Using the Integrated Chatbot
1. Click on the map to select a location (sets lat/lon automatically)
2. Select date range
3. Click the 🤖 button in bottom-right corner
4. Select your user type (Farmer/Architect/Planner/Researcher)
5. Ask questions about climate data for that location

## Optional: Enable OpenAI for Better Responses
Set your OpenAI API key in the backend terminal:
```powershell
set OPENAI_API_KEY=your-key-here
```
Then restart the backend.

## Troubleshooting
- If port 5173 is busy, Vite will use 5174
- Make sure both servers are running
- Check browser console for any errors
