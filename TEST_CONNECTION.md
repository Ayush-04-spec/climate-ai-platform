# Testing Backend-Frontend Connection

## Changes Made

1. ✅ Removed `@login_required` from climate views - NO LOGIN NEEDED
2. ✅ Updated Dashboard to show real data instead of dummy data
3. ✅ Added map click functionality (approximate)
4. ✅ Fixed API endpoints (added trailing slashes)
5. ✅ Updated stats to display real climate data
6. ✅ Improved error handling and logging

## How to Test

### Step 1: Verify Backend is Running
Open browser: http://127.0.0.1:8000/
You should see the Django page (not an error)

### Step 2: Test API Directly
Open browser: http://127.0.0.1:8000/get_timeseries/?lat=28.6139&lon=77.2090&variable=tas&start_date=2000-01-01&end_date=2000-01-31

You should see JSON data (not a login page)

### Step 3: Check Frontend
1. Open: http://localhost:5173
2. Open browser console (F12)
3. Enter coordinates:
   - Latitude: 28.6139
   - Longitude: 77.2090
4. Click "Fetch Climate Data"
5. Check console for:
   - "Fetching climate data..." message
   - "Climate data received:" with data
   - NO CORS errors
   - NO 403/401 errors

### Step 4: Verify Data Display
After fetching:
- Stats boxes should update with real numbers
- Chart should show actual data
- No "32", "05", "251" dummy values

### Step 5: Test Chatbot
1. Click 🤖 icon
2. Select user type
3. Ask a question
4. Check console for API calls

## Common Issues

### Issue: CORS Error
**Solution**: Backend must be running on http://127.0.0.1:8000/

### Issue: 404 Not Found
**Solution**: Check URL has trailing slash: `/get_timeseries/`

### Issue: 403 Forbidden
**Solution**: Already fixed - removed @login_required

### Issue: Empty Response
**Solution**: Check if climate data files exist in database

## Console Commands to Check

In browser console (F12):
```javascript
// Test API directly
fetch('http://localhost:8000/get_timeseries/?lat=28.6139&lon=77.2090&variable=tas&start_date=2000-01-01&end_date=2000-01-31')
  .then(r => r.json())
  .then(d => console.log('Data:', d))
  .catch(e => console.error('Error:', e))
```

## What You Should See

### Before Fetching Data:
- Stats show: `--`
- Chart shows: "No data - Click 'Fetch Climate Data' to load"

### After Fetching Data:
- Stats show real numbers (e.g., "15.3", "3.2", "45.7")
- Chart shows line graph with actual data points
- Console shows: "Climate data received: [array of objects]"

### Chatbot:
- Opens when clicking 🤖
- Responds to questions
- Uses real location data

## Need Help?

1. Check both terminal windows for errors
2. Look at browser console (F12) for JavaScript errors
3. Verify backend URL: http://127.0.0.1:8000/
4. Verify frontend URL: http://localhost:5173
5. Make sure both servers are running
