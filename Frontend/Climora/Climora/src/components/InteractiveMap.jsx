import { useEffect, useRef, useState } from 'react'
import { MapContainer, TileLayer, Marker, Popup, useMapEvents, Polygon } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import './InteractiveMap.css'

// Fix for default marker icons in React-Leaflet
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
})

// Component to handle map clicks
function MapClickHandler({ onLocationSelect, mode }) {
  const [polygonPoints, setPolygonPoints] = useState([])

  useMapEvents({
    click(e) {
      const { lat, lng } = e.latlng
      
      if (mode === 'point') {
        onLocationSelect({ lat, lng, type: 'point' })
        setPolygonPoints([])
      } else if (mode === 'polygon') {
        const newPoints = [...polygonPoints, [lat, lng]]
        setPolygonPoints(newPoints)
        onLocationSelect({ points: newPoints, type: 'polygon' })
      }
    },
  })

  return polygonPoints.length > 0 ? (
    <Polygon positions={polygonPoints} color="blue" />
  ) : null
}

function InteractiveMap({ onLocationSelect, selectedLocation, mode = 'point' }) {
  const [mapMode, setMapMode] = useState(mode)
  const [currentLocation, setCurrentLocation] = useState(null)

  useEffect(() => {
    setMapMode(mode)
  }, [mode])

  const handleLocationSelect = (location) => {
    setCurrentLocation(location)
    if (onLocationSelect) {
      onLocationSelect(location)
    }
  }

  const clearPolygon = () => {
    setCurrentLocation(null)
    if (onLocationSelect) {
      onLocationSelect({ points: [], type: 'polygon' })
    }
  }

  // Default center: India
  const defaultCenter = [20.5937, 78.9629]
  const defaultZoom = 5

  return (
    <div className="interactive-map-wrapper">
      <div className="map-controls">
        <button
          className={`map-mode-btn ${mapMode === 'point' ? 'active' : ''}`}
          onClick={() => setMapMode('point')}
        >
          Point Selection
        </button>
        <button
          className={`map-mode-btn ${mapMode === 'polygon' ? 'active' : ''}`}
          onClick={() => setMapMode('polygon')}
        >
          Polygon Selection
        </button>
        {mapMode === 'polygon' && currentLocation?.points?.length > 0 && (
          <button className="map-mode-btn clear-btn" onClick={clearPolygon}>
            Clear Polygon ({currentLocation.points.length} points)
          </button>
        )}
      </div>

      <MapContainer
        center={selectedLocation ? [selectedLocation.lat, selectedLocation.lng] : defaultCenter}
        zoom={defaultZoom}
        style={{ height: '400px', width: '100%', borderRadius: '1rem' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        <MapClickHandler onLocationSelect={handleLocationSelect} mode={mapMode} />
        
        {selectedLocation && mapMode === 'point' && (
          <Marker position={[selectedLocation.lat, selectedLocation.lng]}>
            <Popup>
              Selected Location<br />
              Lat: {selectedLocation.lat.toFixed(4)}<br />
              Lng: {selectedLocation.lng.toFixed(4)}
            </Popup>
          </Marker>
        )}

        {currentLocation?.type === 'polygon' && currentLocation.points.length > 0 && (
          <Polygon positions={currentLocation.points} color="blue" fillColor="lightblue" fillOpacity={0.3}>
            <Popup>
              Polygon Area<br />
              {currentLocation.points.length} points selected
            </Popup>
          </Polygon>
        )}
      </MapContainer>

      <div className="map-info">
        {mapMode === 'point' && (
          <p>Click anywhere on the map to select a point</p>
        )}
        {mapMode === 'polygon' && (
          <p>Click multiple points to create a polygon area. Click "Clear Polygon" to start over.</p>
        )}
      </div>
    </div>
  )
}

export default InteractiveMap
