// components/plottemplet/chart.js
import React, { useEffect, useRef, memo, useState } from 'react';

function Chart({ symbol = "NASDAQ:AAPL", onMinimize, onMaximize, isMinimized, isMaximized }) {
  const container = useRef();
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js";
    script.type = "text/javascript";
    script.async = true;
    script.innerHTML = `
      {
        "allow_symbol_change": true,
        "calendar": false,
        "details": false,
        "hide_side_toolbar": true,
        "hide_top_toolbar": false,
        "hide_legend": false,
        "hide_volume": false,
        "hotlist": false,
        "interval": "D",
        "locale": "en",
        "save_image": true,
        "style": "1",
        "symbol": "${symbol}",
        "theme": "dark",
        "timezone": "Etc/UTC",
        "backgroundColor": "#0F0F0F",
        "gridColor": "rgba(242, 242, 242, 0.06)",
        "watchlist": [],
        "withdateranges": false,
        "compareSymbols": [],
        "studies": [],
        "autosize": true
      }`;
    
    if (container.current) {
      container.current.appendChild(script);
    }

    // Cleanup function to remove script when component unmounts
    return () => {
      if (container.current && container.current.contains(script)) {
        container.current.removeChild(script);
      }
    };
  }, [symbol]);

  return (
    <div 
      className="tradingview-widget-container" 
      ref={container} 
      style={{ 
        height: "100%", 
        width: "100%", 
        position: "relative"
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Control Buttons */}
      <div 
        style={{
          position: "absolute",
          top: "0px",
          right: "0px",
          display: "flex",
          gap: "8px",
          zIndex: 1000,
          opacity: isHovered ? 1 : 0.7,
          transition: "opacity 0.3s ease"
        }}
      >
        

        {/* Maximize/Restore Button */}
        <button
          onClick={onMaximize}
          style={{
            background: "black",
            border: "1px solid rgba(255, 255, 255, 0.2)",
            borderRadius: "8px",
            width: "36px",
            height: "36px",
            color: "#ffffff",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transition: "all 0.2s ease",
            fontSize: "14px",
            backdropFilter: "blur(10px)"
          }}
          onMouseEnter={(e) => {
            e.target.style.background = "black";
            e.target.style.borderColor = "#00d4ff";
            e.target.style.transform = "scale(1.05)";
          }}
          onMouseLeave={(e) => {
            e.target.style.background = "black";
            e.target.style.borderColor = "rgba(255, 255, 255, 0.2)";
            e.target.style.transform = "scale(1)";
          }}
          title={isMaximized ? "Restore" : "Maximize"}
        >
          {isMaximized ? "▢" : "⛶"}
        </button>
      </div>

      <div 
        className="tradingview-widget-container__widget" 
        style={{ height: "100%", width: "100%" }}
      ></div>
    </div>
  );
}

export default memo(Chart);