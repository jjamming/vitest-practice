import React, { useState } from "react";
import "./Count.css";

function Count() {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 1);
  };

  const decrement = () => {
    setCount(count - 1);
  };

  const reset = () => {
    setCount(0);
  };

  return (
    <div className="count-container">
      <div className="count-card">
        <h2 className="count-title">🌈 Counter App</h2>

        <div className="count-display">
          <span className="count-label">Current Count:</span>
          <span className="count-value" data-testid="count-value">
            {count}
          </span>
        </div>

        <div className="button-group">
          <button
            className="count-btn decrement-btn"
            onClick={decrement}
            data-testid="decrement-btn"
          >
            ➖ Decrease
          </button>

          <button
            className="count-btn reset-btn"
            onClick={reset}
            data-testid="reset-btn"
          >
            🔄 Reset
          </button>

          <button
            className="count-btn increment-btn"
            onClick={increment}
            data-testid="increment-btn"
          >
            ➕ Increase
          </button>
        </div>

        <div className="count-info">
          <p className="count-status">
            {count === 0 && "🎯 Starting point!"}
            {count > 0 && `🚀 ${count} step${count > 1 ? "s" : ""} forward!`}
            {count < 0 &&
              `⬇️ ${Math.abs(count)} step${
                Math.abs(count) > 1 ? "s" : ""
              } backward!`}
          </p>
        </div>
      </div>
    </div>
  );
}

export default Count;
