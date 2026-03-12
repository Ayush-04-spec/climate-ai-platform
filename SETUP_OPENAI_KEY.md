# OpenAI API Key Setup - CRITICAL FOR CHATBOT

## ⚠️ IMPORTANT: The chatbot REQUIRES an OpenAI API key to work properly!

Without the API key, the chatbot will use fallback responses which are generic.

## Step 1: Get Your OpenAI API Key

1. Go to: https://platform.openai.com/api-keys
2. Sign in or create an account
3. Click "Create new secret key"
4. Copy the key (starts with `sk-...`)
5. Save it somewhere safe!

## Step 2: Configure the API Key

### Option A: Environment Variable (RECOMMENDED)

**Windows PowerShell:**
```powershell
# Temporary (current session only)
$env:OPENAI_API_KEY="sk-your-actual-key-here"

# Permanent (for your user account)
[System.Environment]::SetEnvironmentVariable('OPENAI_API_KEY', 'sk-your-actual-key-here', 'User')
```

**Windows CMD:**
```cmd
set OPENAI_API_KEY=sk-your-actual-key-here
```

**Linux/Mac:**
```bash
export OPENAI_API_KEY="sk-your-actual-key-here"

# To make it permanent, add to ~/.bashrc or ~/.zshrc:
echo 'export OPENAI_API_KEY="sk-your-actual-key-here"' >> ~/.bashrc
source ~/.bashrc
```

### Option B: Django Settings File

Edit `climate_project/settings.py` and add at the end:

```python
import os

# OpenAI API Configuration
OPENAI_API_KEY = os.environ.get('OPENAI_API_KEY', 'sk-your-actual-key-here')
```

Then update `chatbot/llm_service_enhanced.py` to use Django settings:

```python
from django.conf import settings

def __init__(self, api_key: Optional[str] = None, timeout: int = 10):
    """Initialize LLM service with enhanced timeout"""
    self.api_key = api_key or settings.OPENAI_API_KEY or os.environ.get('OPENAI_API_KEY')
    self.timeout = timeout
    self.api_url = "https://api.openai.com/v1/chat/completions"
```

## Step 3: Verify the Setup

### Method 1: Check Environment Variable

**Windows PowerShell:**
```powershell
echo $env:OPENAI_API_KEY
```

**Linux/Mac:**
```bash
echo $OPENAI_API_KEY
```

You should see your API key (starting with `sk-...`)

### Method 2: Test in Django Shell

```bash
cd Climate-Data-Extraction-users-app/Climate-Data-Extraction-users-app
python manage.py shell
```

Then in the shell:
```python
import os
print("API Key:", os.environ.get('OPENAI_API_KEY', 'NOT FOUND'))

# Test the LLM service
from chatbot.llm_service_enhanced import LLMService
llm = LLMService()
print("LLM Service API Key:", llm.api_key[:10] if llm.api_key else "NOT FOUND")
```

## Step 4: Restart the Backend

**CRITICAL:** After setting the environment variable, you MUST restart the Django server!

```bash
# Stop the current server (Ctrl+C)
# Then start again:
cd Climate-Data-Extraction-users-app/Climate-Data-Extraction-users-app
python manage.py runserver
```

## Step 5: Test the Chatbot

1. Start frontend: `npm run dev`
2. Navigate to Analysis page
3. Select user type
4. Ask a question
5. Check Django console for these messages:

```
[CHATBOT] Using OpenAI API key: sk-proj-ab...
[CHATBOT] User query: What crops should I grow?
[CHATBOT] Language: English
[CHATBOT] User type: farmer
[CHATBOT] ✅ OpenAI API SUCCESS - Response length: 450 chars
```

If you see:
- `⚠️ No OpenAI API key found` → API key not configured
- `❌ OpenAI API Error: 401` → Invalid API key
- `❌ OpenAI API Error: 429` → Rate limit exceeded
- `✅ OpenAI API SUCCESS` → Working correctly!

## Troubleshooting

### Issue: "No OpenAI API key found"

**Solution:**
1. Check environment variable is set: `echo $env:OPENAI_API_KEY`
2. Restart Django server after setting variable
3. Try Option B (Django settings file) instead

### Issue: "OpenAI API Error: 401 Unauthorized"

**Solution:**
1. Verify API key is correct (starts with `sk-`)
2. Check key hasn't expired
3. Generate new key from OpenAI dashboard

### Issue: "OpenAI API Error: 429 Rate Limit"

**Solution:**
1. You've exceeded your API quota
2. Check usage at: https://platform.openai.com/usage
3. Add payment method or wait for quota reset

### Issue: Still getting same responses

**Solution:**
1. Verify API key is configured (see Step 3)
2. Restart Django server
3. Clear browser cache
4. Check Django console for `[CHATBOT]` messages
5. Try different queries to verify responses are unique

## Cost Information

- GPT-3.5-turbo: ~$0.002 per request
- Very affordable for testing
- Set usage limits in OpenAI dashboard: https://platform.openai.com/account/limits

## Security Best Practices

1. **Never commit API keys to Git**
   - Add to `.gitignore`: `*.env`, `.env.local`
   - Use environment variables

2. **Rotate keys regularly**
   - Generate new keys periodically
   - Delete old keys from OpenAI dashboard

3. **Set usage limits**
   - Configure monthly spending limits
   - Monitor usage regularly

4. **Use separate keys for dev/prod**
   - Different keys for development and production
   - Easier to track and manage

## Quick Test Script

Create `test_openai.py`:

```python
import os
import requests

api_key = os.environ.get('OPENAI_API_KEY')

if not api_key:
    print("❌ No API key found!")
    exit(1)

print(f"✓ API key found: {api_key[:10]}...")

headers = {
    "Authorization": f"Bearer {api_key}",
    "Content-Type": "application/json"
}

payload = {
    "model": "gpt-3.5-turbo",
    "messages": [
        {"role": "user", "content": "Say 'API key works!'"}
    ],
    "max_tokens": 10
}

try:
    response = requests.post(
        "https://api.openai.com/v1/chat/completions",
        headers=headers,
        json=payload,
        timeout=10
    )
    
    if response.status_code == 200:
        print("✅ OpenAI API is working!")
        print("Response:", response.json()['choices'][0]['message']['content'])
    else:
        print(f"❌ API Error: {response.status_code}")
        print(response.text)
except Exception as e:
    print(f"❌ Exception: {e}")
```

Run it:
```bash
python test_openai.py
```

## Summary

1. Get API key from OpenAI
2. Set environment variable: `$env:OPENAI_API_KEY="sk-..."`
3. Restart Django server
4. Test chatbot
5. Check Django console for `[CHATBOT]` messages

The chatbot will now use OpenAI for query-specific, multilingual responses!
