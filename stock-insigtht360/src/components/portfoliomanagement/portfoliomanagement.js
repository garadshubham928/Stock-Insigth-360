// "use client";

// import Footerpage from "@/pages/footer/footer-page";
// import Headerpage from "@/pages/header/header-page";
// import React, { useEffect, useState } from "react";

// // This component displays a user's saved stocks from local storage.
// export default function CartPage() {
//   const [savedStocks, setSavedStocks] = useState([]);

//   // Load saved stocks from localStorage on component mount.
//   useEffect(() => {
//     try {
//       const saved = JSON.parse(localStorage.getItem("savedStocks")) || [];
//       setSavedStocks(saved);
//     } catch (e) {
//       console.error("Failed to load saved stocks from localStorage:", e);
//       setSavedStocks([]);
//     }
//   }, []);

//   // Remove a stock from the saved list and update localStorage.
//   const removeFromCart = (ticker_id) => {
//     const updated = savedStocks.filter((stock) => stock.ticker_id !== ticker_id);
//     setSavedStocks(updated);
//     localStorage.setItem("savedStocks", JSON.stringify(updated));
//   };

//   return (
//     <>
//     <Headerpage/>
//     <div className="min-h-screen bg-gray-950 text-white p-4 sm:p-8 font-sans">
//       {/* Page Header */}
      
//       <div className="flex justify-center mb-12">
//         <h1 className="text-4xl sm:text-5xl font-extrabold text-blue-500 tracking-tight text-center">
//           <span role="img" aria-label="shopping cart" className="mr-3">🛒</span>
//           Saved Stocks
//         </h1>
//       </div>

//       <div className="max-w-4xl mx-auto">
//         {savedStocks.length === 0 ? (
//           <div className="flex flex-col items-center justify-center h-96 text-gray-500">
//             <h2 className="text-3xl font-bold mb-2">No saved stocks yet.</h2>
//             <p className="text-lg">Add stocks from the dashboard to see them here.</p>
//           </div>
//         ) : (
//           <div className="grid gap-6">
//             {savedStocks.map((stock) => (
//               <div
//                 key={stock.ticker_id}
//                 className="bg-gray-800 p-6 rounded-2xl shadow-xl flex flex-col sm:flex-row items-center justify-between transition-transform transform hover:scale-[1.01] hover:shadow-2xl"
//               >
//                 {/* Stock Details */}
//                 <div className="flex-1 text-center sm:text-left mb-4 sm:mb-0">
//                   <h3 className="text-2xl sm:text-3xl font-bold text-blue-400 mb-1">
//                     {stock.company_name}
//                   </h3>
//                   <p className="text-sm font-mono text-gray-400">
//                     Ticker: {stock.ric}
//                   </p>
//                 </div>
                
//                 {/* Price and Change */}
//                 <div className="flex-1 flex flex-col items-center sm:items-end text-center sm:text-right mb-4 sm:mb-0">
//                   <span className="text-3xl sm:text-4xl font-extrabold tracking-tight">
//                     ₹{stock.price}
//                   </span>
//                   <span
//                     className={`mt-1 text-lg font-semibold ${
//                       parseFloat(stock.percent_change) >= 0 ? "text-green-400" : "text-red-400"
//                     }`}
//                   >
//                     {parseFloat(stock.percent_change) >= 0 ? "+" : ""}
//                     {stock.percent_change}%
//                   </span>
//                 </div>

//                 {/* Remove Button */}
//                 <div className="sm:ml-8">
//                   <button
//                     onClick={() => removeFromCart(stock.ticker_id)}
//                     className="w-full sm:w-auto px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-full shadow-md transition-all duration-300 transform hover:scale-105"
//                   >
//                     <span className="flex items-center justify-center">
//                       <span className="mr-2 text-xl">❌</span> Remove
//                     </span>
//                   </button>
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>
//       <br/>
//       <hr/>
//       <Footerpage/>
//     </div>
    
//     </>
//   );
// }


"use client";

import Footerpage from "@/pages/footer/footer-page";
import Headerpage from "@/pages/header/header-page";
import React, { useEffect, useState } from "react";

export default function Cartpage() {
  const [savedFunds, setSavedFunds] = useState([]);
  const [savedStocks, setSavedStocks] = useState([]);

  // Load saved funds from localStorage
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("savedFunds")) || [];
      setSavedFunds(saved);
    } catch (e) {
      console.error("Failed to load saved funds:", e);
      setSavedFunds([]);
    }
  }, []);

  // Remove fund
  const removeFromPortfolio = (fund_name) => {
    const updated = savedFunds.filter((fund) => fund.fund_name !== fund_name);
    setSavedFunds(updated);
    localStorage.setItem("savedFunds", JSON.stringify(updated));
  };

  // Load saved stocks from localStorage
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("savedStocks")) || [];
      setSavedStocks(saved);
    } catch (e) {
      console.error("Failed to load saved stocks:", e);
      setSavedStocks([]);
    }
  }, []);

  // Remove stock
  const removeFromCart = (ticker_id) => {
    const updated = savedStocks.filter((stock) => stock.ticker_id !== ticker_id);
    setSavedStocks(updated);
    localStorage.setItem("savedStocks", JSON.stringify(updated));
  };

  return (
    <>
      <Headerpage />

      {/* Portfolio Section */}
      <div className="min-h-screen bg-gray-950 text-white p-4 sm:p-8 font-sans">
        <div className="flex justify-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-blue-500 tracking-tight text-center">
            📊 My Portfolio
          </h1>
          
        </div>
        <h1 className="text-4xl sm:text-2xl font-extrabold text-white tracking-tight text-center">
             🛒 Saved Matul Funds
          </h1>

        <div className="max-w-4xl mx-auto">
          {savedFunds.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-96 text-gray-500">
              <h2 className="text-3xl font-bold mb-2">No saved funds yet.</h2>
              <p className="text-lg">
                Go to Mutual Fund Explorer and save some funds.
              </p>
            </div>
          ) : (
            <div className="grid gap-6">
              {savedFunds.map((fund, index) => (
                <div
                  key={index}
                  className="bg-gray-800 p-6 rounded-2xl shadow-xl flex flex-col sm:flex-row items-center justify-between transition-transform transform hover:scale-[1.01] hover:shadow-2xl"
                >
                  {/* Fund Details */}
                  <div className="flex-1 text-center sm:text-left mb-4 sm:mb-0">
                    <h3 className="text-2xl sm:text-3xl font-bold text-blue-400 mb-1">
                      {fund.fund_name}
                    </h3>
                    <p className="text-sm text-gray-400">
                      Latest NAV: ₹{fund.latest_nav || "N/A"}
                    </p>
                  </div>

                  {/* Returns */}
                  <div className="flex-1 flex flex-col items-center sm:items-end text-center sm:text-right mb-4 sm:mb-0">
                    <span className="text-lg font-semibold text-gray-300">
                      1Y Return: {fund["1_year_return"] ?? "N/A"}%
                    </span>
                    <span className="text-lg font-semibold text-gray-300">
                      5Y Return: {fund["5_year_return"] ?? "N/A"}%
                    </span>
                  </div>

                  {/* Remove Button */}
                  <div className="sm:ml-8">
                    <button
                      onClick={() => removeFromPortfolio(fund.fund_name)}
                      className="w-full sm:w-auto px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-full shadow-md transition-all duration-300 transform hover:scale-105"
                    >
                      ❌ Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Saved Stocks Section */}
        <div className="mt-20">
          <div className="flex justify-center mb-12">
            <h1 className="text-4xl sm:text-2xl font-extrabold text-white tracking-tight text-center">
              🛒 Saved Stocks
            </h1>
          </div>

          <div className="max-w-4xl mx-auto">
            {savedStocks.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-96 text-gray-500">
                <h2 className="text-3xl font-bold mb-2">No saved stocks yet.</h2>
                <p className="text-lg">
                  Add stocks from the dashboard to see them here.
                </p>
              </div>
            ) : (
              <div className="grid gap-6">
                {savedStocks.map((stock) => (
                  <div
                    key={stock.ticker_id}
                    className="bg-gray-800 p-6 rounded-2xl shadow-xl flex flex-col sm:flex-row items-center justify-between transition-transform transform hover:scale-[1.01] hover:shadow-2xl"
                  >
                    {/* Stock Details */}
                    <div className="flex-1 text-center sm:text-left mb-4 sm:mb-0">
                      <h3 className="text-2xl sm:text-3xl font-bold text-blue-400 mb-1">
                        {stock.company_name}
                      </h3>
                      <p className="text-sm font-mono text-gray-400">
                        Ticker: {stock.ric}
                      </p>
                    </div>

                    {/* Price & Change */}
                    <div className="flex-1 flex flex-col items-center sm:items-end text-center sm:text-right mb-4 sm:mb-0">
                      <span className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                        ₹{stock.price}
                      </span>
                      <span
                        className={`mt-1 text-lg font-semibold ${
                          parseFloat(stock.percent_change) >= 0
                            ? "text-green-400"
                            : "text-red-400"
                        }`}
                      >
                        {parseFloat(stock.percent_change) >= 0 ? "+" : ""}
                        {stock.percent_change}%
                      </span>
                    </div>

                    {/* Remove Button */}
                    <div className="sm:ml-8">
                      <button
                        onClick={() => removeFromCart(stock.ticker_id)}
                        className="w-full sm:w-auto px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-full shadow-md transition-all duration-300 transform hover:scale-105"
                      >
                        <span className="flex items-center justify-center">
                          <span className="mr-2 text-xl">❌</span> Remove
                        </span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <br />
        <hr className="border-gray-700 my-10" />
        <Footerpage />
      </div>
    </>
  );
}
