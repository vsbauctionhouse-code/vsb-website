import React, { useEffect, useState } from "react";
import axiosInstance from "../../api/axiosInstance";
import Preloader from "../../others/Preloader";
import MessageCard from "../../components/MessageCard";

const Bidding = () => {
  // Filter state
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const [bidding, setBidding] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBidding = async () => {
      try {
        setLoading(true);
        const response = await axiosInstance.get(`/all-bids?type=${statusFilter}`);
        const responseData = response.data?.data?.data;

        if (Array.isArray(responseData)) {
          setBidding(responseData);
        } else {
          setBidding([]);
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchBidding();
  }, [statusFilter]);

  // Map API data directly (No need for extra client-side filtering since API handles it)
  const initialBids = bidding.map((item) => {
    return {
      id: item.productId,
      title: item.name,
      img: item.photos,
      lastBid: `${item.highestBid} INR`,
      yourBid: `${item.yourBid} INR`,
      status: item.status // Assuming backend returns "Won", "Loss", etc.
    };
  });

  return (
    <div className="flex-1 p-4 md:p-6 lg:p-8 bg-white w-full">
      {/* Top Filter Dropdown Section */}
      <div className="flex justify-end mb-6 relative">
        <div className="w-48">
          <button
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-xs font-medium text-gray-700 bg-white flex items-center justify-between shadow-sm focus:outline-none"
          >
            <span>Default : {statusFilter}</span>
            <span className="text-[10px] text-gray-400">▼</span>
          </button>

          {isDropdownOpen && (
            <div className="absolute right-0 mt-1 w-48 bg-white border border-gray-100 rounded-xl shadow-lg overflow-hidden z-20 text-xs">
              <button
                onClick={() => { setStatusFilter("ALL"); setIsDropdownOpen(false); }}
                className="w-full px-4 py-2.5 text-left hover:bg-gray-50 text-gray-700 border-b border-gray-100"
              >
                All
              </button>
              <button
                onClick={() => { setStatusFilter("WIN"); setIsDropdownOpen(false); }}
                className="w-full px-4 py-2.5 text-left hover:bg-gray-50 text-gray-700 border-b border-gray-100"
              >
                Won
              </button>
              <button
                onClick={() => { setStatusFilter("LOSS"); setIsDropdownOpen(false); }}
                className="w-full px-4 py-2.5 text-left hover:bg-gray-50 text-gray-700"
              >
                Loss / Losing
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Loading & Error States */}
      {loading && <Preloader/>}
      {error && <div className="text-center py-6 text-xs text-red-500">{error}</div>}

      {/* Bidding Items List */}
      {!loading && !error && (
        <div className="space-y-6">
          {initialBids.map((bid) => (
            <div
              key={bid.id}
              className="border border-gray-100 rounded-[2rem] overflow-hidden shadow-sm bg-white flex flex-col"
            >
              {/* Top Row: Product Image, Description & Status */}
              <div className="p-4 md:p-6 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between border-b border-gray-50">
                <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center flex-1">
                  <img
                    src={bid.img}
                    alt="product"
                    className="w-24 h-16 object-cover rounded-xl border border-gray-100 flex-shrink-0"
                  />
                  <div>
                    <h3 className="text-xs md:text-sm font-bold text-gray-900 leading-snug max-w-xl">
                      {bid.title}
                    </h3>
                    <div className="flex items-center gap-2 mt-2 text-xs">
                      <span className="text-gray-400 font-medium">Last Bid</span>
                      <span className="text-gray-900 font-black">{bid.lastBid}</span>
                    </div>
                  </div>
                </div>

                {/* Status Indicator */}
                <div className="sm:text-right w-full sm:w-auto pt-2 sm:pt-0">
                  <span className={`text-xs md:text-sm font-black tracking-wide ${
                    bid.status === "WIN" || bid.status === "YOU WIN" ? "text-green-600" : "text-red-600"
                  }`}>
                    {bid.status === "WIN" || bid.status === "YOU WIN" ? "You Win" : "Losing"}
                  </span>
                </div>
              </div>

              {/* Bottom Row: Your Bid & Bid More Button */}
              <div className="px-4 md:px-6 py-3 bg-gray-50/50 flex items-center justify-between min-h-[56px]">
                <div className="flex items-center gap-3 text-xs">
                  <span className="text-gray-400 font-medium">Your Bid</span>
                  <span className="text-gray-900 font-black">{bid.yourBid}</span>
                </div>

                {(bid.status === "Losing" || bid.status === "LOSS") && (
                  <button className="bg-[#140E0E] text-white text-[10px] font-bold uppercase tracking-wider px-6 py-2 rounded-lg hover:bg-neutral-800 transition-colors shadow-sm">
                    Bid More
                  </button>
                )}
              </div>
            </div>
          ))}

          {initialBids.length === 0 && (
            <MessageCard name={`No bids found matching this filter status.`}/>
          )}
        </div>
      )}
    </div>
  );
};

export default Bidding;