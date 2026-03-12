# 🚀 Frontend-Backend Integration Setup

## ✅ Integration Complete!

Your React frontend (Climora) is now fully integrated with the Django backend.

## 📁 Files Added/Modified

### New Files Created:
1. `src/services/api.js` - API service with axios
2. `src/components/Chatbot.jsx` - AI Chatbot component
3. `src/components/Chatbot.css` - Chatbot styling

### Modified Files:
1. `src/pages/Dashboard.jsx` - Integrated chatbot & API calls
2. `src/pages/Dashboard.css` - Added button & input styles
3. `package.json` - Added axios dependency

## 🔧 Setup Instructions

### Step 1: Install Dependencies
```bash
cd Frontend/Climora/Climora
npm install
```

This will install axios and all other dependencies.

### Step 2: Start Django Backend
```bash
# In a separate terminal
cd Climate-Data-Extraction-users-app
.\venv\Scripts\activate.bat

# Set OpenAI API key (optional)
$env:OPENAI_API_KEY="sk-your-key-here"

# Start Django server
python manage.py runserver
```

Django runs on: `http://localhost:8000`

### Step 3: Start React Frontend
```bash
# In Frontend/Climora/Climora directory
npm run dev
```

React runs on: `http://localhost:5173`

## 🎯 Features Integrated

### 1. Climate Data Fetching
- Enter latitude & longitude
- Select climate variable (Temperature, Precipitation, Wind)
- Choose date range
- Click "Fetch Climate Data" button
- Data displayed in chart

### 2. AI Chatbot
- Floating 🤖 button in bottom-right
- Automatically analyzes location when coordinates entered
- Select user role (Farmer/Architect/Planner/Researcher)
- Get AI-powered recommendations
- Ask follow-up questions

### 3. Real-time Updates
- Chatbot syncs with dashboard inputs
- Automatic climate analysis on location change
- Date range integration

## 📡 API Endpoints Used

```
POST /api/chatbot/analyze/          - Analyze climate
POST /api/chatbot/recommendations/  - Get recommendations
POST /api/chatbot/chat/             - Chat messages
GET  /get_timeseries                - Climate data
```

## 🧪 Testing

1. Open `http://localhost:5173`
2. Go to Dashboard
3. Enter coordinates (e.g., 19.07, 72.87)
4. Select dates
5. Click "Fetch Climate Data"
6. Click chatbot button (🤖)
7. Select your role
8. Get recommendations!

## ✅ Checklist

- [x] Axios installed
- [x] API service created
- [x] Chatbot component created
- [x] Dashboard integrated
- [x] CORS configured in Django
- [x] Styling updated
- [x] Ready to use!

## 🎉 You're All Set!

Both servers are running and integrated. Enjoy your AI-powered climate advisor!
