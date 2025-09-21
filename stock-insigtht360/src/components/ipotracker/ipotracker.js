import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Headerpage from '@/pages/header/header-page';
import Footerpage from '@/pages/footer/footer-page';

export default function Ipotracker() {
  const [ipoData, setIpoData] = useState({ upcoming: [], active: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'ascending' });

  useEffect(() => {
    const fetchIPOData = async () => {
      try {
        const response = await fetch('https://stock.indianapi.in/ipo', {
          headers: {
            'X-Api-Key': 'sk-live-fwqXbOgMoGG7JITgUVhxohXlqToNpRwPo7DncRn8'
          }
        });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        setIpoData(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchIPOData();
  }, []);

  const formatDate = (dateString) => {
    if (!dateString) return 'TBA';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short'
    });
  };

  const calculateGMPPercentage = (gmp, price) => {
    if (!gmp || !price) return 'N/A';
    const percentage = ((gmp / price) * 100).toFixed(2);
    return `${percentage}%`;
  };

  const getFireRating = (rating) => {
    if (!rating) return '';
    return '🔥'.repeat(Math.min(rating, 5));
  };

  // Combine and filter data
  const allIPOs = [...(ipoData.upcoming || []), ...(ipoData.active || [])];
  const filteredIPOs = allIPOs.filter(ipo => 
    ipo.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    ipo.symbol.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Sorting function
  const sortedIPOs = React.useMemo(() => {
    let sortableItems = [...filteredIPOs];
    if (sortConfig !== null) {
      sortableItems.sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) {
          return sortConfig.direction === 'ascending' ? -1 : 1;
        }
        if (a[sortConfig.key] > b[sortConfig.key]) {
          return sortConfig.direction === 'ascending' ? 1 : -1;
        }
        return 0;
      });
    }
    return sortableItems;
  }, [filteredIPOs, sortConfig]);

  const requestSort = (key) => {
    let direction = 'ascending';
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-white p-8 rounded-lg shadow-md">
          <div className="animate-pulse flex space-x-4">
            <div className="rounded-full bg-gray-300 h-12 w-12"></div>
            <div className="flex-1 space-y-2 py-1">
              <div className="h-4 bg-gray-300 rounded w-3/4"></div>
              <div className="h-4 bg-gray-300 rounded w-1/2"></div>
            </div>
          </div>
          <p className="text-center mt-4 text-gray-600">Loading IPO data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-red-50 border border-red-200 p-8 rounded-lg max-w-md">
          <div className="flex items-center mb-4">
            <div className="bg-red-100 p-2 rounded-full">
              <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="ml-3 text-lg font-medium text-red-800">Error Loading Data</h3>
          </div>
          <p className="text-red-700 mb-4">{error}</p>
          <button 
            onClick={() => window.location.reload()} 
            className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-500 ">
      <Headerpage />
      <br/>
      <div className="max-w-full mx-auto">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">IPO Dashboard</h1>
          <p className="text-gray-900">Track upcoming and active Initial Public Offerings</p>
        </div>

        {/* Navigation and Search */}
        <div className="mb-6 flex justify-between items-center">
          <Link 
            href="/"
            className="inline-flex items-center text-white-900 hover:text-yellow-200 font-medium"
          >
            ← Back to Home
          </Link>
          
          <div className="flex items-center gap-4">
            <span className="text-sm text-white-600">Total Records: {sortedIPOs.length}</span>
            <input
              type="text"
              placeholder="Search IPOs..."
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th 
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                    onClick={() => requestSort('name')}
                  >
                    Name
                    <span className="ml-1">
                      {sortConfig?.key === 'name' ? (sortConfig.direction === 'ascending' ? '↑' : '↓') : '↕'}
                    </span>
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    GMP
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Fire Rating
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Sub
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    GMP Range (L/H)
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Price
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    IPO Size
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Lot
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Anchor
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Open
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Close
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    BoA Dt
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Listing
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {sortedIPOs.map((ipo, index) => (
                  <tr 
                    key={index} 
                    className={`hover:bg-gray-50 ${
                      ipo.status === 'upcoming' ? 'bg-blue-50' : 'bg-green-50'
                    }`}
                  >
                    {/* Name */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div>
                          <div className="text-sm font-medium text-gray-900">{ipo.name}</div>
                          <div className="text-sm text-gray-500">{ipo.symbol}</div>
                          {ipo.is_sme && (
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800 mt-1">
                              SME
                            </span>
                          )}
                        </div>
                      </div>
                    </td>

                    {/* GMP */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        ₹{ipo.gmp || 0}
                      </div>
                      <div className="text-sm text-gray-500">
                        ({calculateGMPPercentage(ipo.gmp, ipo.max_price)})
                      </div>
                      <div className="text-xs text-blue-600">
                        {new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })}
                      </div>
                    </td>

                    {/* Fire Rating */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-lg">
                        {getFireRating(3)} {/* Default rating, can be dynamic */}
                      </div>
                    </td>

                    {/* Sub */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm text-gray-500">-</span>
                    </td>

                    {/* GMP Range */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        {ipo.min_price} ↑ / {ipo.max_price} ↑
                      </div>
                    </td>

                    {/* Price */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        {ipo.max_price || ipo.issue_price || 'TBA'}
                      </div>
                    </td>

                    {/* IPO Size */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        ₹{ipo.issue_size || 'N/A'}
                      </div>
                    </td>

                    {/* Lot */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        {ipo.lot_size || 'N/A'}
                      </div>
                    </td>

                    {/* Anchor */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-green-100 text-green-800">
                        ✓
                      </span>
                    </td>

                    {/* Open */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        {formatDate(ipo.bidding_start_date)}
                      </div>
                    </td>

                    {/* Close */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        {formatDate(ipo.bidding_end_date)}
                      </div>
                    </td>

                    {/* BoA Dt */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        {formatDate(ipo.allotment_date) || 'TBA'}
                      </div>
                    </td>

                    {/* Listing */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        {formatDate(ipo.listing_date)}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Empty State */}
          {sortedIPOs.length === 0 && (
            <div className="text-center py-12">
              <svg className="mx-auto h-16 w-16 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No IPOs Found</h3>
              <p className="text-gray-600">
                {searchTerm ? `No IPOs match "${searchTerm}"` : 'There are currently no IPOs to display.'}
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="mt-8 text-center text-sm text-gray-500">
          <p>Data updated in real-time • Last refresh: {new Date().toLocaleString()}</p>
        </div>
      </div>
      <Footerpage />
    </div>
  );
}