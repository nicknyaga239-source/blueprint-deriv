import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";
import { connectToDeriv } from "./websocket/deriv";

const MARKETS = {
  "Volatility 10": "R_10",
  "Volatility 25": "R_25",
  "Volatility 50": "R_50",
  "Volatility 75": "R_75",
  "Volatility 100": "R_100",
  "Volatility 150": "R_150",
  "Volatility 250": "R_250"
};

function App() {
  const [market, setMarket] = useState("Volatility 100");
  const [price, setPrice] = useState("--");
  const [lastDigit, setLastDigit] = useState("--");
  const [tickCount, setTickCount] = useState(0);
  const [status, setStatus] = useState("CONNECTING");
  const [ticks, setTicks] = useState([]);

  useEffect(() => {
    setPrice("--");
    setLastDigit("--");
    setTickCount(0);
    setTicks([]);
    setStatus("CONNECTING");

    const disconnect = connectToDeriv(
      MARKETS[market],
      (tick) => {
        const formattedPrice = Number(tick.price).toFixed(2);

        const digits = formattedPrice.replace(".", "");
        const digit = Number(digits[digits.length - 1]);

        setPrice(formattedPrice);
        setLastDigit(digit);
        setTickCount((count) => count + 1);

        setTicks((previous) => {
          const updated = [...previous, tick];

          if (updated.length > 100) {
            updated.shift();
          }

          return updated;
        });
      },
      setStatus
    );

    return disconnect;
  }, [market]);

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
            {status}
          </div>
        </header>

        <section className="market-bar">

          <select
            value={market}
            onChange={(e) => setMarket(e.target.value)}
          >
            {Object.keys(MARKETS).map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>

          <div className="price">
            <small>LIVE PRICE</small>
            <strong>{price}</strong>
          </div>

          <div className="digit">
            <small>LAST DIGIT</small>
            <strong>{lastDigit}</strong>
          </div>

        </section>

        <section className="grid">

          <div className="card large">
            <h3>Live Tick Flow</h3>

            <div className="chart">
              {ticks.length === 0
                ? "Waiting for live ticks..."
                : `Receiving ${ticks.length} live ticks`}
            </div>
          </div>

          <div className="card">
            <h3>Matches</h3>

            <div className="prediction">
              {lastDigit}
            </div>

            <p>
              Current last digit
            </p>
          </div>

          <div className="card">
            <h3>Even / Odd</h3>

            <div className="stats">
              <div>
                EVEN
                <b>--%</b>
              </div>

              <div>
                ODD
                <b>--%</b>
              </div>
            </div>
          </div>

          <div className="card">
            <h3>Over / Under</h3>

            <div className="stats">
              <div>
                OVER
                <b>--%</b>
              </div>

              <div>
                UNDER
                <b>--%</b>
              </div>
            </div>
          </div>

          <div className="card">
            <h3>Tick Statistics</h3>

            <p>
              Ticks received: <b>{tickCount}</b>
            </p>

            <p>
              Analysis window: <b>{ticks.length}</b>
            </p>

            <p>
              Connection: <b>{status}</b>
            </p>
          </div>

          <div className="card">
            <h3>Analysis</h3>

            <p className="muted">
              Live tick analysis is active.
            </p>
          </div>

        </section>

      </main>

    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
