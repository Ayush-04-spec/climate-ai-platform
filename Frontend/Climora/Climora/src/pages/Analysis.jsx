import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { climateAPI, chatbotAPI } from '../services/api'
import './Analysis.css'

function Analysis() {
  const location = useLocation()
  const canvasRef = useRef(null)
  const messagesEndRef = useRef(null)
  
  // Get data from Dashboard
  const dashboardData = location.state || {}
  
  const [latitude, setLatitude] = useState(dashboardData.latitude || '')
  const [longitude, setLongitude] = useState(dashboardData.longitude || '')
  const [variable, setVariable] = useState(dashboardData.variable || 'tas')
  const [startDate, setStartDate] = useState(dashboardData.startDate || '2000-01-01')
  const [endDate, setEndDate] = useState(dashboardData.endDate || '2020-12-31')
  const [climateData, setClimateData] = useState(dashboardData.climateData || null)
  
  // Chatbot state
  const [messages, setMessages] = useState([])
  const [inputMessage, setInputMessage] = useState('')
  const [selectedUserType, setSelectedUserType] = useState(null)
  const [selectedLanguage, setSelectedLanguage] = useState('en')
  const [loading, setLoading] = useState(false)

  const userTypes = [
    { id: 'farmer', label: 'Farmer' },
    { id: 'architect', label: 'Architect' },
    { id: 'urban_planner', label: 'Urban Planner' },
    { id: 'researcher', label: 'Researcher' }
  ]

  const languages = [
    { code: 'en', name: 'English' },
    { code: 'es', name: 'Spanish' },
    { code: 'fr', name: 'French' },
    { code: 'de', name: 'German' },
    { code: 'hi', name: 'Hindi' },
    { code: 'mr', name: 'Marathi' },
    { code: 'zh', name: 'Chinese' },
    { code: 'ar', name: 'Arabic' },
    { code: 'pt', name: 'Portuguese' },
    { code: 'ru', name: 'Russian' },
    { code: 'ja', name: 'Japanese' }
  ]

  useEffect(() => {
    if (climateData) {
      drawChart(climateData)
    }
  }, [climateData, variable])

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const drawChart = (data) => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    const width = canvas.width
    const height = canvas.height

    ctx.fillStyle = 'white'
    ctx.fillRect(0, 0, width, height)

    if (!data || data.length === 0) {
      ctx.fillStyle = '#666'
      ctx.font = '16px Poppins'
      ctx.textAlign = 'center'
      ctx.fillText('No data available', width / 2, height / 2)
      return
    }

    const varMap = { tas: 't2m', pr: 'tp', vas: 'v10' }
    const actualVar = varMap[variable] || variable
    const chartData = data.slice(0, 30).map(d => d[actualVar]).filter(v => v != null)
    
    if (chartData.length === 0) {
      ctx.fillStyle = '#666'
      ctx.font = '16px Poppins'
      ctx.textAlign = 'center'
      ctx.fillText('No valid data for selected variable', width / 2, height / 2)
      return
    }

    ctx.strokeStyle = 'rgba(0, 0, 0, 0.1)'
    ctx.lineWidth = 1
    for (let i = 0; i <= 5; i++) {
      const y = (height / 5) * i
      ctx.beginPath()
      ctx.moveTo(40, y)
      ctx.lineTo(width - 20, y)
      ctx.stroke()
    }

    const chartLeft = 60
    const chartRight = width - 30
    const chartTop = 20
    const chartBottom = height - 30
    const chartWidth = chartRight - chartLeft
    const chartHeight = chartBottom - chartTop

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

    ctx.fillStyle = '#5B8DEF'
    chartData.forEach((value, index) => {
      const x = chartLeft + index * xStep
      const y = chartBottom - ((value - minValue) / range) * chartHeight
      ctx.beginPath()
      ctx.arc(x, y, 5, 0, Math.PI * 2)
      ctx.fill()
      
      ctx.strokeStyle = 'white'
      ctx.lineWidth = 2
      ctx.stroke()
    })

    ctx.fillStyle = '#000'
    ctx.font = '12px Poppins'
    ctx.textAlign = 'right'
    ctx.textBaseline = 'middle'
    for (let i = 0; i <= 5; i++) {
      const y = chartTop + (chartHeight / 5) * i
      const value = (maxValue - (i * range / 5)).toFixed(1)
      ctx.fillText(value, chartLeft - 10, y)
    }

    ctx.textAlign = 'center'
    ctx.textBaseline = 'top'
    chartData.forEach((value, index) => {
      if (index % 5 === 0 || index === chartData.length - 1) {
        const x = chartLeft + index * xStep
        ctx.fillText(`#${index + 1}`, x, chartBottom + 5)
      }
    })

    ctx.strokeStyle = '#000'
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.moveTo(chartLeft, chartTop)
    ctx.lineTo(chartLeft, chartBottom)
    ctx.lineTo(chartRight, chartBottom)
    ctx.stroke()

    ctx.fillStyle = '#000'
    ctx.font = 'bold 14px Poppins'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'top'
    const varNames = { tas: 'Temperature', pr: 'Precipitation', vas: 'Wind Speed' }
    ctx.fillText(`${varNames[variable] || variable} Time Series`, width / 2, 5)
  }

  const addMessage = (sender, text) => {
    setMessages(prev => [...prev, { sender, text, timestamp: new Date() }])
  }

  const calculateClimateStats = () => {
    if (!climateData || climateData.length === 0) {
      return {}
    }

    const varMap = { tas: 't2m', pr: 'tp', vas: 'v10' }
    const actualVar = varMap[variable] || variable
    const values = climateData.map(d => d[actualVar]).filter(v => v != null && !isNaN(v))
    
    if (values.length === 0) {
      return {}
    }

    const sum = values.reduce((a, b) => a + b, 0)
    const mean = sum / values.length
    
    const sortedValues = [...values].sort((a, b) => a - b)
    const median = sortedValues.length % 2 === 0
      ? (sortedValues[sortedValues.length / 2 - 1] + sortedValues[sortedValues.length / 2]) / 2
      : sortedValues[Math.floor(sortedValues.length / 2)]
    
    const min = Math.min(...values)
    const max = Math.max(...values)
    
    const variance = values.reduce((acc, val) => acc + Math.pow(val - mean, 2), 0) / values.length
    const std = Math.sqrt(variance)
    
    return {
      mean: mean.toFixed(2),
      median: median.toFixed(2),
      min: min.toFixed(2),
      max: max.toFixed(2),
      std: std.toFixed(2),
      count: values.length
    }
  }

  const sendMessage = async () => {
    if (!inputMessage.trim()) return
    if (!selectedUserType) {
      alert('Please select a user type first')
      return
    }

    const userMessage = inputMessage
    setInputMessage('')
    addMessage('user', userMessage)
    setLoading(true)

    try {
      const climateStats = calculateClimateStats()
      
      const response = await chatbotAPI.sendMessage({
        message: userMessage,
        user_type: selectedUserType,
        latitude: parseFloat(latitude) || null,
        longitude: parseFloat(longitude) || null,
        start_date: startDate,
        end_date: endDate,
        language: selectedLanguage,
        climate_stats: climateStats
      })

      if (response.data.response) {
        addMessage('bot', response.data.response)
      } else {
        addMessage('bot', 'Sorry, I could not process your request.')
      }
    } catch (error) {
      console.error('Error sending message:', error)
      addMessage('bot', 'Error: Unable to get response. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  return (
    <div className="analysis-page">
      <video className="analysis-video" autoPlay loop muted playsInline>
        <source src="/videos/Climora.mp4" type="video/mp4" />
      </video>
      <div className="analysis-overlay"></div>

      <div className="analysis-container">
        <div className="analysis-header">
          <h1>Climate Data Analysis</h1>
          <p>Interactive AI-powered climate analysis with multilingual support</p>
          {dashboardData.latitude && dashboardData.longitude && (
            <div className="data-source-info">
              Using data from Dashboard: {dashboardData.latitude}, {dashboardData.longitude}
            </div>
          )}
        </div>

        <div className="analysis-grid">
          <div className="visualization-section">
            <h2>Data Visualization</h2>
            <div className="chart-container">
              <canvas ref={canvasRef} width="600" height="300"></canvas>
            </div>
            {!climateData && (
              <div className="no-data-message">
                <p>No climate data loaded. Please fetch data from the Dashboard first.</p>
              </div>
            )}
          </div>

          <div className="chatbot-section">
            <h2>AI Climate Advisor</h2>
            
            <div className="chatbot-controls">
              <div className="control-group">
                <label>Select User Type:</label>
                <div className="user-type-buttons">
                  {userTypes.map(type => (
                    <button
                      key={type.id}
                      className={`user-type-btn ${selectedUserType === type.id ? 'active' : ''}`}
                      onClick={() => setSelectedUserType(type.id)}
                    >
                      {type.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="control-group">
                <label>Language:</label>
                <select 
                  value={selectedLanguage}
                  onChange={(e) => setSelectedLanguage(e.target.value)}
                  className="language-select"
                >
                  {languages.map(lang => (
                    <option key={lang.code} value={lang.code}>
                      {lang.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="chat-messages">
              {messages.length === 0 && (
                <div className="welcome-message">
                  <p>Welcome! Select a user type and language, then ask me anything about climate data.</p>
                </div>
              )}
              {messages.map((msg, idx) => (
                <div key={idx} className={`message ${msg.sender}`}>
                  <div className="message-content">{msg.text}</div>
                </div>
              ))}
              {loading && (
                <div className="message bot">
                  <div className="message-content typing">Thinking...</div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <div className="chat-input-container">
              <textarea
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask about climate patterns, risks, recommendations..."
                rows="3"
                disabled={!selectedUserType}
              />
              <button 
                onClick={sendMessage}
                disabled={!inputMessage.trim() || !selectedUserType || loading}
                className="send-button"
              >
                Send
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Analysis
