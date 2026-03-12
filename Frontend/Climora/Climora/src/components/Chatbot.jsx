import { useState, useEffect, useRef } from 'react';
import { chatbotAPI } from '../services/api';
import './Chatbot.css';

const Chatbot = ({ latitude, longitude, startDate, endDate }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [analysisId, setAnalysisId] = useState(null);
  const [selectedUserType, setSelectedUserType] = useState(null);
  const [loading, setLoading] = useState(false);
  const [climateData, setClimateData] = useState(null);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (latitude && longitude) {
      analyzeLocation();
    }
  }, [latitude, longitude, startDate, endDate]);

  const analyzeLocation = async () => {
    setLoading(true);
    addMessage('bot', 'Analyzing climate data for your location...');

    try {
      const response = await chatbotAPI.analyzeLocation({
        latitude: parseFloat(latitude),
        longitude: parseFloat(longitude),
        start_date: startDate || '2000-01-01',
        end_date: endDate || '2020-12-31',
      });

      if (response.data.success) {
        setAnalysisId(response.data.analysis_id);
        setClimateData(response.data.climate_data);

        const climate = response.data.climate_data.climate_summary;
        const risks = response.data.climate_data.risk_scores;

        let message = `Climate analysis complete for ${latitude}°N, ${longitude}°E!\n\n`;
        message += `📊 Climate Summary:\n`;
        if (climate.avg_temperature) message += `• Temperature: ${climate.avg_temperature}°C\n`;
        if (climate.annual_rainfall) message += `• Rainfall: ${climate.annual_rainfall} mm/year\n`;
        if (climate.avg_wind_speed) message += `• Wind Speed: ${climate.avg_wind_speed} m/s\n`;
        message += `\n⚠️ Risk Assessment:\n`;
        message += `• Flood Risk: ${risks.flood_risk}\n`;
        message += `• Heat Risk: ${risks.heat_risk}\n`;
        message += `• Wind Risk: ${risks.wind_risk}\n`;
        message += `\nPlease select your role to get personalized recommendations!`;

        setMessages(prev => prev.slice(0, -1));
        addMessage('bot', message);
      } else {
        addMessage('bot', `Error: ${response.data.error}`);
      }
    } catch (error) {
      addMessage('bot', `Error analyzing location: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const selectUserType = async (type) => {
    if (!analysisId) {
      addMessage('bot', 'Please select a location first!');
      return;
    }

    setSelectedUserType(type);
    const typeLabels = {
      farmer: '🌾 Farmer',
      architect: '🏗️ Architect',
      planner: '🏙️ Planner',
      researcher: '🔬 Researcher',
    };

    addMessage('user', `I am a ${typeLabels[type]}`);
    addMessage('bot', 'Generating personalized recommendations...');
    setLoading(true);

    try {
      const response = await chatbotAPI.getRecommendations({
        analysis_id: analysisId,
        user_type: type,
      });

      if (response.data.success) {
        setMessages(prev => prev.slice(0, -1));
        addMessage('bot', response.data.recommendations);
      } else {
        addMessage('bot', `Error: ${response.data.error}`);
      }
    } catch (error) {
      addMessage('bot', `Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const sendMessage = async () => {
    if (!inputMessage.trim()) return;

    addMessage('user', inputMessage);
    setInputMessage('');
    addMessage('bot', 'Thinking...');
    setLoading(true);

    try {
      const response = await chatbotAPI.sendMessage({
        message: inputMessage,
        analysis_id: analysisId,
      });

      if (response.data.success) {
        setMessages(prev => prev.slice(0, -1));
        addMessage('bot', response.data.response);
      } else {
        addMessage('bot', `Error: ${response.data.error}`);
      }
    } catch (error) {
      addMessage('bot', `Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const addMessage = (sender, text) => {
    setMessages(prev => [...prev, { sender, text, timestamp: new Date() }]);
  };

  return (
    <>
      <button
        className="chatbot-button"
        onClick={() => setIsOpen(!isOpen)}
        title="AI Climate Advisor"
      >
        🤖
      </button>

      {isOpen && (
        <div className="chatbot-panel">
          <div className="chatbot-header">
            <span>🌍 AI Climate Advisor</span>
            <button className="chatbot-close" onClick={() => setIsOpen(false)}>
              ×
            </button>
          </div>

          <div className="chatbot-location-info">
            <div>
              <strong>📍 Location:</strong>{' '}
              {latitude && longitude
                ? `${latitude}°N, ${longitude}°E`
                : 'Select a point on the map'}
            </div>
            <div>
              <strong>📅 Period:</strong> {startDate || '2000-01-01'} to {endDate || '2020-12-31'}
            </div>
          </div>

          {analysisId && !selectedUserType && (
            <div className="user-type-selector">
              <div style={{ fontWeight: 600, marginBottom: 10 }}>
                Select Your Role:
              </div>
              <div className="user-type-buttons">
                <button onClick={() => selectUserType('farmer')}>
                  🌾 Farmer
                </button>
                <button onClick={() => selectUserType('architect')}>
                  🏗️ Architect
                </button>
                <button onClick={() => selectUserType('planner')}>
                  🏙️ Planner
                </button>
                <button onClick={() => selectUserType('researcher')}>
                  🔬 Researcher
                </button>
              </div>
            </div>
          )}

          <div className="chatbot-messages">
            {messages.length === 0 && (
              <div className="chat-message bot">
                Welcome! 👋 Select a location on the map and I'll provide
                climate-based recommendations tailored to your needs.
              </div>
            )}
            {messages.map((msg, index) => (
              <div key={index} className={`chat-message ${msg.sender}`}>
                {msg.text.split('\n').map((line, i) => (
                  <span key={i}>
                    {line}
                    {i < msg.text.split('\n').length - 1 && <br />}
                  </span>
                ))}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <div className="chatbot-input-area">
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
              placeholder="Ask me anything..."
              disabled={!selectedUserType || loading}
            />
            <button
              onClick={sendMessage}
              disabled={!selectedUserType || loading || !inputMessage.trim()}
            >
              Send
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Chatbot;
