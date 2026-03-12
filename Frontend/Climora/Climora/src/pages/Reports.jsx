import { useState, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { climateAPI } from '../services/api'
import './Reports.css'

function Reports() {
  const location = useLocation()
  const navigate = useNavigate()
  
  // Get coordinates from Dashboard navigation state
  const dashboardData = location.state || {}
  
  const [latitude, setLatitude] = useState(dashboardData.latitude || '')
  const [longitude, setLongitude] = useState(dashboardData.longitude || '')
  const [variable, setVariable] = useState(dashboardData.variable || 'tas')
  const [startDate, setStartDate] = useState(dashboardData.startDate || '2000-01-01')
  const [endDate, setEndDate] = useState(dashboardData.endDate || '2020-12-31')
  const [loading, setLoading] = useState(false)
  const [reportInsights, setReportInsights] = useState(null)
  const [generatedFiles, setGeneratedFiles] = useState([])

  useEffect(() => {
    // If no coordinates provided, show message
    if (!latitude || !longitude) {
      console.log('No coordinates from Dashboard. User can enter manually.')
    }
  }, [latitude, longitude])

  const generateReport = async (reportType = 'both') => {
    if (!latitude || !longitude) {
      alert('Please enter latitude and longitude')
      return
    }

    setLoading(true)
    try {
      const params = {
        lat: latitude,
        lon: longitude,
        variable: variable,
        start_date: startDate,
        end_date: endDate,
        type: reportType
      }

      const response = await climateAPI.generateReport(params)
      
      console.log('Report generated:', response.data)
      setReportInsights(response.data)
      setGeneratedFiles(response.data.files || [])
      
      alert(`Report generated successfully!\n${response.data.message}`)
    } catch (error) {
      console.error('Error generating report:', error)
      alert(`Error: ${error.response?.data?.error || error.message || 'Failed to generate report'}`)
    } finally {
      setLoading(false)
    }
  }

  const downloadFile = (filename) => {
    climateAPI.downloadReport(filename)
  }

  return (
    <div className="reports-page">
      <video className="reports-video" autoPlay loop muted playsInline>
        <source src="/videos/Climora.mp4" type="video/mp4" />
      </video>
      <div className="reports-overlay"></div>
      
      <div className="reports-container">
        <div className="reports-header">
          <h1>Climate Data Reports</h1>
          <p>Generate comprehensive climate analysis reports with statistical insights</p>
          {dashboardData.latitude && dashboardData.longitude && (
            <div className="data-source-info">
              Using coordinates from Dashboard: {dashboardData.latitude}, {dashboardData.longitude}
            </div>
          )}
        </div>

        <div className="report-config-section">
          <h2>Report Configuration</h2>
          
          <div className="config-grid">
            <div className="config-group">
              <label>Latitude</label>
              <input 
                type="number" 
                step="0.0001"
                placeholder="Enter latitude" 
                value={latitude}
                onChange={(e) => setLatitude(e.target.value)}
              />
            </div>

            <div className="config-group">
              <label>Longitude</label>
              <input 
                type="number" 
                step="0.0001"
                placeholder="Enter longitude" 
                value={longitude}
                onChange={(e) => setLongitude(e.target.value)}
              />
            </div>

            <div className="config-group">
              <label>Climate Variable</label>
              <select 
                value={variable}
                onChange={(e) => setVariable(e.target.value)}
              >
                <option value="tas">Temperature</option>
                <option value="pr">Precipitation</option>
                <option value="vas">Wind Speed</option>
              </select>
            </div>

            <div className="config-group">
              <label>Start Date</label>
              <input 
                type="date" 
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
              />
            </div>

            <div className="config-group">
              <label>End Date</label>
              <input 
                type="date" 
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
              />
            </div>
          </div>

          <div className="report-actions">
            <button 
              className="report-btn primary"
              onClick={() => generateReport('both')}
              disabled={loading}
            >
              {loading ? 'Generating...' : 'Generate Full Report (CSV + Analysis)'}
            </button>
            <button 
              className="report-btn secondary"
              onClick={() => generateReport('csv')}
              disabled={loading}
            >
              Generate CSV Only
            </button>
            <button 
              className="report-btn secondary"
              onClick={() => generateReport('text')}
              disabled={loading}
            >
              Generate Analysis Report Only
            </button>
          </div>
        </div>

        {generatedFiles.length > 0 && (
          <div className="generated-files-section">
            <h2>Generated Files</h2>
            <div className="files-list">
              {generatedFiles.map((file, idx) => (
                <div key={idx} className="file-item">
                  <div className="file-info">
                    <span className="file-type">{file.type.toUpperCase()}</span>
                    <span className="file-name">{file.filename}</span>
                  </div>
                  <button 
                    className="download-btn"
                    onClick={() => downloadFile(file.filename)}
                  >
                    Download
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {reportInsights && reportInsights.statistics && (
          <div className="statistics-section">
            <h2>Statistical Summary</h2>
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-label">Mean</div>
                <div className="stat-value">{reportInsights.statistics.mean?.toFixed(2)}</div>
              </div>
              <div className="stat-card">
                <div className="stat-label">Median</div>
                <div className="stat-value">{reportInsights.statistics.median?.toFixed(2)}</div>
              </div>
              <div className="stat-card">
                <div className="stat-label">Std Dev</div>
                <div className="stat-value">{reportInsights.statistics.std?.toFixed(2)}</div>
              </div>
              <div className="stat-card">
                <div className="stat-label">Minimum</div>
                <div className="stat-value">{reportInsights.statistics.min?.toFixed(2)}</div>
              </div>
              <div className="stat-card">
                <div className="stat-label">Maximum</div>
                <div className="stat-value">{reportInsights.statistics.max?.toFixed(2)}</div>
              </div>
              <div className="stat-card">
                <div className="stat-label">Range</div>
                <div className="stat-value">{reportInsights.statistics.range?.toFixed(2)}</div>
              </div>
            </div>
          </div>
        )}

        {reportInsights && reportInsights.insights && (
          <div className="insights-section">
            <h2>Key Insights</h2>
            <div className="insights-list">
              {reportInsights.insights.map((insight, idx) => (
                <div key={idx} className="insight-item">
                  <span className="insight-number">{idx + 1}</span>
                  <p>{insight}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Reports
