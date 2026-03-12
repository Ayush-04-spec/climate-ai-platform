# Leaflet Map Integration - Setup Guide

## What Was Added

✅ **Leaflet** - Interactive map library
✅ **React-Leaflet** - React components for Leaflet
✅ **Point Selection** - Click to select single location
✅ **Polygon Selection** - Click multiple points to create area
✅ **Real-time Coordinates** - Automatic lat/lon updates
✅ **Visual Feedback** - Markers and polygon overlays

## Installation Steps

### Step 1: Install Dependencies

Stop the frontend server (Ctrl+C), then run:

```bash
cd Frontend/Climora/Climora
npm install
```

This will install:
- `leaflet@^1.9.4`
- `react-leaflet@^4.2.1`

### Step 2: Restart Frontend

```bash
npm run dev
```

## Features

### Point Selection Mode
- Click anywhere on the map to select a location
- Latitude and longitude automatically populate
- Blue marker shows selected point
- Can also manually enter coordinates

### Polygon Selection Mode
- Click multiple points to create a polygon area
- Each click adds a point to the polygon
- Blue polygon shows selected area
- Coordinates formatted as: `lat1,lon1;lat2,lon2;lat3,lon3`
- "Clear Polygon" button to start over

## How to Use

### For Point Selection:
1. Select "Point (Single Location)" mode
2. Click on the map where you want data
3. Or manually enter lat/lon in input fields
4. Click "Fetch Climate Data"

### For Polygon Selection:
1. Select "Polygon (Area)" mode
2. Click multiple points on the map to draw area
3. Click at least 3 points to create a polygon
4. Click "Clear Polygon" to start over
5. Click "Fetch Climate Data" to get area data

## Backend Support

The backend already supports both modes:
- **Point**: Uses `lat` and `lon` parameters
- **Polygon**: Uses `coordinates` parameter with format `lat1,lon1;lat2,lon2;...`

## Map Controls

- **📍 Point Selection** - Single location mode
- **⬡ Polygon Selection** - Area selection mode
- **🗑️ Clear Polygon** - Reset polygon (only in polygon mode)

## Styling

The map is fully styled to match your Climora theme:
- Glass-morphism controls
- Blue accent colors (#5B8DEF)
- Smooth transitions
- Responsive design

## Troubleshooting

### Map doesn't load
- Check internet connection (map tiles load from OpenStreetMap)
- Check browser console for errors
- Make sure npm install completed successfully

### Markers don't show
- This is normal - marker icons load from CDN
- Check browser console for 404 errors
- Icons should load automatically

### Polygon doesn't close
- Click at least 3 points
- Polygon automatically closes between first and last point
- Use "Clear Polygon" to start over

## Testing

1. Open http://localhost:5173
2. You should see an interactive map
3. Try clicking on the map - coordinates should update
4. Switch between Point and Polygon modes
5. Test fetching data with both modes

## Files Created/Modified

**New Files:**
- `Frontend/Climora/Climora/src/components/InteractiveMap.jsx`
- `Frontend/Climora/Climora/src/components/InteractiveMap.css`

**Modified Files:**
- `Frontend/Climora/Climora/package.json` (added dependencies)
- `Frontend/Climora/Climora/src/pages/Dashboard.jsx` (integrated map)
- `Frontend/Climora/Climora/src/pages/Dashboard.css` (added styles)

## Next Steps

After installation:
1. Test point selection
2. Test polygon selection
3. Verify data fetching works
4. Test chatbot with selected locations
