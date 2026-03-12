# Quick OpenAI API Setup

## Get Your API Key
1. Go to https://platform.openai.com/api-keys
2. Sign in or create account
3. Click "Create new secret key"
4. Copy the key (starts with sk-...)

## Configure in Windows

### Option 1: PowerShell (Temporary - Current Session)
```powershell
$env:OPENAI_API_KEY="sk-your-key-here"
```

### Option 2: System Environment Variable (Permanent)
```powershell
# Run as Administrator
[System.Environment]::SetEnvironmentVariable('OPENAI_API_KEY', 'sk-your-key-here', 'User')
```

### Option 3: Django Settings File
Edit `climate_project/settings.py`:
```python
import os
OPENAI_API_KEY = 'sk-your-key-here'
```

## Restart Backend After Setting Key
```bash
cd Climate-Data-Extraction-users-app/Climate-Data-Extraction-users-app
python manage.py runserver
```

## Test If It's Working
1. Go to Analysis page
2. Select user type
3. Ask a question
4. Check Django console for:
   - ✅ "OpenAI API Success" → Working!
   - ❌ "OpenAI API Error" → Check key
   - ⚠️ "Using fallback" → Key not configured

## Without API Key
The system will use intelligent fallback with role-based recommendations.
Still works, just less conversational!

## Cost
- GPT-3.5-turbo: ~$0.002 per request
- Very affordable for testing
- Set usage limits in OpenAI dashboard
