import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Chatbot from '../components/Chatbot'
import InteractiveMap from '../components/InteractiveMap'
import { climateAPI } from '../services/api'
import './Dashboard.css'

function Dashboard() {
  const navigate = useNavigate()
  const canvasRef = useRef(null)
  const mapRef = useRef(null)
  const [latitude, setLatitude] = useState('')
  const [longitude, setLongitude] = useState('')
  const [variable, setVariable] = useState('tas')
  const [startDate, setStartDate] = useState('2000-01-01')
  const [endDate, setEndDate] = useState('2020-12-31')
  const [climateData, setClimateData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [mapMode, setMapMode] = useState('point') // 'point' or 'polygon'
  const [selectedLocation, setSelectedLocation] = useState(null)
  const [polygonCoordinates, setPolygonCoordinates] = useState('')
  const [stats, setStats] = useState({
    avgTemp: '--',
    avgWind: '--',
    avgPrecip: '--',
    maxTemp: '--',
    maxWind: '--',
    maxPrecip: '--'
  })

  const handleLocationSelect = (location) => {
    if (location.type === 'point') {
      setLatitude(location.lat.toFixed(4))
      setLongitude(location.lng.toFixed(4))
      setSelectedLocation({ lat: location.lat, lng: location.lng })
      setPolygonCoordinates('')
    } else if (location.type === 'polygon') {
      if (location.points.length > 0) {
        // Format: lat1,lon1;lat2,lon2;lat3,lon3
        const coordString = location.points
          .map(point => `${point[0].toFixed(4)},${point[1].toFixed(4)}`)
          .join(';')
        setPolygonCoordinates(coordString)
        
        // Calculate center of polygon for display
        const avgLat = location.points.reduce((sum, p) => sum + p[0], 0) / location.points.length
        const avgLng = location.points.reduce((sum, p) => sum + p[1], 0) / location.points.length
        setLatitude(avgLat.toFixed(4))
        setLongitude(avgLng.toFixed(4))
      } else {
        setPolygonCoordinates('')
      }
    }
  }

  const fetchClimateData = async () => {
    if (mapMode === 'point' && (!latitude || !longitude)) {
      alert('Please select a point on the map or enter latitude and longitude')
      return
    }

    if (mapMode === 'polygon' && !polygonCoordinates) {
      alert('Please draw a polygon on the map by clicking multiple points')
      return
    }

    setLoading(true)
    try {
      console.log('Fetching climate data...', { 
        latitude, 
        longitude, 
        polygonCoordinates,
        variable, 
        startDate, 
        endDate,
        mode: mapMode
      })
      
      const params = {
        variable: variable,
        start_date: startDate,
        end_date: endDate
      }

      if (mapMode === 'point') {
        params.lat = latitude
        params.lon = longitude
      } else {
        params.coordinates = polygonCoordinates
      }

      const response = await climateAPI.getTimeSeries(params)
      
      console.log('Climate data received:', response.data)
      
      setClimateData(response.data)
      calculateStats(response.data)
      drawChart(response.data)
    } catch (error) {
      console.error('Error fetching climate data:', error)
      alert(`Error: ${error.response?.data?.error || error.message || 'Failed to fetch climate data'}`)
    } finally {
      setLoading(false)
    }
  }

  const calculateStats = (data) => {
    if (!data || data.length === 0) return

    // Get the actual variable name from the data
    const varMap = { tas: 't2m', pr: 'tp', vas: 'v10' }
    const actualVar = varMap[variable] || variable

    // Calculate statistics
    const values = data.map(d => d[actualVar]).filter(v => v != null)
    
    if (values.length === 0) return

    const avg = values.reduce((a, b) => a + b, 0) / values.length
    const max = Math.max(...values)

    // Update stats based on variable type
    if (variable === 'tas') {
      setStats(prev => ({
        ...prev,
        avgTemp: avg.toFixed(1),
        maxTemp: max.toFixed(1)
      }))
    } else if (variable === 'pr') {
      setStats(prev => ({
        ...prev,
        avgPrecip: avg.toFixed(1),
        maxPrecip: max.toFixed(1)
      }))
    } else if (variable === 'vas') {
      setStats(prev => ({
        ...prev,
        avgWind: avg.toFixed(1),
        maxWind: max.toFixed(1)
      }))
    }
  }

  const drawChart = (data) => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    const width = canvas.width
    const height = canvas.height

    // Clear canvas with white background
    ctx.fillStyle = 'white'
    ctx.fillRect(0, 0, width, height)

    if (!data || data.length === 0) {
      // Draw empty state
      ctx.fillStyle = '#666'
      ctx.font = '16px Poppins'
      ctx.textAlign = 'center'
      ctx.fillText('No data - Click "Fetch Climate Data" to load', width / 2, height / 2)
      return
    }

    // Get the actual variable name
    const varMap = { tas: 't2m', pr: 'tp', vas: 'v10' }
    const actualVar = varMap[variable] || variable

    // Prepare chart data (take up to 30 data points for visualization)
    const chartData = data.slice(0, 30).map(d => d[actualVar]).filter(v => v != null)
    
    if (chartData.length === 0) {
      ctx.fillStyle = '#666'
      ctx.font = '16px Poppins'
      ctx.textAlign = 'center'
      ctx.fillText('No valid data for selected variable', width / 2, height / 2)
      return
    }

    // Draw grid lines
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.1)'
    ctx.lineWidth = 1
    for (let i = 0; i <= 5; i++) {
      const y = (height / 5) * i
      ctx.beginPath()
      ctx.moveTo(40, y)
      ctx.lineTo(width - 20, y)
      ctx.stroke()
    }

    // Calculate chart area
    const chartLeft = 60
    const chartRight = width - 30
    const chartTop = 20
    const chartBottom = height - 30
    const chartWidth = chartRight - chartLeft
    const chartHeight = chartBottom - chartTop

    // Draw line chart
    ctx.strokeStyle = '#0063B2'
    ctx.lineWidth = 3
    ctx.beginPath()
    
    const xStep = chartWidth / (chartData.length - 1)
    const maxValue = Math.max(...chartData)
    const minValue = Math.min(...chartData)
    const range = maxValue - minValue || 1

    chartData.forEach((value, index) => {
      const x = chartLeft + index * xStep
      const y = chartBottom - ((value - minValue) / range) * chartHeight
      if (index === 0) {
        ctx.moveTo(x, y)
      } else {
        ctx.lineTo(x, y)
      }
    })
    ctx.stroke()

    // Draw points
    ctx.fillStyle = '#5B8DEF'
    chartData.forEach((value, index) => {
      const x = chartLeft + index * xStep
      const y = chartBottom - ((value - minValue) / range) * chartHeight
      ctx.beginPath()
      ctx.arc(x, y, 5, 0, Math.PI * 2)
      ctx.fill()
      
      // Add white border to points for better visibility
      ctx.strokeStyle = 'white'
      ctx.lineWidth = 2
      ctx.stroke()
    })

    // Draw Y-axis labels
    ctx.fillStyle = '#000'
    ctx.font = '12px Poppins'
    ctx.textAlign = 'right'
    ctx.textBaseline = 'middle'
    for (let i = 0; i <= 5; i++) {
      const y = chartTop + (chartHeight / 5) * i
      const value = (maxValue - (i * range / 5)).toFixed(1)
      ctx.fillText(value, chartLeft - 10, y)
    }

    // Draw X-axis labels (show every 5th point)
    ctx.textAlign = 'center'
    ctx.textBaseline = 'top'
    chartData.forEach((value, index) => {
      if (index % 5 === 0 || index === chartData.length - 1) {
        const x = chartLeft + index * xStep
        ctx.fillText(`#${index + 1}`, x, chartBottom + 5)
      }
    })

    // Draw axis lines
    ctx.strokeStyle = '#000'
    ctx.lineWidth = 2
    ctx.beginPath()
    // Y-axis
    ctx.moveTo(chartLeft, chartTop)
    ctx.lineTo(chartLeft, chartBottom)
    // X-axis
    ctx.lineTo(chartRight, chartBottom)
    ctx.stroke()

    // Draw title
    ctx.fillStyle = '#000'
    ctx.font = 'bold 14px Poppins'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'top'
    const varNames = { tas: 'Temperature', pr: 'Precipitation', vas: 'Wind Speed' }
    ctx.fillText(`${varNames[variable] || variable} Time Series`, width / 2, 5)
  }

  useEffect(() => {
    drawChart(null)
  }, [])

  const handleManualCoordinateChange = () => {
    if (latitude && longitude) {
      setSelectedLocation({ 
        lat: parseFloat(latitude), 
        lng: parseFloat(longitude) 
      })
    }
  }

  const goToReports = () => {
    navigate('/reports', {
      state: {
        latitude,
        longitude,
        variable,
        startDate,
        endDate
      }
    })
  }

  const goToAnalysis = () => {
    navigate('/analysis', {
      state: {
        latitude,
        longitude,
        variable,
        startDate,
        endDate,
        climateData
      }
    })
  }

  return (
    <div className="dashboard">
      <video className="dashboard-video" autoPlay loop muted playsInline>
        <source src="/videos/Climora.mp4" type="video/mp4" />
      </video>
      <div className="dashboard-overlay"></div>

      <div className="dashboard-content">
        <div className="dashboard-grid fade-up">
          <div className="stats-container">
            <div className="stats-left">
              <div className="stat-box">
                <div className="stat-label">Avg. Temperature</div>
                <div className="stat-value">{stats.avgTemp}</div>
                <div className="stat-unit">Degree Celsius</div>
              </div>
              
              <div className="stat-box">
                <div className="stat-label">Avg. Wind Speed</div>
                <div className="stat-value">{stats.avgWind}</div>
                <div className="stat-unit">meters/second</div>
              </div>

              <div className="stat-box">
                <div className="stat-label">Avg. Precipitation</div>
                <div className="stat-value">{stats.avgPrecip}</div>
                <div className="stat-unit">millimeters</div>
              </div>
            </div>

            <div className="stats-right">
              <div className="stat-label">Extreme Events</div>
              <div className="extreme-values">
                <div className="extreme-item">
                  <div className="stat-value">{stats.maxTemp}</div>
                  <div className="stat-unit">Degree Celsius</div>
                </div>
                <div className="extreme-item">
                  <div className="stat-value">{stats.maxWind}</div>
                  <div className="stat-unit">meters/second</div>
                </div>
                <div className="extreme-item">
                  <div className="stat-value">{stats.maxPrecip}</div>
                  <div className="stat-unit">millimeters</div>
                </div>
              </div>
            </div>
          </div>

          <div className="chart-card">
            <div className="chart-label">Time Series Vis</div>
            <div className="chart-wrapper">
              <canvas ref={canvasRef} width="600" height="250"></canvas>
            </div>
          </div>
        </div>

        <div className="map-section fade-up-delay-1">
          <h2>Select Location & Climate Variable</h2>
          
          <InteractiveMap 
            onLocationSelect={handleLocationSelect}
            selectedLocation={selectedLocation}
            mode={mapMode}
          />
          
          <div className="coordinate-inputs fade-up-delay-2">
            <div className="input-group">
              <label>Selection Mode</label>
              <select 
                value={mapMode}
                onChange={(e) => setMapMode(e.target.value)}
              >
                <option value="point">Point (Single Location)</option>
                <option value="polygon">Polygon (Area)</option>
              </select>
            </div>

            {mapMode === 'point' && (
              <>
                <div className="input-group">
                  <label>Latitude</label>
                  <input 
                    type="number" 
                    step="0.0001"
                    placeholder="Click map or enter" 
                    value={latitude}
                    onChange={(e) => setLatitude(e.target.value)}
                    onBlur={handleManualCoordinateChange}
                  />
                </div>
                <div className="input-group">
                  <label>Longitude</label>
                  <input 
                    type="number" 
                    step="0.0001"
                    placeholder="Click map or enter" 
                    value={longitude}
                    onChange={(e) => setLongitude(e.target.value)}
                    onBlur={handleManualCoordinateChange}
                  />
                </div>
              </>
            )}

            {mapMode === 'polygon' && (
              <div className="input-group full-width">
                <label>Polygon Coordinates</label>
                <input 
                  type="text" 
                  placeholder="Click points on map to create polygon" 
                  value={polygonCoordinates}
                  readOnly
                  style={{ fontSize: '0.8rem' }}
                />
              </div>
            )}

            <div className="input-group">
              <label>Variable</label>
              <select 
                value={variable}
                onChange={(e) => setVariable(e.target.value)}
              >
                <option value="tas">Temperature (tas)</option>
                <option value="pr">Precipitation (pr)</option>
                <option value="vas">Wind Speed (vas)</option>
              </select>
            </div>
            <div className="input-group">
              <label>Start Date</label>
              <input 
                type="date" 
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
              />
            </div>
            <div className="input-group">
              <label>End Date</label>
              <input 
                type="date" 
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
              />
            </div>
            <button 
              className="fetch-button"
              onClick={fetchClimateData}
              disabled={loading}
            >
              {loading ? 'Loading...' : 'Fetch Climate Data'}
            </button>
            
            {climateData && (
              <div className="action-buttons">
                <button 
                  className="action-btn analysis-btn"
                  onClick={goToAnalysis}
                >
                  Analyze with AI Chatbot
                </button>
                <button 
                  className="action-btn reports-btn"
                  onClick={goToReports}
                >
                  Generate Reports
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* AI Chatbot */}
      <Chatbot 
        latitude={latitude}
        longitude={longitude}
        startDate={startDate}
        endDate={endDate}
      />
    </div>
  )
}

export default Dashboard
