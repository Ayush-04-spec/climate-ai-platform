function Home() {
  return (
    <>
      <section className="hero">
        <video className="hero-video" autoPlay loop muted playsInline>
          <source src="/videos/Climora.mp4" type="video/mp4" />
        </video>
        <div className="hero-overlay"></div>

        <div className="hero-content">
          <h1 className="fade-up">CLIMORA</h1>
          <p className="fade-up-delay-1">
            Interactively visualize temperature, rainfall, and wind data using
            global climate datasets. Turn complex environmental data into clear,
            actionable insights.
          </p>
          <button className="cta-button fade-up-delay-2">Get Started</button>
        </div>
      </section>

      <section className="features">
        <div className="feature-card fade-up">
          <img src="/images/Insights.png" alt="Climate Insights" />
        </div>
        <div className="feature-card fade-up-delay-1">
          <img src="/images/Dataset.png" alt="Years of Data" />
        </div>
        <div className="feature-card fade-up-delay-2">
          <img src="/images/NetCDF.png" alt="NetCDF Data Processing" />
        </div>
      </section>

      <section className="methods">
        <div className="methods-container fade-up">
          <div className="method-card">
            <div className="method-header">
              <div className="method-icon">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="white">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                </svg>
              </div>
              <h3>Pinpoint Method</h3>
            </div>
            <p className="method-description">
              The Pinpoint service allows users to extract climate data for a specific location selected on the map. The system receives the latitude and longitude, finds the nearest grid cell in the NetCDF dataset, and retrieves the climate values for that variable and time. The data is then filtered by the chosen time range and converted into a time-series that can be visualized using graphs.
            </p>
            <ul className="method-features">
              <li>Provides precise climate data for a specific location</li>
              <li>Useful for cities, weather stations, and infrastructure sites</li>
              <li>Enables quick extraction of localized climate trends</li>
              <li>Requires minimal computation since only one grid cell is used</li>
            </ul>
            <button className="method-button">Use</button>
          </div>

          <div className="method-card">
            <div className="method-header">
              <div className="method-icon">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="white">
                  <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V7.3l7-3.11v8.8z"/>
                </svg>
              </div>
              <h3>Polygon Method</h3>
            </div>
            <p className="method-description">
              The Polygon service allows users to analyze climate data across a selected region by drawing a polygon on the map. The system identifies all grid cells within the region, extracts their climate data, and aggregates the values to generate a regional climate time-series. This provides a more comprehensive understanding of climate patterns across larger geographic areas.
            </p>
            <ul className="method-features">
              <li>Enables climate analysis for entire regions</li>
              <li>Provides average climate trends across multiple locations</li>
              <li>Useful for urban planning and environmental studies</li>
              <li>Captures spatial climate variation across an area</li>
            </ul>
            <button className="method-button">Use</button>
          </div>
        </div>
      </section>
    </>
  )
}

export default Home
