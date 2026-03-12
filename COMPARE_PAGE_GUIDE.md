# Compare Page - Climate Data Comparison

## Overview
The Compare page allows users to select TWO different locations and visualize their climate data on a SINGLE GRAPH with overlaid lines for easy comparison.

## Features

### 1. Dual Location Selection
- Two separate interactive maps (one for each location)
- Click on map to select coordinates
- Manual coordinate entry supported
- Each location has its own color:
  - **Location 1**: Blue (#0063B2)
  - **Location 2**: Red (#DC2626)

### 2. Comparison Visualization
- Single chart showing both datasets overlaid
- Different colors for easy distinction
- Shared Y-axis scale for accurate comparison
- Legend showing which line represents which location
- Coordinates displayed in legend

### 3. Flexible Data Fetching
- Fetch Location 1 data independently
- Fetch Location 2 data independently
- Fetch both locations simultaneously
- Common parameters (variable, dates) apply to both

### 4. Common Parameters
- Climate Variable (Temperature/Precipitation/Wind Speed)
- Start Date
- End Date
- Applied to both locations for fair comparison

## How to Use

### Step 1: Select Location 1
1. Click on the first map to select a point
2. OR manually enter latitude and longitude
3. Click "Fetch Location 1" button
4. Blue line appears on the comparison chart

### Step 2: Select Location 2
1. Click on the second map to select a point
2. OR manually enter latitude and longitude
3. Click "Fetch Location 2" button
4. Red line appears on the comparison chart

### Step 3: Compare
- Both lines are now visible on the same chart
- Compare patterns, peaks, valleys
- Identify differences in climate behavior
- Legend shows which location is which

### Alternative: Fetch Both at Once
1. Select both locations on their respective maps
2. Set common parameters (variable, dates)
3. Click "Fetch Both Locations" button
4. Both datasets load simultaneously

## Visual Design

### Chart Features:
- White background for clarity
- Grid lines for reference
- Y-axis labels showing values
- Title indicating variable being compared
- Legend with location coordinates
- Color-coded lines:
  - Blue for Location 1
  - Red for Location 2

### Layout:
- Top: Comparison chart (full width)
- Middle: Two location cards side-by-side
  - Each with its own map
  - Each with coordinate inputs
  - Each with fetch button
- Bottom: Common parameters section
  - Variable selector
  - Date range
  - Fetch both button

## Use Cases

### 1. Urban vs Rural Comparison
- Compare city center with countryside
- Analyze urban heat island effect
- Study precipitation differences

### 2. Coastal vs Inland
- Compare coastal location with inland area
- Study temperature moderation effects
- Analyze wind speed differences

### 3. North vs South
- Compare different latitudes
- Study seasonal variations
- Analyze climate zone differences

### 4. Before/After Analysis
- Same location, different time periods
- Study climate change impacts
- Analyze long-term trends

## Example Comparisons

### Example 1: Delhi vs Mumbai
- Location 1: 28.6139, 77.2090 (Delhi)
- Location 2: 19.0760, 72.8777 (Mumbai)
- Variable: Temperature
- Compare: Continental vs Coastal climate

### Example 2: New York vs Los Angeles
- Location 1: 40.7128, -74.0060 (New York)
- Location 2: 34.0522, -118.2437 (Los Angeles)
- Variable: Precipitation
- Compare: East Coast vs West Coast rainfall

### Example 3: London vs Paris
- Location 1: 51.5074, -0.1278 (London)
- Location 2: 48.8566, 2.3522 (Paris)
- Variable: Wind Speed
- Compare: Similar latitude, different conditions

## Technical Details

### Data Handling:
- Up to 30 data points per location displayed
- Automatic scaling to fit both datasets
- Shared min/max for consistent comparison
- Handles missing data gracefully

### API Calls:
- Independent API calls for each location
- Parallel fetching when using "Fetch Both"
- Same backend endpoint as Dashboard
- Same data format and processing

### Chart Rendering:
- HTML5 Canvas for performance
- Real-time drawing
- Responsive to window size
- Smooth line rendering

## Navigation

Access the Compare page from:
- Navbar → "Compare" link
- Direct URL: http://localhost:5173/compare

## Tips for Best Results

1. **Choose Meaningful Comparisons**
   - Select locations with expected differences
   - Consider climate zones, geography, altitude

2. **Use Same Time Period**
   - Ensure fair comparison
   - Same start and end dates for both

3. **Select Appropriate Variable**
   - Temperature: Shows thermal differences
   - Precipitation: Shows rainfall patterns
   - Wind Speed: Shows wind exposure

4. **Interpret the Overlay**
   - Higher line = higher values
   - Parallel lines = similar patterns
   - Diverging lines = different behaviors
   - Crossing lines = seasonal variations

## Troubleshooting

### Issue: Only one line visible
**Solution**: Make sure both locations have been fetched

### Issue: Lines look identical
**Solution**: Locations might be too close; try more distant locations

### Issue: No data for location
**Solution**: Check coordinates are valid and within data coverage

### Issue: Chart not updating
**Solution**: Click fetch button after changing parameters

## Files Created

1. `Frontend/Climora/Climora/src/pages/Compare.jsx` - Main component
2. `Frontend/Climora/Climora/src/pages/Compare.css` - Styling
3. Updated `App.jsx` - Added route
4. Updated `Navbar.jsx` - Added navigation link

## Status
✅ Complete and ready to use
✅ Two location inputs
✅ Overlaid visualization
✅ Color-coded comparison
✅ Independent and simultaneous fetching
✅ Responsive design
✅ Same backend as Dashboard

## Next Steps
1. Start frontend: `npm run dev`
2. Navigate to Compare page
3. Select two locations
4. Fetch data and compare!
