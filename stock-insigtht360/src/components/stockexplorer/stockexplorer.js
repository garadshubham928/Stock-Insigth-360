// Stockexplorer.jsx
import Headerpage from "@/pages/header/header-page";
import Footerpage from "@/pages/footer/footer-page";
import React, { useState, useEffect, useRef, memo } from "react";

// ================== MAIN PAGE ==================
const Stockexplorer = () => {
  const [activeTab, setActiveTab] = useState("charts");

  const renderCardContent = () => {
    switch (activeTab) {
      case "charts":
        return <HistoryChartsCard />;
      case "news":
        return <NewsCard />;
      case "trending":
        return <TrendingStocksCard />;
      case "cart":
        return <SavedStocksPage />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white font-sans">
      {/* Navbar */}
      <Headerpage />
      <header className="w-full bg-gray-900 shadow-lg border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-center space-x-2 sm:space-x-6">
          {["charts", "news", "trending", "cart"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2 rounded-lg font-medium transition-all duration-300 ${
                activeTab === tab
                  ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg scale-105"
                  : "bg-gray-700 text-gray-300 hover:bg-gray-600 hover:scale-105"
              }`}
            >
              {tab === "charts"
                ? "History Charts"
                : tab === "news"
                ? "News"
                : tab === "trending"
                ? "Trending Stocks"
                : "Cart"}
            </button>
          ))}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow w-full max-w-7xl mx-auto p-6">
        <div className="bg-gray-800 rounded-2xl shadow-xl border border-gray-700 p-6">
          {renderCardContent()}
        </div>
      </main>

      {/* Footer */}
      <Footerpage />
    </div>
  );
};

// ================== FOOTER COMPONENT ==================

  
// ================== HISTORY CHARTS ==================
const HistoryChartsCard = memo(() => {
  const container = useRef();

  useEffect(() => {
    const script = document.createElement("script");
    script.src =
      "https://s3.tradingview.com/external-embedding/embed-widget-market-quotes.js";
    script.type = "text/javascript";
    script.async = true;
    script.innerHTML = `
      {
        "colorTheme": "dark",
        "locale": "en",
        "isTransparent": false,
        "showSymbolLogo": true,
        "backgroundColor": "#0F0F0F",
        "width": "100%",
        "height": "100%",
        "symbolsGroups": [
          {
            "name": "Indices",
            "symbols": [
              { "name": "FOREXCOM:SPXUSD", "displayName": "S&P 500 Index" },
              { "name": "FOREXCOM:NSXUSD", "displayName": "US 100 Cash CFD" },
              { "name": "FOREXCOM:DJI", "displayName": "Dow Jones" },
              { "name": "INDEX:NKY", "displayName": "Japan 225" },
              { "name": "INDEX:DEU40", "displayName": "DAX Index" },
              { "name": "FOREXCOM:UKXGBP", "displayName": "FTSE 100" }
            ]
          }
        ]
      }`;

    if (container.current) container.current.appendChild(script);

    return () => {
      if (container.current && container.current.contains(script)) {
        container.current.removeChild(script);
      }
    };
  }, []);

  return (
    <div
      className="h-[550px] w-full p-2 bg-gray-900 rounded-lg flex flex-col"
      ref={container}
    >
      <div className="tradingview-widget-container__widget flex-grow"></div>
    </div>
  );
});

// ================== NEWS ==================
const NewsCard = memo(() => {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const response = await fetch("https://stock.indianapi.in/news", {
          headers: {
            "X-Api-Key": "sk-live-fwqXbOgMoGG7JITgUVhxohXlqToNpRwPo7DncRn8",
          },
        });

        if (!response.ok) throw new Error(`API returned status ${response.status}`);
        const data = await response.json();
        setNews(data);
      } catch (e) {
        setError("Failed to load news. Please try again later.");
      } finally {
        setLoading(false);
      }
    };
    fetchNews();
  }, []);

  if (loading)
    return <div className="h-[550px] flex items-center justify-center">Loading news...</div>;
  if (error) return <p className="text-red-400">{error}</p>;

  return (
    <div className="h-[550px] w-full p-2 bg-gray-900 rounded-lg overflow-y-auto">
      <h2 className="text-3xl font-bold mb-4 text-center text-blue-400">📰 Latest News</h2>
      <div className="space-y-4">
        {news.map((item, index) => (
          <a
            key={index}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="block bg-gray-700 p-4 rounded-xl shadow-md hover:bg-gray-600 transition"
          >
            <h3 className="text-lg font-semibold mb-1">{item.title}</h3>
            <p className="text-sm text-gray-300">{item.summary}</p>
          </a>
        ))}
      </div>
    </div>
  );
});

// ================== TRENDING STOCKS ==================
const TrendingStocksCard = memo(() => {
  const [gainers, setGainers] = useState([]);
  const [losers, setLosers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTrending = async () => {
      try {
        const response = await fetch("https://stock.indianapi.in/trending", {
          headers: {
            "X-Api-Key": "sk-live-fwqXbOgMoGG7JITgUVhxohXlqToNpRwPo7DncRn8",
          },
        });

        const data = await response.json();
        setGainers(data.trending_stocks?.top_gainers || []);
        setLosers(data.trending_stocks?.top_losers || []);
      } catch {
        console.error("Error fetching trending stocks");
      } finally {
        setLoading(false);
      }
    };
    fetchTrending();
  }, []);

  const saveToCart = (stock) => {
    const saved = JSON.parse(localStorage.getItem("savedStocks")) || [];
    if (!saved.find((s) => s.ticker_id === stock.ticker_id)) {
      saved.push(stock);
      localStorage.setItem("savedStocks", JSON.stringify(saved));
    }
  };

  const renderStockCard = (stock, isGainer) => (
    <div
      key={stock.ticker_id}
      className="bg-gray-700 p-4 rounded-xl shadow-md hover:bg-gray-600 transition flex flex-col justify-between"
    >
      <h3 className="text-lg font-semibold">{stock.company_name}</h3>
      <p className="text-sm text-gray-300">Ticker: {stock.ric}</p>
      <div className="flex justify-between items-center mt-3">
        <span className="text-xl font-bold text-green-400">₹{stock.price}</span>
        <span
          className={`px-2 py-1 text-sm rounded-lg font-medium ${
            isGainer ? "bg-green-600" : "bg-red-600"
          }`}
        >
          {stock.percent_change}%
        </span>
      </div>
      <button
        onClick={() => saveToCart(stock)}
        className="mt-4 bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg text-sm"
      >
        Save for Future
      </button>
    </div>
  );

  if (loading) return <p>Loading trending stocks...</p>;

  return (
    <div className="h-[550px] overflow-y-auto">
      <h2 className="text-3xl font-bold mb-6 text-center text-yellow-400">🔥 Trending Stocks</h2>
      <h3 className="text-2xl mb-4 text-green-400">Top Gainers</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {gainers.map((stock) => renderStockCard(stock, true))}
      </div>
      <h3 className="text-2xl mb-4 text-red-400">Top Losers</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {losers.map((stock) => renderStockCard(stock, false))}
      </div>
    </div>
  );
});

// ================== SAVED STOCKS ==================
const SavedStocksPage = memo(() => {
  const [savedStocks, setSavedStocks] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("savedStocks")) || [];
    setSavedStocks(saved);
  }, []);

  if (savedStocks.length === 0)
    return <p className="text-center text-gray-400">No saved stocks yet.</p>;

  return (
    <div className="h-[550px] overflow-y-auto">
      <h2 className="text-3xl font-bold mb-6 text-center text-purple-400">📦 Saved Stocks</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {savedStocks.map((stock) => (
          <div
            key={stock.ticker_id}
            className="bg-gray-700 p-4 rounded-xl shadow-md hover:bg-gray-600 transition"
          >
            <h3 className="text-lg font-semibold">{stock.company_name}</h3>
            <p className="text-sm text-gray-300">Ticker: {stock.ric}</p>
            <p className="text-xl font-bold text-green-400 mt-2">₹{stock.price}</p>
            <p
              className={`mt-1 text-sm ${
                stock.percent_change >= 0 ? "text-green-400" : "text-red-400"
              }`}
            >
              {stock.percent_change}%
            </p>
          </div>
        ))}
      </div>
    </div>
  );
});

export default Stockexplorer;
