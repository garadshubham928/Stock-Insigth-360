import React, { useEffect, useRef, useState } from 'react';
import * as echarts from 'echarts';

// CSS styles as a string
const styles = `
  .stock-container {
    width: 100%;
    min-height: 100vh;
    background-color: #f5f5f5;
  }
  
  .app-bar {
    background-color: #667eea;
    color: white;
    padding: 16px 20px;
    box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  
  .title {
    font-size: 20px;
    font-weight: 600;
    margin: 0;
  }
  
  .switch-button {
    background-color: transparent;
    color: white;
    border: 1px solid white;
    padding: 8px 16px;
    border-radius: 4px;
    cursor: pointer;
    font-size: 14px;
    transition: background-color 0.3s;
  }
  
  .switch-button:hover {
    background-color: rgba(255, 255, 255, 0.1);
  }
  
  .content {
    padding: 20px;
  }
  
  .card {
    background: white;
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    padding: 20px;
    margin-bottom: 20px;
  }
  
  .category-section {
    margin-bottom: 20px;
  }
  
  .category-title {
    font-size: 18px;
    font-weight: 600;
    margin-bottom: 16px;
    color: #2c3e50;
  }
  
  .category-buttons {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
  }
  
  .category-button {
    padding: 6px 12px;
    border: 1px solid #667eea;
    background-color: white;
    color: #667eea;
    border-radius: 4px;
    cursor: pointer;
    font-size: 12px;
    transition: all 0.3s;
  }
  
  .category-button.active {
    background-color: #667eea;
    color: white;
  }
  
  .category-button:hover {
    background-color: #667eea;
    color: white;
  }
  
  .chart-container {
    width: 100%;
    height: 600px;
    max-width: 1400px;
    margin: 0 auto;
  }
  
  .stats-section {
    padding: 20px;
  }
  
  .stats-title {
    font-size: 18px;
    font-weight: 600;
    margin-bottom: 16px;
    color: #2c3e50;
  }
  
  .stats-grid {
    display: flex;
    gap: 32px;
    flex-wrap: wrap;
  }
  
  .stat-item {
    display: flex;
    flex-direction: column;
  }
  
  .stat-label {
    font-size: 12px;
    color: #666;
    margin-bottom: 4px;
  }
  
  .stat-value {
    font-size: 20px;
    font-weight: 600;
    color: #2c3e50;
  }
  
  .stat-value.positive {
    color: #00da3c;
  }
  
  .stat-value.negative {
    color: #ec0000;
  }
  
  .loading-container {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 50vh;
    font-size: 18px;
    color: #666;
  }
  
  .error-card {
    background-color: #ffebee;
    border: 1px solid #ffcdd2;
    padding: 20px;
    border-radius: 8px;
    text-align: center;
  }
  
  .error-title {
    color: #d32f2f;
    font-size: 18px;
    font-weight: 600;
    margin-bottom: 8px;
  }
  
  .error-message {
    color: #666;
    margin-bottom: 16px;
  }
  
  .retry-button {
    background-color: #667eea;
    color: white;
    border: none;
    padding: 10px 20px;
    border-radius: 4px;
    cursor: pointer;
    font-size: 14px;
    transition: background-color 0.3s;
  }
  
  .retry-button:hover {
    background-color: #5a6fd8;
  }
  
  .no-data-container {
    text-align: center;
    color: #666;
    padding: 40px;
  }
  
  .no-data-title {
    font-size: 18px;
    font-weight: 600;
    margin-bottom: 8px;
  }
  
  .no-data-message {
    margin-bottom: 16px;
  }
`;

function Plot1() {
  const chartRef = useRef(null);
  const [stockData, setStockData] = useState([]);
  const [chartType, setChartType] = useState('candlestick');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('top_gainers');

  // Inject styles
  useEffect(() => {
    const styleSheet = document.createElement('style');
    styleSheet.innerText = styles;
    document.head.appendChild(styleSheet);
    
    return () => {
      document.head.removeChild(styleSheet);
    };
  }, []);

  const fetchStockData = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch('https://stock.indianapi.in/trending', {
        headers: {
          'X-Api-Key': 'sk-live-fwqXbOgMoGG7JITgUVhxohXlqToNpRwPo7DncRn8'
        }
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      console.log('API Response:', data);

      if (data.trending_stocks) {
        setStockData(data.trending_stocks);
      } else {
        throw new Error('No trending_stocks data found');
      }
    } catch (error) {
      console.error("Error fetching stock data:", error);
      setError(error.message);
      setStockData({});
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStockData();
  }, []);

  useEffect(() => {
    if (!stockData[selectedCategory] || !Array.isArray(stockData[selectedCategory]) || stockData[selectedCategory].length === 0 || !chartRef.current) return;

    const stocks = stockData[selectedCategory];
    const myChart = echarts.init(chartRef.current);
    let option;

    if (chartType === 'candlestick') {
      const candlestickData = stocks.map((stock) => [
        parseFloat(stock.open || stock.price),
        parseFloat(stock.close || stock.price),
        parseFloat(stock.low || stock.price),
        parseFloat(stock.high || stock.price)
      ]);

      const xAxisData = stocks.map((stock, index) => stock.company_name || `Stock ${index + 1}`);

      option = {
        title: {
          text: `${selectedCategory.replace('_', ' ').toUpperCase()} - Candlestick Chart`,
          left: 'left',
          top: '20px',
          textStyle: {
            fontSize: 20,
            fontWeight: 'bold',
            color: '#2c3e50'
          },
        },
        tooltip: {
          trigger: 'axis',
          axisPointer: {
            type: 'cross'
          },
          formatter: function (params) {
            const data = params[0];
            const stockIndex = data.dataIndex;
            const stock = stocks[stockIndex];
            const values = data.value;
            
            return `
              <div>
                <strong>${stock.company_name}</strong><br/>
                Open: ₹${values[0]}<br/>
                Close: ₹${values[1]}<br/>
                Low: ₹${values[2]}<br/>
                High: ₹${values[3]}<br/>
                Volume: ${parseInt(stock.volume || 0).toLocaleString()}<br/>
                Change: ${stock.percent_change}% (₹${stock.net_change})<br/>
                Rating: ${stock.overall_rating || 'N/A'}
              </div>
            `;
          }
        },
        grid: {
          left: '10%',
          right: '10%',
          bottom: '25%',
          top: '15%'
        },
        xAxis: {
          type: 'category',
          data: xAxisData,
          scale: true,
          boundaryGap: false,
          axisLine: { onZero: false },
          splitLine: { show: false },
          min: 'dataMin',
          max: 'dataMax',
          axisLabel: {
            rotate: 45,
            color: '#333',
            fontSize: 10
          }
        },
        yAxis: {
          scale: true,
          splitArea: {
            show: true
          },
          axisLabel: {
            color: '#333',
            formatter: '₹{value}'
          }
        },
        dataZoom: [
          {
            type: 'inside',
            start: 0,
            end: 100
          },
          {
            show: true,
            type: 'slider',
            top: '90%',
            start: 0,
            end: 100
          }
        ],
        series: [
          {
            name: 'Stock Price',
            type: 'candlestick',
            data: candlestickData,
            itemStyle: {
              color: '#00da3c',
              color0: '#ec0000',
              borderColor: '#00da3c',
              borderColor0: '#ec0000'
            },
            emphasis: {
              itemStyle: {
                borderWidth: 2
              }
            }
          }
        ]
      };
    } else if (chartType === 'volume') {
      const volumeData = stocks.map(stock => parseInt(stock.volume || 0));
      const xAxisData = stocks.map(stock => stock.company_name);

      option = {
        title: {
          text: `${selectedCategory.replace('_', ' ').toUpperCase()} - Volume Chart`,
          left: 'left',
          top: '20px',
          textStyle: {
            fontSize: 20,
            fontWeight: 'bold',
            color: '#2c3e50'
          },
        },
        tooltip: {
          trigger: 'axis',
          formatter: function (params) {
            const data = params[0];
            const stockIndex = data.dataIndex;
            const stock = stocks[stockIndex];
            
            return `
              <div>
                <strong>${stock.company_name}</strong><br/>
                Volume: ${parseInt(stock.volume || 0).toLocaleString()}<br/>
                Price: ₹${stock.price}<br/>
                Change: ${stock.percent_change}%
              </div>
            `;
          }
        },
        grid: {
          left: '10%',
          right: '10%',
          bottom: '25%',
          top: '15%'
        },
        xAxis: {
          type: 'category',
          data: xAxisData,
          axisLabel: {
            rotate: 45,
            color: '#333',
            fontSize: 10
          }
        },
        yAxis: {
          type: 'value',
          axisLabel: {
            color: '#333',
            formatter: function(value) {
              if (value >= 1000000) {
                return (value / 1000000).toFixed(1) + 'M';
              } else if (value >= 1000) {
                return (value / 1000).toFixed(1) + 'K';
              }
              return value;
            }
          }
        },
        dataZoom: [
          {
            type: 'slider',
            show: true,
            start: 0,
            end: 50
          }
        ],
        series: [
          {
            name: 'Volume',
            data: volumeData,
            type: 'bar',
            itemStyle: {
              color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                { offset: 0, color: '#667eea' },
                { offset: 1, color: '#764ba2' }
              ])
            }
          }
        ]
      };
    } else {
      const priceData = stocks.map(stock => parseFloat(stock.price));
      const xAxisData = stocks.map(stock => stock.company_name);

      option = {
        title: {
          text: `${selectedCategory.replace('_', ' ').toUpperCase()} - Price Comparison`,
          left: 'left',
          top: '20px',
          textStyle: {
            fontSize: 20,
            fontWeight: 'bold',
            color: '#2c3e50'
          },
        },
        tooltip: {
          trigger: 'axis',
          formatter: function (params) {
            const data = params[0];
            const stockIndex = data.dataIndex;
            const stock = stocks[stockIndex];
            
            return `
              <div>
                <strong>${stock.company_name}</strong><br/>
                Current Price: ₹${stock.price}<br/>
                Change: ${stock.percent_change}% (₹${stock.net_change})<br/>
                High: ₹${stock.high}<br/>
                Low: ₹${stock.low}
              </div>
            `;
          }
        },
        grid: {
          left: '10%',
          right: '10%',
          bottom: '25%',
          top: '15%'
        },
        xAxis: {
          type: 'category',
          data: xAxisData,
          axisLabel: {
            rotate: 45,
            color: '#333',
            fontSize: 10
          }
        },
        yAxis: {
          type: 'value',
          axisLabel: {
            color: '#333',
            formatter: '₹{value}'
          }
        },
        dataZoom: [
          {
            type: 'slider',
            show: true,
            start: 0,
            end: 50
          }
        ],
        series: [
          {
            name: 'Stock Price',
            data: priceData,
            type: 'line',
            smooth: true,
            itemStyle: {
              color: '#667eea'
            },
            areaStyle: {
              color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                { offset: 0, color: 'rgba(102, 126, 234, 0.6)' },
                { offset: 1, color: 'rgba(102, 126, 234, 0.1)' }
              ])
            }
          }
        ]
      };
    }

    myChart.setOption(option);

    const resizeHandler = () => myChart.resize();
    window.addEventListener('resize', resizeHandler);

    return () => {
      myChart.dispose();
      window.removeEventListener('resize', resizeHandler);
    };
  }, [stockData, chartType, selectedCategory]);

  const toggleChartType = () => {
    const types = ['candlestick', 'volume', 'price'];
    const currentIndex = types.indexOf(chartType);
    const nextIndex = (currentIndex + 1) % types.length;
    setChartType(types[nextIndex]);
  };

  const calculateStatistics = () => {
    if (!stockData[selectedCategory] || !Array.isArray(stockData[selectedCategory]) || stockData[selectedCategory].length === 0) {
      return { totalStocks: 0, avgPrice: 0, totalVolume: 0, avgChange: 0 };
    }

    const stocks = stockData[selectedCategory];
    const totalStocks = stocks.length;
    const totalPrice = stocks.reduce((sum, stock) => sum + parseFloat(stock.price || 0), 0);
    const totalVolume = stocks.reduce((sum, stock) => sum + parseInt(stock.volume || 0), 0);
    const totalChange = stocks.reduce((sum, stock) => sum + parseFloat(stock.percent_change || 0), 0);

    return {
      totalStocks,
      avgPrice: Math.round(totalPrice / totalStocks),
      totalVolume,
      avgChange: (totalChange / totalStocks).toFixed(2)
    };
  };

  const stats = calculateStatistics();
  const categories = Object.keys(stockData);

  if (loading) {
    return (
      <div className="stock-container">
        <div className="loading-container">
          Loading stock data...
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="stock-container">
        <div className="content">
          <div className="error-card">
            <div className="error-title">Error loading data</div>
            <div className="error-message">{error}</div>
            <button className="retry-button" onClick={fetchStockData}>
              Retry
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!stockData[selectedCategory] || !Array.isArray(stockData[selectedCategory]) || stockData[selectedCategory].length === 0) {
    return (
      <div className="stock-container">
        <div className="app-bar">
          <h1 className="title">Stock Analytics - No Data</h1>
        </div>
        <div className="content">
          <div className="card">
            <div className="no-data-container">
              <div className="no-data-title">No stock data available</div>
              <div className="no-data-message">No stock data found for the selected category.</div>
              <button className="retry-button" onClick={fetchStockData}>
                Refresh Data
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="stock-container">
      <div className="app-bar">
        <h1 className="title">
          Stock Analytics - {selectedCategory.replace('_', ' ').toUpperCase()} ({stockData[selectedCategory]?.length || 0} stocks)
        </h1>
        <button className="switch-button" onClick={toggleChartType}>
          Switch to {chartType === 'candlestick' ? 'Volume' : chartType === 'volume' ? 'Price Line' : 'Candlestick'}
        </button>
      </div>

      <div className="content">
        {/* Category Selection */}
        {categories.length > 1 && (
          <div className="card category-section">
            <div className="category-title">Select Category</div>
            <div className="category-buttons">
              {categories.map(category => (
                <button
                  key={category}
                  className={`category-button ${selectedCategory === category ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category.replace('_', ' ').toUpperCase()}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="card">
          <div ref={chartRef} className="chart-container" />
        </div>

        {/* Summary Statistics */}
        <div className="card">
          <div className="stats-title">
            Summary Statistics - {selectedCategory.replace('_', ' ').toUpperCase()}
          </div>
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-label">Total Stocks</div>
              <div className="stat-value">{stats.totalStocks}</div>
            </div>
            <div className="stat-item">
              <div className="stat-label">Average Price</div>
              <div className="stat-value">₹{stats.avgPrice.toLocaleString()}</div>
            </div>
            <div className="stat-item">
              <div className="stat-label">Total Volume</div>
              <div className="stat-value">{stats.totalVolume.toLocaleString()}</div>
            </div>
            <div className="stat-item">
              <div className="stat-label">Average Change</div>
              <div className={`stat-value ${stats.avgChange >= 0 ? 'positive' : 'negative'}`}>
                {stats.avgChange}%
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Plot1;