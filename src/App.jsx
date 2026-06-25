import "./App.css";

function App() {
  return (
    <div className="container">
      <div className="weather-card">

        <div className="header">
          <span className="menu">☰</span>
          <h2>TODAY</h2>
        </div>

        <p className="date">SATURDAY 19 MARCH 2016</p>

        <div className="weather-icon">
          <div className="sun"></div>

          <div className="cloud cloud1"></div>

          <div className="cloud cloud2"></div>
        </div>

        <div className="temperature">
          <h1>20°</h1>

          <div className="weather-info">
            <h3>Partly Cloudy</h3>

            <p>
              Slightly humid with a gentle
              <br />
              breeze in Pittsburgh.
            </p>
          </div>
        </div>

        <hr />

        <div className="days">

          <div className="day">
            <span>Sunday</span>

            <div className="yellow-dot"></div>
          </div>

          <div className="day">
            <span>Monday</span>

            <div className="blue-dots">
              <span></span>
              <span></span>
              <span></span>
              <span></span>
              <span></span>
              <span></span>
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}

export default App;