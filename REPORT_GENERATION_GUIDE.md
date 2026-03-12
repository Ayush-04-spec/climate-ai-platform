# Climate Report Generation System

## Overview

The system now generates comprehensive climate analysis reports with:
- ✅ CSV data files
- ✅ Detailed text reports with insights
- ✅ Statistical analysis
- ✅ Trend identification
- ✅ Extreme event detection
- ✅ Key insights and recommendations

## Features

### 1. CSV Export
- Raw climate data in tabular format
- Includes all data points with timestamps
- Easy to import into Excel, Python, R, etc.

### 2. Detailed Analysis Report
- Statistical summary (mean, median, std dev, min, max, quartiles)
- Trend analysis (increasing/decreasing/stable)
- Extreme events detection
- Key insights highlighting important patterns
- Recommendations based on data

### 3. Report Types
- **Full Report**: CSV + Text analysis (recommended)
- **CSV Only**: Just the data file
- **Analysis Report**: Just the text analysis

## How to Use

### Step 1: Fetch Climate Data
1. Select location (point or polygon)
2. Choose variable (Temperature/Precipitation/Wind)
3. Set date range
4. Click "Fetch Climate Data"

### Step 2: Generate Report
After data is fetched, you'll see three report buttons:

1. **📊 Generate Full Report** - Creates both CSV and analysis report
2. **📄 CSV Only** - Creates just the CSV file
3. **📝 Analysis Report** - Creates just the text analysis

### Step 3: Download
Files download automatically to your Downloads folder:
- `climate_tas_20260312_143022.csv` - Data file
- `climate_tas_20260312_143022_report.txt` - Analysis report

## Report Contents

### CSV File Structure
```csv
time,latitude,longitude,t2m
2000-01-01T00:00:00,28.6139,77.2090,15.3
2000-01-02T00:00:00,28.6139,77.2090,16.1
...
```

### Text Report Structure

```
================================================================================
CLIMATE DATA ANALYSIS REPORT
================================================================================

REPORT METADATA
--------------------------------------------------------------------------------
Generated: 2026-03-12 14:30:22
Variable: Temperature (tas)
Unit: °C
Location: Point location at 28.6139°N, 77.2090°E
Data Points: 365

STATISTICAL SUMMARY
--------------------------------------------------------------------------------
Mean:              22.45 °C
Median:            22.10 °C
Standard Dev:      5.32 °C
Minimum:           10.20 °C
Maximum:           38.50 °C
Range:             28.30 °C
25th Percentile:   18.75 °C
75th Percentile:   26.80 °C

TREND ANALYSIS
--------------------------------------------------------------------------------
Overall Trend:     INCREASING
Rate of Change:    0.0234 °C/period
Interpretation:    The temperature shows an upward trend over the period.

EXTREME EVENTS ANALYSIS
--------------------------------------------------------------------------------
Total Extreme Events: 12
Definition: Values beyond 2 standard deviations from mean

Top 5 Extreme Values:
  1. Value: 38.50 °C (Position #234, 3.02σ)
  2. Value: 37.80 °C (Position #189, 2.89σ)
  3. Value: 10.20 °C (Position #45, 2.31σ)
  4. Value: 36.90 °C (Position #267, 2.72σ)
  5. Value: 11.50 °C (Position #78, 2.06σ)

KEY INSIGHTS & HIGHLIGHTS
--------------------------------------------------------------------------------
1. Average Temperature: 22.45 °C
2. Range: 10.20 to 38.50 °C (span of 28.30 °C)
3. Variability: moderate (coefficient of variation: 23.7%)
4. Trend: INCREASING pattern detected with rate of 0.0234 °C/period
5. Extreme Events: 12 extreme values detected (beyond 2 standard deviations)

RECOMMENDATIONS
--------------------------------------------------------------------------------
• Rising temperature trend - plan for increased cooling requirements

================================================================================
END OF REPORT
================================================================================
```

## Key Insights Display

After generating a report, key insights appear on the dashboard:

```
📈 Key Insights

┌─────────────────────────────────────────────────────────┐
│ Average Temperature: 22.45 °C                           │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│ Range: 10.20 to 38.50 °C (span of 28.30 °C)           │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│ Trend: INCREASING pattern detected                     │
└─────────────────────────────────────────────────────────┘
```

## Backend API

### Generate Report Endpoint
```
GET /generate_report/
```

**Parameters:**
- `lat` - Latitude (for point mode)
- `lon` - Longitude (for point mode)
- `coordinates` - Polygon coordinates (for polygon mode)
- `variable` - Climate variable (tas/pr/vas)
- `start_date` - Start date (YYYY-MM-DD)
- `end_date` - End date (YYYY-MM-DD)
- `type` - Report type (csv/text/both)

**Response:**
```json
{
  "success": true,
  "files": [
    {
      "type": "csv",
      "filename": "climate_tas_20260312_143022.csv",
      "path": "/path/to/file"
    },
    {
      "type": "report",
      "filename": "climate_tas_20260312_143022_report.txt",
      "path": "/path/to/file"
    }
  ],
  "insights": [
    "Average Temperature: 22.45 °C",
    "Range: 10.20 to 38.50 °C (span of 28.30 °C)",
    ...
  ],
  "statistics": {
    "mean": 22.45,
    "median": 22.10,
    "std": 5.32,
    ...
  },
  "message": "Report generated successfully. 2 file(s) created."
}
```

### Download Report Endpoint
```
GET /download_report/<filename>/
```

## Files Created

**Backend:**
- `climate/report_generator.py` - Report generation logic
- `climate/views.py` - Updated with report endpoints
- `climate/urls.py` - Added report routes

**Frontend:**
- `src/services/api.js` - Added report API calls
- `src/pages/Dashboard.jsx` - Added report buttons and insights display
- `src/pages/Dashboard.css` - Added report button styling

**Reports Directory:**
- `reports/` - Created automatically
- All generated reports saved here

## Testing

1. **Fetch Data**: Select location and fetch climate data
2. **Generate Report**: Click "Generate Full Report"
3. **Check Downloads**: Look in Downloads folder for files
4. **View Insights**: See key insights on dashboard
5. **Open Report**: Read the detailed text analysis

## Troubleshooting

### Reports not downloading
- Check browser's download settings
- Allow pop-ups for localhost
- Check browser console for errors

### "No data" error
- Fetch climate data first before generating report
- Ensure data loaded successfully

### Files not found
- Check `reports/` directory exists
- Verify backend has write permissions
- Check Django logs for errors

## Benefits

✅ **Comprehensive Analysis** - Beyond raw data
✅ **Professional Reports** - Ready to share
✅ **Automated Insights** - No manual analysis needed
✅ **Multiple Formats** - CSV for data, text for insights
✅ **Trend Detection** - Identifies patterns automatically
✅ **Extreme Events** - Highlights unusual values
✅ **Recommendations** - Actionable suggestions

## Next Steps

1. Restart Django backend to load new code
2. Refresh frontend
3. Fetch climate data
4. Generate your first report!
