// pages/index.js
import React, { useState } from 'react';
import Chart from '@/components/plottemplet/chart';
import Footerpage from '../footer/footer-page';
import Headerpage from '../header/header-page';

export default function ChartPage() {
  const [minimizedCards, setMinimizedCards] = useState(new Set());
  const [maximizedCard, setMaximizedCard] = useState(null);

  const chartData = [
    { title: "Apple Inc.", symbol: "NASDAQ:AAPL" },
    { title: "Microsoft Corp.", symbol: "NASDAQ:MSFT" },
    { title: "Tesla Inc.", symbol: "NASDAQ:TSLA" },
    { title: "Amazon.com Inc.", symbol: "NASDAQ:AMZN" }
  ];

  const handleMinimize = (index) => {
    const newMinimized = new Set(minimizedCards);
    if (newMinimized.has(index)) {
      newMinimized.delete(index);
    } else {
      newMinimized.add(index);
    }
    setMinimizedCards(newMinimized);
  };

  const handleMaximize = (index) => {
    setMaximizedCard(maximizedCard === index ? null : index);
  };

  return (
    <div >
      <Headerpage />
<section style={{
        background: 'linear-gradient(135deg, #1a1a1a 0%, #0F0F0F 100%)',
        padding: '4rem 2rem',
        textAlign: 'center',
        borderBottom: '1px solid #333'
      }}>
        <h1 style={{
          fontSize: '3.5rem',
          fontWeight: '900',
          color: '#ffffff',
          margin: '0 0 1rem 0',
          background: 'linear-gradient(135deg, #00d4ff 0%, #0099cc 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text'
        }}>
          Professional Trading Platform
        </h1>
        <p style={{
          fontSize: '1.3rem',
          color: '#888',
          maxWidth: '600px',
          margin: '0 auto 2rem auto',
          lineHeight: '1.6'
        }}>
          Real-time market data, advanced analytics, and comprehensive trading tools for professional traders and investors.
        </p>
        <div style={{
          display: 'flex',
          gap: '1rem',
          justifyContent: 'center',
          flexWrap: 'wrap'
        }}>
          <button style={{
            background: 'linear-gradient(135deg, #00d4ff 0%, #0099cc 100%)',
            color: 'white',
            border: 'none',
            padding: '12px 24px',
            borderRadius: '8px',
            fontSize: '1rem',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'transform 0.2s ease'
          }}>
            Get Started
          </button>
          <button style={{
            background: 'transparent',
            color: '#00d4ff',
            border: '2px solid #00d4ff',
            padding: '10px 24px',
            borderRadius: '8px',
            fontSize: '1rem',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'all 0.2s ease'
          }}>
            Learn More
          </button>
        </div>
      </section>
        <section style={{
          padding: '4rem 2rem',
          background: '#0F0F0F'
        }}>
          <div style={{
            maxWidth: '1200px',
            margin: '0 auto',
            textAlign: 'center',
            marginBottom: '3rem'
          }}>
            <h2 style={{
              fontSize: '2.5rem',
              fontWeight: '800',
              color: '#ffffff',
              marginBottom: '1rem'
            }}>
              Powerful Trading Features
            </h2>
            <p style={{
              fontSize: '1.1rem',
              color: '#888',
              maxWidth: '600px',
              margin: '0 auto'
            }}>
              Everything you need to make informed trading decisions in one comprehensive platform.
            </p>
          </div>
          
          <div style={{
            maxWidth: '1200px',
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2rem',
            marginBottom: '4rem'
          }}>
            {[
              {
                title: 'Real-time Data',
                description: 'Live market data with millisecond precision for accurate trading decisions.',
                icon: '📊'
              },
              {
                title: 'Advanced Analytics',
                description: 'Comprehensive technical analysis tools and market insights.',
                icon: '📈'
              },
              {
                title: 'Risk Management',
                description: 'Built-in risk assessment and portfolio management tools.',
                icon: '🛡️'
              }
            ].map((feature, index) => (
              <div key={index} style={{
                padding: '2rem',
                background: '#1a1a1a',
                borderRadius: '16px',
                border: '1px solid #333',
                textAlign: 'center',
                transition: 'transform 0.2s ease'
              }}>
                <div style={{
                  fontSize: '3rem',
                  marginBottom: '1rem'
                }}>
                  {feature.icon}
                </div>
                <h3 style={{
                  fontSize: '1.4rem',
                  fontWeight: '700',
                  color: '#ffffff',
                  marginBottom: '1rem'
                }}>
                  {feature.title}
                </h3>
                <p style={{
                  fontSize: '1rem',
                  color: '#888',
                  lineHeight: '1.6'
                }}>
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      {/* Header */}
      <header style={{
        textAlign: 'center',
        marginBottom: '2rem'
      }}>
        <h1 style={{
          fontSize: '2.5rem',
          fontWeight: '800',
          color: '#ffffff',
          margin: 0
        }}>
          Trading Dashboard
        </h1>
      </header>

      {/* Charts Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(600px, 1fr))',
        gap: '1.5rem'
      }}>
        {chartData.map((chart, index) => (
          <div
            key={index}
            style={{
              
              
              
              overflow: 'hidden',
              transition: 'all 0.3s ease',
              position: maximizedCard === index ? 'fixed' : 'relative',
              top: maximizedCard === index ? '0' : 'auto',
              left: maximizedCard === index ? '0' : 'auto',
              width: maximizedCard === index ? '100%' : '100%',
              height: maximizedCard === index ? '100%' : minimizedCards.has(index) ? '200px' : '400px',
              zIndex: maximizedCard === index ? 9999 : 1,
              boxShadow: maximizedCard === index 
                ? '0 0 50px rgba(0, 0, 0, 0.8)' 
                : '0 4px 20px rgba(0, 0, 0, 0.3)'
            }}
          >
            {/* Card Header */}
            <div style={{
              padding: '1rem 1.5rem',
              borderBottom: minimizedCards.has(index) ? 'none' : '1px solid #333',
              background: '#0F0F0F'
            }}>
              <h3 style={{
                color: '#00d4ff',
                fontSize: '1.1rem',
                fontWeight: '600',
                margin: 0
              }}>
                
              </h3>
            </div>

            {/* Chart Content */}
            {!minimizedCards.has(index) && (
              <div style={{
                height: '100%',
                width: '100%'
              }}>
                <Chart 
                  symbol={chart.symbol}
                  onMinimize={() => handleMinimize(index)}
                  onMaximize={() => handleMaximize(index)}
                  isMinimized={minimizedCards.has(index)}
                  isMaximized={maximizedCard === index}
                />
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Overlay for maximized charts */}
      {maximizedCard !== null && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            background: 'rgba(0, 0, 0, 0.8)',
            zIndex: 9998
          }}
          onClick={() => setMaximizedCard(null)}
        />
      )}
      <br /><hr/>
      <Footerpage />
    </div>
  );
}

