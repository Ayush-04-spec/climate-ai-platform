import { useEffect, useRef, useState } from 'react'
import InteractiveMap from '../components/InteractiveMap'
import { climateAPI } from '../services/api'
import './Compare.css'

function Compare() {
  const canvasRef = useRef(null)
  
  // Location 1 state
  const [lat1, setLat1] = useState('')
  const [lon1, setLon1] = useState('')
  const [data1, setData1] = useState(null)
  const [loading1, setLoading1] = useState(false)
  const [selectedLoc1, setSelectedLoc1] = useState(null)
  
  // Location 2 state
  const [lat2, setLat2] = useState('')
  const [lon2, setLon2] = useState('')
  const [data2, setData2] = useState(null)
  const [loading2, setLoading2] = useState(false)
  const [selectedLoc2, setSelectedLoc2] = useState(null)
  
  // Common parameters
  const [variable, setVariable] = useState('tas')
  const [startDate, setStartDate] = useState('2000-01-01')
  const [endDate, setEndDate] = useState('2020-12-31')
  const [activeMap, setActiveMap] = useState(1) // Which map is active for selection

  const handleLocation1Select = (location) => {
    if (location.type === 'point') {
      setLat1(location.lat.toFixed(4))
      setLon1(location.lng.toFixed(4))
      setSelectedLoc1({ lat: location.lat, lng: location.lng })
    }
  }

  const handleLocation2Select = (location) => {
    if (location.type === 'point') {
      setLat2(location.lat.toFixed(4))
      setLon2(location.lng.toFixed(4))
      setSelectedLoc2({ lat: location.lat, lng: location.lng })
    }
  }

  const fetchLocation1Data = async () => {
    if (!lat1 || !lon1) {
      alert('Please select location 1 on the map or enter coordinates')
      return
    }

    setLoading1(true)
    try {
      const response = await climateAPI.getTimeSeries({
        lat: lat1,
        lon: lon1,
        variable: variable,
        start_date: startDate,
        end_date: endDate
      })
      setData1(response.data)
      drawComparisonChart(response.data, data2)
    } catch (error) {
      console.error('Error fetching location 1 data:', error)
      alert(`Error: ${error.response?.data?.error || 'Failed to fetch data'}`)
    } finally {
      setLoading1(false)
    }
  }

  const fetchLocation2Data = async () => {
    if (!lat2 || !lon2) {
      alert('Please select location 2 on the map or enter coordinates')
      return
    }

    setLoading2(true)
    try {
      const response = await climateAPI.getTimeSeries({
        lat: lat2,
        lon: lon2,
        variable: variable,
        start_date: startDate,
        end_date: endDate
      })
      setData2(response.data)
      drawComparisonChart(data1, response.data)
    } catch (error) {
      console.error('Error fetching location 2 data:', error)
      alert(`Error: ${error.response?.data?.error || 'Failed to fetch data'}`)
    } finally {
      setLoading2(false)
    }
  }

  const fetchBothLocations = async () => {
    if (!lat1 || !lon1 || !lat2 || !lon2) {
      alert('Please select both locations')
      return
    }

    setLoading1(true)
    setLoading2(true)

    try {
      const [response1, response2] = await Promise.all([
        climateAPI.getTimeSeries({
          lat: lat1,
          lon: lon1,
          variable: variable,
          start_date: startDate,
          end_date: endDate
        }),
        climateAPI.getTimeSeries({
          lat: lat2,
          lon: lon2,
          variable: variable,
          start_date: startDate,
          end_date: endDate
        })
      ])

      setData1(response1.data)
      setData2(response2.data)
      drawComparisonChart(response1.data, response2.data)
    } catch (error) {
      console.error('Error fetching data:', error)
      alert(`Error: ${error.response?.data?.error || 'Failed to fetch data'}`)
    } finally {
      setLoading1(false)
      setLoading2(false)
    }
  }

  const drawComparisonChart = (dataset1, dataset2) => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    const width = canvas.width
    const height = canvas.height

    // Clear canvas
    ctx.fillStyle = 'white'
    ctx.fillRect(0, 0, width, height)

    if (!dataset1 && !dataset2) {
      ctx.fillStyle = '#666'
      ctx.font = '16px Poppins'
      ctx.textAlign = 'center'
      ctx.fillText('Fetch data for both locations to compare', width / 2, height / 2)
      return
    }

    const varMap = { tas: 't2m', pr: 'tp', vas: 'v10' }
    const actualVar = varMap[variable] || variable

    // Prepare data
    const chartData1 = dataset1 ? dataset1.slice(0, 30).map(d => d[actualVar]).filter(v => v != null) : []
    const chartData2 = dataset2 ? dataset2.slice(0, 30).map(d => d[actualVar]).filter(v => v != null) : []

    if (chartData1.length === 0 && chartData2.length === 0) {
      ctx.fillStyle = '#666'
      ctx.font = '16px Poppins'
      ctx.textAlign = 'center'
      ctx.fillText('No valid data for selected variable', width / 2, height / 2)
      return
    }

    // Calculate chart area
    const chartLeft = 60
    const chartRight = width - 30
    const chartTop = 40
    const chartBottom = height - 50
    const chartWidth = chartRight - chartLeft
    const chartHeight = chartBottom - chartTop

    // Find global min/max for consistent scale
    const allValues = [...chartData1, ...chartData2]
    const maxValue = Math.max(...allValues)
    const minValue = Math.min(...allValues)
    const range = maxValue - minValue || 1

    // Draw grid lines
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.1)'
    ctx.lineWidth = 1
    for (let i = 0; i <= 5; i++) {
      const y = chartTop + (chartHeight / 5) * i
      ctx.beginPath()
      ctx.moveTo(chartLeft, y)
      ctx.lineTo(chartRight, y)
      ctx.stroke()
    }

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

    // Draw Location 1 data (Blue)
    if (chartData1.length > 0) {
      const xStep1 = chartWidth / (chartData1.length - 1)
      
      ctx.strokeStyle = '#0063B2'
      ctx.lineWidth = 3
      ctx.beginPath()
      
      chartData1.forEach((value, index) => {
        const x = chartLeft + index * xStep1
        const y = chartBottom - ((value - minValue) / range) * chartHeight
        if (index === 0) {
          ctx.moveTo(x, y)
        } else {
          ctx.lineTo(x, y)
        }
      })
      ctx.stroke()

      // Draw points for Location 1
      ctx.fillStyle = '#5B8DEF'
      chartData1.forEach((value, index) => {
        const x = chartLeft + index * xStep1
        const y = chartBottom - ((value - minValue) / range) * chartHeight
        ctx.beginPath()
        ctx.arc(x, y, 4, 0, Math.PI * 2)
        ctx.fill()
      })
    }

    // Draw Location 2 data (Red)
    if (chartData2.length > 0) {
      const xStep2 = chartWidth / (chartData2.length - 1)
      
      ctx.strokeStyle = '#DC2626'
      ctx.lineWidth = 3
      ctx.beginPath()
      
      chartData2.forEach((value, index) => {
        const x = chartLeft + index * xStep2
        const y = chartBottom - ((value - minValue) / range) * chartHeight
        if (index === 0) {
          ctx.moveTo(x, y)
        } else {
          ctx.lineTo(x, y)
        }
      })
      ctx.stroke()

      // Draw points for Location 2
      ctx.fillStyle = '#EF4444'
      chartData2.forEach((value, index) => {
        const x = chartLeft + index * xStep2
        const y = chartBottom - ((value - minValue) / range) * chartHeight
        ctx.beginPath()
        ctx.arc(x, y, 4, 0, Math.PI * 2)
        ctx.fill()
      })
    }

    // Draw axes
    ctx.strokeStyle = '#000'
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.moveTo(chartLeft, chartTop)
    ctx.lineTo(chartLeft, chartBottom)
    ctx.lineTo(chartRight, chartBottom)
    ctx.stroke()

    // Draw title
    ctx.fillStyle = '#000'
    ctx.font = 'bold 14px Poppins'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'top'
    const varNames = { tas: 'Temperature', pr: 'Precipitation', vas: 'Wind Speed' }
    ctx.fillText(`${varNames[variable] || variable} Comparison`, width / 2, 10)

    // Draw legend
    ctx.font = '12px Poppins'
    ctx.textAlign = 'left'
    
    // Location 1 legend
    ctx.fillStyle = '#0063B2'
    ctx.fillRect(chartLeft, chartBottom + 20, 15, 15)
    ctx.fillStyle = '#000'
    ctx.fillText(`Location 1 (${lat1}, ${lon1})`, chartLeft + 20, chartBottom + 22)
    
    // Location 2 legend
    ctx.fillStyle = '#DC2626'
    ctx.fillRect(chartLeft + 250, chartBottom + 20, 15, 15)
    ctx.fillStyle = '#000'
    ctx.fillText(`Location 2 (${lat2}, ${lon2})`, chartLeft + 270, chartBottom + 22)
  }

  useEffect(() => {
    drawComparisonChart(null, null)
  }, [])

  useEffect(() => {
    if (data1 || data2) {
      drawComparisonChart(data1, data2)
    }
  }, [variable])

  return (
    <div className="compare-page">
      <video className="compare-video" autoPlay loop muted playsInline>
        <source src="/videos/Climora.mp4" type="video/mp4" />
      </video>
      <div className="compare-overlay"></div>

      <div className="compare-container">
        <div className="compare-header">
          <h1>Compare Climate Data</h1>
          <p>Select two locations to compare their climate patterns</p>
        </div>

        <div className="comparison-chart-section">
          <div className="chart-card">
            <canvas ref={canvasRef} width="800" height="400"></canvas>
          </div>
        </div>

        <div className="locations-grid">
          {/* Location 1 */}
          <div className="location-card">
            <h2>Location 1</h2>
            
            <div className="map-wrapper">
              <InteractiveMap 
                onLocationSelect={handleLocation1Select}
                selectedLocation={selectedLoc1}
                mode="point"
              />
            </div>

            <div className="location-inputs">
              <div className="input-group">
                <label>Latitude</label>
                <input 
                  type="number" 
                  step="0.0001"
                  placeholder="Click map or enter" 
                  value={lat1}
                  onChange={(e) => setLat1(e.target.value)}
                />
              </div>
              <div className="input-group">
                <label>Longitude</label>
                <input 
                  type="number" 
                  step="0.0001"
                  placeholder="Click map or enter" 
                  value={lon1}
                  onChange={(e) => setLon1(e.target.value)}
                />
              </div>
              <button 
                className="fetch-btn location1-btn"
                onClick={fetchLocation1Data}
                disabled={loading1}
              >
                {loading1 ? 'Loading...' : 'Fetch Location 1'}
              </button>
            </div>
          </div>

          {/* Location 2 */}
          <div className="location-card">
            <h2>Location 2</h2>
            
            <div className="map-wrapper">
              <InteractiveMap 
                onLocationSelect={handleLocation2Select}
                selectedLocation={selectedLoc2}
                mode="point"
              />
            </div>

            <div className="location-inputs">
              <div className="input-group">
                <label>Latitude</label>
                <input 
                  type="number" 
                  step="0.0001"
                  placeholder="Click map or enter" 
                  value={lat2}
                  onChange={(e) => setLat2(e.target.value)}
                />
              </div>
              <div className="input-group">
                <label>Longitude</label>
                <input 
                  type="number" 
                  step="0.0001"
                  placeholder="Click map or enter" 
                  value={lon2}
                  onChange={(e) => setLon2(e.target.value)}
                />
              </div>
              <button 
                className="fetch-btn location2-btn"
                onClick={fetchLocation2Data}
                disabled={loading2}
              >
                {loading2 ? 'Loading...' : 'Fetch Location 2'}
              </button>
            </div>
          </div>
        </div>

        {/* Common Parameters */}
        <div className="common-params">
          <h3>Common Parameters</h3>
          <div className="params-grid">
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
              className="fetch-both-btn"
              onClick={fetchBothLocations}
              disabled={loading1 || loading2}
            >
              {(loading1 || loading2) ? 'Loading...' : 'Fetch Both Locations'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Compare
