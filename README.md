# 🌍 Climate Advisor AI - Full Stack Application

A production-ready climate data analysis platform with AI-powered recommendations.

## 🎯 Features

- **Climate Data Extraction** from NetCDF datasets
- **Interactive Dashboard** with real-time data visualization
- **AI-Powered Chatbot** with OpenAI GPT-3.5-turbo
- **Rule-Based Fallback** for 100% uptime
- **4 User Types**: Farmer, Architect, Urban Planner, Researcher
- **Risk Assessment**: Flood, Heat, and Wind risk analysis
- **Location Identification** from coordinates
- **Time Series Visualization**
- **CSV Data Export**

## 🏗️ Architecture

```
Frontend (React + Vite)
    ↓
API Layer (Axios)
    ↓
Backend (Django + REST)
    ↓
AI Services (OpenAI + Rule Engine)
    ↓
Data Layer (PostgreSQL + NetCDF)
```

## 🚀 Quick Start

### Option 1: Automated (Recommended)
```bash
# Double-click this file:
START_BOTH_SERVERS.bat
```

### Option 2: Manual

**Terminal 1 - Backend:**
```bash
cd Climate-Data-Extraction-users-app\Climate-Data-Extraction-users-app
.\venv\Scripts\activate.bat
python manage.py runserver
```

**Terminal 2 - Frontend:**
```bash
cd Frontend\Climora\Climora
npm install  # First time only
npm run dev
```

## 📡 Access

- **Frontend**: http://localhost:5173
- **Backend**: http://localhost:8000
- **Admin**: http://localhost:8000/admin

## 🎮 Usage

1. Open http://localhost:5173
2. Navigate to Dashboard
3. Enter coordinates (e.g., 19.07, 72.87)
4. Select climate variable and date range
5. Click "Fetch Climate Data"
6. Click 🤖 button for AI recommendations
7. Select your role
8. Get personalized advice!

## 📦 Tech Stack

### Frontend
- React 18
- Vite
- Axios
- React Router
- CSS3 with animations

### Backend
- Django 4.2
- Django REST Framework
- PostgreSQL
- OpenAI API
- xarray, pandas, numpy

### AI/ML
- OpenAI GPT-3.5-turbo
- Custom rule-based engine
- Climate data analysis algorithms

## 🔧 Configuration

### Environment Variables

**Backend (.env or PowerShell):**
```bash
OPENAI_API_KEY=sk-your-key-here
DJANGO_SECRET_KEY=your-secret-key
DJANGO_DEBUG=True
```

**Frontend (src/services/api.js):**
```javascript
const API_BASE_URL = 'http://localhost:8000';
```

## 📚 Documentation

- **Integration Guide**: `INTEGRATION_COMPLETE.txt`
- **Frontend Setup**: `Frontend/Climora/Climora/SETUP.md`
- **Backend Setup**: `Climate-Data-Extraction-users-app/.../CHATBOT_README.md`
- **API Reference**: `Climate-Data-Extraction-users-app/.../REACT_INTEGRATION_GUIDE.md`

## 🧪 Testing

```bash
# Backend tests
cd Climate-Data-Extraction-users-app\Climate-Data-Extraction-users-app
python manage.py test chatbot

# Frontend (manual testing)
# Open http://localhost:5173 and test features
```

## 🐛 Troubleshooting

### CORS Errors
- Ensure Django server is running
- Check `django-cors-headers` is installed
- Clear browser cache

### Chatbot Not Responding
- Set OpenAI API key (or use rule-based fallback)
- Check coordinates are entered
- Verify Django backend is running

### Climate Data Not Loading
- Ensure NetCDF files are loaded
- Check database connection
- Verify coordinates are valid

## 📁 Project Structure

```
.
├── Frontend/
│   └── Climora/
│       └── Climora/
│           ├── src/
│           │   ├── components/
│           │   │   ├── Chatbot.jsx
│           │   │   └── Chatbot.css
│           │   ├── services/
│           │   │   └── api.js
│           │   └── pages/
│           │       └── Dashboard.jsx
│           └── package.json
│
├── Climate-Data-Extraction-users-app/
│   └── Climate-Data-Extraction-users-app/
│       ├── chatbot/
│       │   ├── views.py
│       │   ├── models.py
│       │   ├── llm_service_enhanced.py
│       │   ├── rule_engine.py
│       │   └── climate_analyzer.py
│       ├── climate/
│       ├── users/
│       └── climate_project/
│           └── settings.py
│
├── START_BOTH_SERVERS.bat
├── INTEGRATION_COMPLETE.txt
└── README.md (this file)
```

## 🎓 API Endpoints

### Chatbot
- `POST /api/chatbot/analyze/` - Analyze climate for location
- `POST /api/chatbot/recommendations/` - Get user-specific recommendations
- `POST /api/chatbot/chat/` - Send chat message
- `GET /api/chatbot/history/<id>/` - Get chat history
- `GET /api/chatbot/analyses/` - Get user's analyses

### Climate Data
- `GET /get_timeseries` - Get climate time series data
- `GET /download_csv` - Download data as CSV

### Authentication
- `POST /users/register/` - Register new user
- `POST /users/login/` - Login user
- `POST /users/logout/` - Logout user
- `GET /users/profile/` - Get user profile

## 🌟 Key Features

### AI Chatbot
- **OpenAI Integration**: GPT-3.5-turbo for natural responses
- **Rule-Based Fallback**: Works without API key
- **Location Aware**: Identifies regions from coordinates
- **Context Aware**: Remembers conversation history
- **4 User Types**: Tailored recommendations

### Climate Analysis
- **NetCDF Processing**: Extract data from scientific datasets
- **Risk Assessment**: Flood, heat, and wind risk scores
- **Trend Analysis**: Temperature and rainfall trends
- **Time Series**: Historical climate data visualization

### User Experience
- **Responsive Design**: Works on all devices
- **Real-time Updates**: Instant data synchronization
- **Smooth Animations**: Modern UI/UX
- **Error Handling**: Graceful fallbacks

## 🚀 Deployment

### Frontend (Vercel/Netlify)
```bash
cd Frontend/Climora/Climora
npm run build
# Deploy dist/ folder
```

### Backend (Heroku/AWS/DigitalOcean)
```bash
# Set environment variables
# Configure PostgreSQL
# Set DEBUG=False
# Update ALLOWED_HOSTS
# Collect static files
python manage.py collectstatic
```

## 📄 License

[Your License Here]

## 👥 Contributors

[Your Team Here]

## 🙏 Acknowledgments

- OpenAI for GPT-3.5-turbo API
- Django community
- React community
- Climate data providers

## 📞 Support

For issues or questions:
- Check `INTEGRATION_COMPLETE.txt`
- Review documentation in respective folders
- Check browser console for errors
- Check Django terminal for backend errors

---

**Built with ❤️ for climate-aware decision making**

🌍 Making climate data accessible and actionable for everyone.
