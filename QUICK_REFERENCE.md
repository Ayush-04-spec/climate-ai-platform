# ⚡ Quick Reference Card

## 🚀 Start Everything

```bash
# Double-click this file:
START_BOTH_SERVERS.bat

# Or manually:
# Terminal 1: cd Climate-Data-Extraction-users-app\Climate-Data-Extraction-users-app && .\venv\Scripts\activate.bat && python manage.py runserver
# Terminal 2: cd Frontend\Climora\Climora && npm run dev
```

## 🌐 URLs

| Service | URL |
|---------|-----|
| Frontend | http://localhost:5173 |
| Backend | http://localhost:8000 |
| Admin | http://localhost:8000/admin |

## 📡 API Endpoints

### Chatbot
```
POST /api/chatbot/analyze/          - Analyze location
POST /api/chatbot/recommendations/  - Get recommendations
POST /api/chatbot/chat/             - Send message
GET  /api/chatbot/history/<id>/     - Chat history
GET  /api/chatbot/analyses/         - User analyses
```

### Climate Data
```
GET /get_timeseries    - Time series data
GET /download_csv      - Download CSV
```

## 🎯 Quick Test

1. Open http://localhost:5173
2. Go to Dashboard
3. Enter: Lat `19.07`, Lon `72.87`
4. Click "Fetch Climate Data"
5. Click 🤖 button
6. Select "Farmer"
7. Get recommendations!

## 📁 Key Files

### Frontend
```
src/services/api.js           - API service
src/components/Chatbot.jsx    - Chatbot component
src/pages/Dashboard.jsx       - Main dashboard
```

### Backend
```
chatbot/views.py              - API endpoints
chatbot/llm_service_enhanced.py - OpenAI integration
chatbot/rule_engine.py        - Fallback system
climate_project/settings.py  - CORS config
```

## 🔧 Common Commands

### Frontend
```bash
cd Frontend/Climora/Climora
npm install          # Install dependencies
npm run dev          # Start dev server
npm run build        # Build for production
```

### Backend
```bash
cd Climate-Data-Extraction-users-app/Climate-Data-Extraction-users-app
.\venv\Scripts\activate.bat
python manage.py runserver        # Start server
python manage.py migrate          # Run migrations
python manage.py createsuperuser  # Create admin
python manage.py test chatbot     # Run tests
```

## 🐛 Quick Fixes

### CORS Error
```bash
# Check Django is running on port 8000
# Clear browser cache
# Restart both servers
```

### Chatbot Not Working
```bash
# Set API key: $env:OPENAI_API_KEY="sk-..."
# Or it will use rule-based fallback
```

### Module Not Found
```bash
cd Frontend/Climora/Climora
npm install
```

## 🎨 Customization

### Change API URL
```javascript
// src/services/api.js
const API_BASE_URL = 'http://your-backend-url';
```

### Change Colors
```css
/* src/components/Chatbot.css */
background: linear-gradient(135deg, #YOUR_COLOR_1, #YOUR_COLOR_2);
```

## 📊 Example API Call

```javascript
import { chatbotAPI } from './services/api';

// Analyze location
const response = await chatbotAPI.analyzeLocation({
  latitude: 19.07,
  longitude: 72.87,
  start_date: '2000-01-01',
  end_date: '2020-12-31'
});

console.log(response.data);
```

## ✅ Health Check

```bash
# Backend
curl http://localhost:8000/api/chatbot/analyses/

# Frontend
# Open http://localhost:5173 in browser
```

## 📚 Documentation

- `README.md` - Main documentation
- `INTEGRATION_COMPLETE.txt` - Integration guide
- `WHAT_WAS_INTEGRATED.md` - Visual guide
- `Frontend/Climora/Climora/SETUP.md` - Frontend setup

## 🎓 User Types

| Type | Icon | Focus |
|------|------|-------|
| Farmer | 🌾 | Crops, irrigation, farming |
| Architect | 🏗️ | Building design, materials |
| Planner | 🏙️ | Urban planning, infrastructure |
| Researcher | 🔬 | Climate trends, analysis |

## 🔐 Environment Variables

```bash
# Backend
OPENAI_API_KEY=sk-your-key-here
DJANGO_SECRET_KEY=your-secret
DJANGO_DEBUG=True
```

## 📦 Dependencies

### Frontend
- react, react-dom, react-router-dom
- axios ← NEW
- vite

### Backend
- Django, django-cors-headers ← NEW
- requests, openai
- xarray, pandas, numpy

## 🎉 Success Indicators

✅ Django: "Starting development server at http://127.0.0.1:8000/"
✅ React: "Local: http://localhost:5173/"
✅ No CORS errors in console
✅ Chatbot responds
✅ Data loads in chart

---

**Need help? Check `INTEGRATION_COMPLETE.txt`**
