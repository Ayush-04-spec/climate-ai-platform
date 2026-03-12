# 🎯 FINAL INSTRUCTIONS - Start Your Application

## ⚠️ CRITICAL: Backend Must Be Restarted

I just added CORS configuration to Django. You MUST restart your backend:

### Step 1: Restart Django Backend
1. Go to your backend terminal (where Django is running)
2. Press `Ctrl+C` to stop it
3. Run: `.\FIX_AND_START.bat`
4. Wait for "Starting development server at http://127.0.0.1:8000/"

### Step 2: Start React Frontend
Open a NEW PowerShell window and run:
```powershell
cd Frontend\Climora\Climora
npm run dev
```

Or simply double-click: `Frontend/Climora/Climora/START_FRONTEND.bat`

---

## 🚀 Quick Start (Alternative)

Just double-click `START_EVERYTHING.bat` in the root folder
- This will start both servers automatically
- Two terminal windows will open

---

## ✅ What You'll See

1. Django Backend: http://127.0.0.1:8000/
2. React Frontend: http://localhost:5173

Open your browser to http://localhost:5173

---

## 🎮 How to Use the Application

1. **Enter Coordinates**: Type latitude and longitude in the input fields
2. **Select Date Range**: Choose start and end dates
3. **Select Variable**: Choose Temperature, Precipitation, or Wind Speed
4. **Click "Fetch Climate Data"**: This will load the data and update the chart

5. **Open AI Chatbot**: Click the 🤖 button in the bottom-right corner
6. **Select User Type**: Choose Farmer, Architect, Planner, or Researcher
7. **Ask Questions**: Type questions about climate data for your location
   - Example: "What are the climate risks for this location?"
   - Example: "What crops should I plant here?"
   - Example: "How should I design buildings for this climate?"

---

## 🔑 Optional: Enable OpenAI for Better Responses

The chatbot works without OpenAI (uses rule-based system), but for enhanced responses:

1. Get an OpenAI API key from https://platform.openai.com/api-keys
2. In your backend terminal, before starting, run:
   ```powershell
   $env:OPENAI_API_KEY="your-key-here"
   ```
3. Then start the backend

---

## 📋 What Was Integrated

✅ Django Backend with AI Chatbot API
✅ React Frontend with Chatbot Component
✅ CORS Configuration for cross-origin requests
✅ Climate Data API integration
✅ Automatic coordinate passing from dashboard to chatbot
✅ Date range synchronization
✅ User type selection (Farmer/Architect/Planner/Researcher)
✅ Real-time chat interface
✅ Risk assessment (Flood, Heat, Wind)
✅ Location-based recommendations

---

## 🐛 Troubleshooting

**Frontend won't start:**
- Make sure you're in the correct directory: `Frontend/Climora/Climora`
- Run `npm install` first if needed

**Backend errors:**
- Make sure virtual environment is activated
- Run `pip install django-cors-headers` if needed

**Chatbot not responding:**
- Check browser console (F12) for errors
- Make sure both servers are running
- Verify CORS is configured (I just added it)

**Port already in use:**
- Frontend: Vite will automatically use port 5174 if 5173 is busy
- Backend: Change port in manage.py or kill the process using port 8000

---

## 📁 Important Files

- `START_EVERYTHING.bat` - Start both servers
- `Frontend/Climora/Climora/START_FRONTEND.bat` - Start frontend only
- `Climate-Data-Extraction-users-app/.../FIX_AND_START.bat` - Start backend only
- `Frontend/Climora/Climora/src/components/Chatbot.jsx` - Chatbot component
- `Frontend/Climora/Climora/src/services/api.js` - API service
- `Climate-Data-Extraction-users-app/.../chatbot/views.py` - Backend API
- `Climate-Data-Extraction-users-app/.../climate_project/settings.py` - Django settings

---

🎉 Everything is ready! Just restart the backend and start the frontend.
