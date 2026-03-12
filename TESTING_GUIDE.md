# Testing Guide - Analysis Page with Multilingual AI Chatbot

## Quick Test Flow

### 1. Start Both Servers
```bash
# Terminal 1 - Backend
cd Climate-Data-Extraction-users-app/Climate-Data-Extraction-users-app
python manage.py runserver

# Terminal 2 - Frontend
cd Frontend/Climora/Climora
npm run dev
```

### 2. Configure OpenAI API Key (Optional but Recommended)

**Option A: Environment Variable (Recommended)**
```bash
# Windows PowerShell
$env:OPENAI_API_KEY="your-api-key-here"

# Windows CMD
set OPENAI_API_KEY=your-api-key-here

# Linux/Mac
export OPENAI_API_KEY="your-api-key-here"
```

**Option B: Django Settings**
Add to `climate_project/settings.py`:
```python
import os
OPENAI_API_KEY = os.environ.get('OPENAI_API_KEY', 'your-key-here')
```

### 3. Test Complete Flow

#### Step 1: Dashboard - Fetch Climate Data
1. Navigate to Dashboard page
2. Enter coordinates (e.g., 28.6139, 77.2090 for Delhi)
3. Select variable (Temperature/Precipitation/Wind Speed)
4. Select date range
5. Click "Fetch Climate Data"
6. Wait for chart to display
7. Click "Analyze with AI" button

#### Step 2: Analysis Page - AI Chatbot
1. Verify you're on Analysis page with chart visible
2. Chart should show the same data from Dashboard
3. Select a user type:
   - **Farmer**: Get crop recommendations, irrigation advice
   - **Architect**: Get building design, material recommendations
   - **Urban Planner**: Get infrastructure, policy recommendations
   - **Researcher**: Get scientific analysis, research directions

4. Select a language:
   - English, Spanish, French, German
   - Hindi, **Marathi** (newly added)
   - Chinese, Arabic, Portuguese, Russian, Japanese

5. Ask questions like:
   - "What crops should I grow here?"
   - "What are the climate risks?"
   - "Explain the temperature trends"
   - "What building materials are best?"
   - "How should I prepare for extreme weather?"

#### Step 3: Verify AI Responses
✅ AI should reference the visualization:
- "Looking at the chart..."
- "The highest peak shows..."
- "As you can see from data point #X..."
- "The visualization demonstrates..."

✅ AI should use actual statistics:
- Mean, median, min, max values
- Specific data points
- Trends visible in the chart

✅ AI should respond in selected language:
- Try Marathi to test new language
- Verify response is in correct language

✅ Fallback should work if OpenAI fails:
- Remove/invalidate API key
- Should get detailed fallback response
- Fallback also references visualization

## Test Cases

### Test Case 1: English with OpenAI
- User Type: Farmer
- Language: English
- Question: "What crops are suitable for this climate?"
- Expected: Detailed response referencing chart, specific recommendations

### Test Case 2: Marathi Language
- User Type: Farmer
- Language: Marathi
- Question: "या हवामानासाठी कोणती पिके योग्य आहेत?"
- Expected: Response in Marathi, referencing visualization

### Test Case 3: Fallback System
- User Type: Architect
- Language: Hindi
- Remove OpenAI API key
- Question: "इस जलवायु के लिए कौन सी निर्माण सामग्री सबसे अच्छी है?"
- Expected: Hindi fallback response referencing chart

### Test Case 4: Visualization References
- User Type: Researcher
- Language: English
- Question: "Analyze the temperature trends"
- Expected: Response mentions specific peaks, valleys, data points from chart

### Test Case 5: Multiple Languages
- Test same question in different languages
- Verify each response is in correct language
- Verify all reference the visualization

## What to Look For

### ✅ Good Response Indicators:
- References specific chart elements
- Mentions data points, peaks, valleys
- Uses actual statistics (mean, min, max)
- Provides detailed explanations (3-5 paragraphs)
- Gives actionable recommendations
- Responds in selected language

### ❌ Issues to Report:
- Generic responses without chart references
- Wrong language in response
- No statistics mentioned
- Very short responses (1-2 sentences)
- Errors or timeouts

## Troubleshooting

### Issue: "No climate data loaded"
**Solution**: Go back to Dashboard, fetch data first, then click "Analyze with AI"

### Issue: "Please select a user type first"
**Solution**: Click one of the user type buttons before sending message

### Issue: OpenAI API errors
**Solution**: 
1. Check API key is valid
2. Check internet connection
3. Fallback should activate automatically
4. Verify fallback response appears

### Issue: Chart not visible
**Solution**: 
1. Ensure data was fetched on Dashboard
2. Check browser console for errors
3. Verify navigation state passed correctly

### Issue: Wrong language response
**Solution**:
1. Verify language selected in dropdown
2. Check if OpenAI API is working (fallback always uses correct language)
3. Try different language to test

## Statistics Being Sent to AI

The frontend calculates and sends these statistics:
- **Mean**: Average value across all data points
- **Median**: Middle value when sorted
- **Min**: Lowest value (lowest point on chart)
- **Max**: Highest value (highest peak on chart)
- **Std**: Standard deviation (variability)
- **Count**: Number of data points

These are visible to the AI and should be referenced in responses.

## Expected AI Behavior

### With OpenAI API:
- Detailed, conversational responses
- References specific chart elements
- Uses actual statistics
- Provides context and reasoning
- 3-5 paragraph responses
- Responds in selected language

### With Fallback (No API):
- Structured, informative responses
- References visualization generally
- Encourages specific questions
- Responds in selected language
- Shorter but still helpful

## Success Criteria

✅ Chart displays climate data correctly
✅ User can select user type and language
✅ Marathi appears in language dropdown
✅ AI responds to questions
✅ Responses reference the visualization
✅ Responses use actual statistics
✅ Responses are in selected language
✅ Fallback works when OpenAI unavailable
✅ No errors in browser console
✅ Smooth user experience

## Files to Check if Issues Occur

1. **Frontend**: `Frontend/Climora/Climora/src/pages/Analysis.jsx`
2. **Backend**: `Climate-Data-Extraction-users-app/Climate-Data-Extraction-users-app/chatbot/views.py`
3. **LLM Service**: `Climate-Data-Extraction-users-app/Climate-Data-Extraction-users-app/chatbot/llm_service_enhanced.py`
4. **Browser Console**: Check for JavaScript errors
5. **Django Console**: Check for Python errors

## Quick Debug Commands

```bash
# Check if backend is running
curl http://localhost:8000/api/chatbot/chat/ -X POST

# Check frontend is running
curl http://localhost:5173

# View Django logs
# Check terminal where manage.py runserver is running

# View browser console
# Press F12 in browser, check Console tab
```

---

**Status**: All features implemented and ready for testing
**Last Updated**: Context transfer continuation
**Next Step**: Test the complete flow from Dashboard → Analysis → AI Chat
