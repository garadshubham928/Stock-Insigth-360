// import Footerpage from "@/pages/footer/footer-page";
// import Headerpage from "@/pages/header/header-page";
// import React, { useEffect, useState } from "react";

// export default function MutualFundExplorer() {
//   const [fundsData, setFundsData] = useState([]);
//   const [filteredFunds, setFilteredFunds] = useState([]);
//   const [savedFunds, setSavedFunds] = useState([]);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [isCartOpen, setIsCartOpen] = useState(false);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const fetchMutualFundData = async () => {
//       try {
//         const response = await fetch("https://stock.indianapi.in/mutual_funds", {
//           headers: {
//             "x-api-key": "sk-live-fwqXbOgMoGG7JITgUVhxohXlqToNpRwPo7DncRn8",
//           },
//         });

//         if (!response.ok) {
//           throw new Error(`HTTP error! status: ${response.status}`);
//         }

//         const data = await response.json();
//         let allFunds = [];
//         Object.keys(data).forEach((category) => {
//           const subCategories = data[category];
//           Object.keys(subCategories).forEach((subCat) => {
//             allFunds = [...allFunds, ...subCategories[subCat]];
//           });
//         });

//         if (allFunds.length > 0) {
//           setFundsData(allFunds);
//           setFilteredFunds(allFunds);
//         } else {
//           throw new Error("API returned no fund data");
//         }
//       } catch (err) {
//         setError(err.message);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchMutualFundData();
//   }, []);

//   useEffect(() => {
//     const filtered = fundsData.filter((fund) =>
//       fund.fund_name.toLowerCase().includes(searchTerm.toLowerCase())
//     );
//     setFilteredFunds(filtered);
//   }, [searchTerm, fundsData]);

//   const handleSaveFund = (fund) => {
//     if (!savedFunds.find((f) => f.fund_name === fund.fund_name)) {
//       setSavedFunds([...savedFunds, fund]);
//     }
//   };

//   if (loading) {
//     return <div className="text-center text-gray-600 mt-10">Loading mutual funds...</div>;
//   }

//   if (error) {
//     return <div className="text-center text-red-500 mt-10">Error: {error}</div>;
//   }

//   return (
//     <>
//     <Headerpage/>
//     <div className="min-h-screen bg-gray-50">
//       {/* Navbar */}
//       <nav className="bg-white shadow-sm px-6 py-4 flex justify-between items-center">
//         <h1 className="text-xl font-bold text-gray-800">Mutual Fund Explorer</h1>
//         <div className="flex items-center gap-4">
//           <span className="text-sm text-gray-600">Total Funds: {fundsData.length}</span>
//           <button
//             onClick={() => setIsCartOpen(!isCartOpen)}
//             className="relative px-3 py-1 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
//           >
//             Cart
//             {savedFunds.length > 0 && (
//               <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">
//                 {savedFunds.length}
//               </span>
//             )}
//           </button>
//         </div>
//       </nav>

//       {/* Search Bar */}
//       <div className="max-w-4xl mx-auto px-4 py-6">
//         <form onSubmit={(e) => e.preventDefault()} className="flex gap-2">
//           <input
//             type="text"
//             placeholder="Search mutual funds by name..."
//             className="flex-grow text-orange-900 px-4 py-2 border border-gray-800 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
//             value={searchTerm}
//             onChange={(e) => setSearchTerm(e.target.value)}
//           />
//           <button
//             type="submit"
//             className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
//           >
//             Search
//           </button>
//         </form>
//       </div>

//       {/* Cards */}
//       <div className="max-w-7xl mx-auto px-4 pb-10">
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//           {filteredFunds.map((fund, index) => (
//             <div
//               key={index}
//               className="bg-blue-200 shadow-md rounded-lg p-6 hover:shadow-lg transition-transform hover:scale-[1.02]"
//             >
//               <h2 className="text-xl font-semibold text-gray-800 mb-2">{fund.fund_name}</h2>
//               <p className="text-sm text-gray-500 mb-4">
//                 Latest NAV: ₹{fund.latest_nav || "N/A"} ({fund.percentage_change || "N/A"}%)
//               </p>
//               <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-black">
//                 <div><span className="font-medium text-gray-600">Asset Size:</span> {fund.asset_size || "N/A"}</div>
//                 <div><span className="font-medium text-gray-600">1M Return:</span> {fund["1_month_return"] ?? "N/A"}%</div>
//                 <div><span className="font-medium text-gray-600">3M Return:</span> {fund["3_month_return"] ?? "N/A"}%</div>
//                 <div><span className="font-medium text-gray-600">6M Return:</span> {fund["6_month_return"] ?? "N/A"}%</div>
//                 <div><span className="font-medium text-gray-600">1Y Return:</span> {fund["1_year_return"] ?? "N/A"}%</div>
//                 <div><span className="font-medium text-gray-600">3Y Return:</span> {fund["3_year_return"] ?? "N/A"}%</div>
//                 <div><span className="font-medium text-gray-600">5Y Return:</span> {fund["5_year_return"] ?? "N/A"}%</div>
//               </div>
//               <div className="mt-4 flex items-center gap-2">
//                 <span className="text-sm font-medium text-gray-600">Rating:</span>
//                 <div className="flex">
//                   {Array.from({ length: Number(fund.star_rating ?? 0) }).map((_, i) => (
//                     <span key={i} className="text-black text-lg">★</span>
//                   ))}
//                   {Array.from({ length: 5 - Number(fund.star_rating ?? 0) }).map((_, i) => (
//                     <span key={i} className="text-gray-300 text-lg">★</span>
//                   ))}
//                 </div>
//               </div>
//               <button
//                 onClick={() => handleSaveFund(fund)}
//                 className="mt-4 w-full bg-white border border-gray-700 text-gray-800 py-2 rounded-md hover:bg-gray-100 transition"
//               >
//                 Save for Future
//               </button>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Cart Modal */}
//       {isCartOpen && (
//         <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
//           <div className="bg-white max-w-lg w-full p-6 rounded-lg shadow-lg overflow-y-auto max-h-[80vh]">
//             <h2 className="text-xl font-bold mb-4">Saved Mutual Funds</h2>
//             {savedFunds.length === 0 ? (
//               <p className="text-gray-600">No funds saved yet.</p>
//             ) : (
//               <ul className="space-y-4">
//                 {savedFunds.map((fund, index) => (
//                   <li key={index} className="border-b pb-2">
//                     <h3 className="font-semibold text-gray-800">{fund.fund_name}</h3>
//                     <p className="text-sm text-gray-600">Latest NAV: ₹{fund.latest_nav || "N/A"}</p>
//                   </li>
//                 ))}
//               </ul>
//             )}
//             <button
//               onClick={() => setIsCartOpen(false)}
//               className="mt-4 px-4 py-2 bg-gray-800  text-white rounded hover:bg-blue-700"
//             >
//               Close
//             </button>
//           </div>
//         </div>
//       )}
      
//     </div>
//     <Footerpage/>
//     </>
//   );
// }



import Footerpage from "@/pages/footer/footer-page";
import Headerpage from "@/pages/header/header-page";
import React, { useEffect, useState } from "react";

export default function MutualFundExplorer() {
  const [fundsData, setFundsData] = useState([]);
  const [filteredFunds, setFilteredFunds] = useState([]);
  const [savedFunds, setSavedFunds] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMutualFundData = async () => {
      try {
        const response = await fetch("https://stock.indianapi.in/mutual_funds", {
          headers: {
            "x-api-key": "sk-live-fwqXbOgMoGG7JITgUVhxohXlqToNpRwPo7DncRn8",
          },
        });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        let allFunds = [];
        Object.keys(data).forEach((category) => {
          const subCategories = data[category];
          Object.keys(subCategories).forEach((subCat) => {
            allFunds = [...allFunds, ...subCategories[subCat]];
          });
        });

        if (allFunds.length > 0) {
          setFundsData(allFunds);
          setFilteredFunds(allFunds);
        } else {
          throw new Error("API returned no fund data");
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchMutualFundData();
  }, []);

  useEffect(() => {
    const filtered = fundsData.filter((fund) =>
      fund.fund_name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredFunds(filtered);
  }, [searchTerm, fundsData]);

  // Save fund into localStorage
  const handleSaveFund = (fund) => {
    let saved = JSON.parse(localStorage.getItem("savedFunds")) || [];
    if (!saved.find((f) => f.fund_name === fund.fund_name)) {
      saved.push(fund);
      localStorage.setItem("savedFunds", JSON.stringify(saved));
      setSavedFunds(saved);
    }
  };

  if (loading) {
    return <div className="text-center text-gray-600 mt-10">Loading mutual funds...</div>;
  }

  if (error) {
    return <div className="text-center text-red-500 mt-10">Error: {error}</div>;
  }

  return (
    <>
      <Headerpage />
      <div className="min-h-screen bg-gray-50">
        {/* Navbar */}
        <nav className="bg-white shadow-sm px-6 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold text-gray-800">Mutual Fund Explorer</h1>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600">Total Funds: {fundsData.length}</span>
            <button
              onClick={() => setIsCartOpen(!isCartOpen)}
              className="relative px-3 py-1 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
            >
              Cart
              {savedFunds.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">
                  {savedFunds.length}
                </span>
              )}
            </button>
          </div>
        </nav>

        {/* Search Bar */}
        <div className="max-w-4xl mx-auto px-4 py-6">
          <form onSubmit={(e) => e.preventDefault()} className="flex gap-2">
            <input
              type="text"
              placeholder="Search mutual funds by name..."
              className="flex-grow text-orange-900 px-4 py-2 border border-gray-800 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
            >
              Search
            </button>
          </form>
        </div>

        {/* Cards */}
        <div className="max-w-7xl mx-auto px-4 pb-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredFunds.map((fund, index) => (
              <div
                key={index}
                className="bg-blue-200 shadow-md rounded-lg p-6 hover:shadow-lg transition-transform hover:scale-[1.02]"
              >
                <h2 className="text-xl font-semibold text-gray-800 mb-2">{fund.fund_name}</h2>
                <p className="text-sm text-gray-500 mb-4">
                  Latest NAV: ₹{fund.latest_nav || "N/A"} ({fund.percentage_change || "N/A"}%)
                </p>
                <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-black">
                  <div><span className="font-medium text-gray-600">Asset Size:</span> {fund.asset_size || "N/A"}</div>
                  <div><span className="font-medium text-gray-600">1M Return:</span> {fund["1_month_return"] ?? "N/A"}%</div>
                  <div><span className="font-medium text-gray-600">3M Return:</span> {fund["3_month_return"] ?? "N/A"}%</div>
                  <div><span className="font-medium text-gray-600">6M Return:</span> {fund["6_month_return"] ?? "N/A"}%</div>
                  <div><span className="font-medium text-gray-600">1Y Return:</span> {fund["1_year_return"] ?? "N/A"}%</div>
                  <div><span className="font-medium text-gray-600">3Y Return:</span> {fund["3_year_return"] ?? "N/A"}%</div>
                  <div><span className="font-medium text-gray-600">5Y Return:</span> {fund["5_year_return"] ?? "N/A"}%</div>
                </div>
                <div className="mt-4 flex items-center gap-2">
                  <span className="text-sm font-medium text-gray-600">Rating:</span>
                  <div className="flex">
                    {Array.from({ length: Number(fund.star_rating ?? 0) }).map((_, i) => (
                      <span key={i} className="text-black text-lg">★</span>
                    ))}
                    {Array.from({ length: 5 - Number(fund.star_rating ?? 0) }).map((_, i) => (
                      <span key={i} className="text-gray-300 text-lg">★</span>
                    ))}
                  </div>
                </div>
                <button
                  onClick={() => handleSaveFund(fund)}
                  className="mt-4 w-full bg-white border border-gray-700 text-gray-800 py-2 rounded-md hover:bg-gray-100 transition"
                >
                  Save for Future
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Footerpage />
    </>
  );
}
