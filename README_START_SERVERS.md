# 🚀 Climate Advisor AI - Quick Start Guide

## Current Status

✅ **Django Backend**: RUNNING on http://127.0.0.1:8000/  
⏳ **React Frontend**: Ready to start

---

## Start Frontend Server (Choose ONE method)

### Method 1: From Root Directory (EASIEST)
```powershell
cd ..\..
.\START_FRONTEND_FROM_ROOT.bat
```

### Method 2: Using START_FRONTEND_NOW.bat
```powershell
.\START_FRONTEND_NOW.bat
```

### Method 3: Navigate with Quotes
```powershell
cd "Frontend\Climora\Climora"
npm install
npm run dev
```

---

## What Happens Next

1. npm installs dependencies (1-2 minutes first time)
2. Vite dev server starts
3. You'll see: `Local: http://localhost:5173/`
4. Open browser to http://localhost:5173

---

## Testing the Integration

Once both servers are running:

1. **Open**: http://localhost:5173
2. **Enter coordinates**: 
   - Latitude: 40.7128
   - Longitude: -74.0060
3. **Select date range**
4. **Click**: "Fetch Climate Data"
5. **Click**: Chatbot icon (🤖) in bottom right
6. **Ask questions**:
   - "What's the temperature trend?"
   - "Is there flood risk?"
   - "What crops should I plant?"

---

## Both Servers Must Be Running

| Server | URL | Status |
|--------|-----|--------|
| Django Backend | http://127.0.0.1:8000/ | ✅ Running |
| React Frontend | http://localhost:5173 | ⏳ Start now |

---

## Troubleshooting

**"npm not found"**
- Install Node.js from https://nodejs.org/
- Restart PowerShell

**"Port already in use"**
- Close other dev servers
- Vite will use next available port

**Path with spaces error**
- Use quotes: `cd "path with spaces"`
- Or use the provided .bat scripts

---

## Files Created for You

- `START_FRONTEND_FROM_ROOT.bat` - Start from root
- `START_FRONTEND_NOW.bat` - Start from anywhere
- `START_FRONTEND_SIMPLE.ps1` - PowerShell version
- `HOW_TO_START.txt` - Detailed instructions
- `COPY_PASTE_THIS_COMMAND.txt` - Quick commands
- `INTEGRATION_STATUS.txt` - Full status report
