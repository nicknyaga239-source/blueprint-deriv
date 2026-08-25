import React from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

function App() {
  return (
    <div className="app">
      <aside className="sidebar">
        <h1>BLUEPRINT</h1>
        <p className="subtitle">DERIV ANALYZER</p>

        <nav>
          <button className="active">Dashboard</button>
          <button>Markets</button>
          <button>Matches</button>
          <button>Even / Odd</button>
          <button>Over / Under</button>
          <button>Digit Analysis</button>
          <button>History</button>
          <button>Settings</button>
        </nav>
      </aside>

      <main>
        <header>
          <div>
            <h2>Market Analysis</h2>
            <p>Real-time Deriv tick analysis</p>
          </div>

          <div className="status">
            <span></span>
            CONNECTING
          </div>
        </header>

        <section className="market-bar">
          <select>
            <option>Volatility 10</option>
            <option>Volatility 25</option>
            <option>Volatility 50</option>
            <option>Volatility 75</option>
            <option>Volatility 100</option>
            <option>Volatility 150</option>
            <option>Volatility 250</option>
          </select>

          <div className="price">
            <small>LIVE PRICE</small>
            <strong>--</strong>
          </div>

          <div className="digit">
            <small>LAST DIGIT</small>
            <strong>--</strong>
          </div>
        </section>

        <section className="grid">
          <div className="card large">
            <h3>Live Tick Flow</h3>
            <div className="chart">
              Waiting for live ticks...
            </div>
          </div>

          <div className="card">
            <h3>Matches</h3>
            <div className="prediction">--</div>
            <p>Waiting for analysis</p>
          </div>

          <div className="card">
            <h3>Even / Odd</h3>
            <div className="stats">
              <div>EVEN <b>--%</b></div>
              <div>ODD <b>--%</b></div>
            </div>
          </div>

          <div className="card">
            <h3>Over / Under</h3>
            <div className="stats">
              <div>OVER <b>--%</b></div>
              <div>UNDER <b>--%</b></div>
            </div>
          </div>

          <div className="card">
            <h3>Tick Statistics</h3>
            <p>Ticks received: <b>0</b></p>
            <p>Analysis window: <b>100</b></p>
            <p>Tick speed: <b>--</b></p>
          </div>

          <div className="card">
            <h3>Analysis</h3>
            <p className="muted">
              Connect to Deriv to begin live analysis.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
