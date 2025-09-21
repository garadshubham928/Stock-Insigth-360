import React from 'react'
import Link from 'next/link'

export default function Header() {
  return (
    <>
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <nav className="max-w-7xl mx-auto px-0 sm:px-0 lg:px-0">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              {/* Logo */}
              <div className="flex-shrink-0">
                <Link href="/next.svg" className="flex items-center">
                  {/* Replace with your logo image */}
                  
                  {/* Fallback text logo (hidden by default) */}
                  <div className="h-8 w-8 bg-black rounded-lg flex items-center justify-center mr-3">
                <span className="text-white font-bold text-sm">⚡</span>
              </div>
                  <h1 className="text-2xl font-bold text-gray-900">StockInsight360</h1>
                </Link>
              </div>
            </div>
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-4">
                <Link 
                  href='/' 
                  className="text-gray-500 bg-amber-100 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  Home
                </Link>
                <Link 
                  href='/stockexplorer/stockexplorer-page' 
                  className="text-gray-500 bg-amber-100 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  Explorer Stock
                </Link>
                <Link 
                  href='/matulfund/matulfund-page' 
                  className="text-gray-500 bg-amber-100 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  Explorer MutualFund
                </Link>
                <Link 
                  href='/ipotracker/ipotracker-page' 
                  className="text-gray-500 bg-amber-100 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                 Explore Ipo
                </Link>
                <Link 
                  href='/recommendations/recommendations-page' 
                  className="text-gray-500 bg-amber-100 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                 Recommendations
                </Link>
                <Link 
                  href='/portfoliomanagement/portfoliomanagement-page' 
                  className="text-gray-500 bg-amber-100 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                 Portfolio
                </Link>
                
                
              </div>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                type="button"
                className="bg-gray-50 inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
                aria-expanded="false"
              >
                <span className="sr-only">Open main menu</span>
                {/* Hamburger icon */}
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </nav>
      </header>
    </>
  )
}