import Footerpage from "@/pages/footer/footer-page";
import Headerpage from "@/pages/header/header-page";
import React, { useEffect, useRef, useState, memo } from "react";

function TradingViewWidget() {
  const container = useRef();
  const [symbol, setSymbol] = useState("NASDAQ:AAPL"); // default symbol
  const [input, setInput] = useState("");

  // Function to load widget
  const loadWidget = (selectedSymbol) => {
    if (container.current) {
      container.current.innerHTML = ""; // clear old widget
    }
    const script = document.createElement("script");
    script.src =
      "https://s3.tradingview.com/external-embedding/embed-widget-technical-analysis.js";
    script.type = "text/javascript";
    script.async = true;
    script.innerHTML = `
      {
        "colorTheme": "dark",
        "displayMode": "single",
        "isTransparent": false,
        "locale": "en",
        "interval": "1m",
        "disableInterval": false,
        "width": 425,
        "height": 450,
        "symbol": "${selectedSymbol}",
        "showIntervalTabs": true
      }`;
    container.current.appendChild(script);
  };

  // Reload widget whenever symbol changes
  useEffect(() => {
    loadWidget(symbol);
  }, [symbol]);

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim() !== "") {
      setSymbol(input.trim().toUpperCase());
      setInput("");
    }
  };

  return (
    <>
    <Headerpage/>
    <div className="bg-black text-white min-h-screen py-20 flex flex-col items-center">
      <div className="max-w-4xl text-center px-4">
        <h1 className="text-5xl md:text-6xl font-bold mb-4">
          Recommended Analysis
        </h1>
        <p className="text-lg md:text-xl text-gray-400 mb-12">
          See what the technical analysis says about a given symbol with our
          display ratings, made for easy viewing.
        </p>
      </div>
      
      {/* Search bar for symbol */}
      <form onSubmit={handleSubmit} className="flex space-x-2 mb-8">
        <input
          type="text"
          placeholder="Enter symbol (e.g. NASDAQ:TSLA)"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="px-3 py-2 rounded-md border border-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 text-white"
        />
        <button
          type="submit"
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md shadow-md"
        >
          Explore
        </button>
      </form>

      {/* TradingView widget */}
      <div
        className="tradingview-widget-container"
        ref={container}
        style={{ width: "fit-content" }}
      >
        <div className="tradingview-widget-container__widget"></div>
      </div>
    </div>
    <Footerpage/>
    </>
  );
}


export default memo(TradingViewWidget);