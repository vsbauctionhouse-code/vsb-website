import React, { useEffect, useState } from "react";
import axiosInstance from "../../api/axiosInstance";
import MessageCard from "../../components/MessageCard";

const Dashboard = () => {
  const [BidData, setBidData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);


  useEffect(() => {
    const fetchBidData = async () => {
      try {
        setLoading(true);
        const response = await axiosInstance.get(`/dashboard`);
        const data = response.data.data;
        //console.log("data", Categorydata);
        setBidData(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchBidData();
  }, []);

  //console.log("histories", histories);
  const auctionData = (BidData?.myBids || []).map((item) => ({
    id: item.auctionId,
    productName: item.auctionName,
    amount: item.bidAmount,
    status: item.status,
    date: item.addedDate ? new Date(item.addedDate).toISOString().split('T')[0] : null,
  }));

  const auctionWonCount = BidData.auctionWonCount;
  const auctionLoseCount = BidData.auctionLoseCount;
  const auctionEnteredCount = BidData.auctionEnteredCount;

  return (
    <div className="flex-1 p-4 md:p-6 lg:p-8 bg-white w-full">
      {/* Top Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 mb-8">
        <div className="border border-gray-100 rounded-2xl p-6 shadow-sm bg-black">
          <p className="text-white font-bold text-sm">Auction Attend</p>
          <h3 className="text-3xl md:text-4xl font-bold text-white mt-2">{auctionEnteredCount}</h3>
        </div>
        <div className="border border-green-900 rounded-2xl p-6 shadow-sm bg-green-200">
          <p className="text-gray-900 font-bold text-sm">Auction Won</p>
          <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">{auctionWonCount}</h3>
        </div>
        <div className="border border-red-900 rounded-2xl p-6 shadow-sm bg-red-200 sm:col-span-2 md:col-span-1">
          <p className="text-gray-900 font-bold text-sm">Auction Lost</p>
          <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">{auctionLoseCount}</h3>
        </div>
      </div>

      {(auctionData.length>0)?
      <div className="border border-gray-100 rounded-2xl overflow-hidden shadow-sm bg-white">
        <div className="overflow-x-auto max-h-[600px] overflow-y-auto scrollbar-none w-full">
          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead className="sticky top-0 z-10">
              <tr className="bg-black text-white uppercase text-xs tracking-wider font-semibold">
                <th className="py-4 px-6">Auction Id</th>
                <th className="py-4 px-6">Product Name</th>
                <th className="py-4 px-6">Amount</th>
                <th className="py-4 px-6">Status</th>
                <th className="py-4 px-6">Auction Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
              {auctionData.slice(0, 68).map((row, index) => (
                <tr key={`${row.id}-${index}`} className="hover:bg-gray-50 transition-colors">
                  <td className="py-4 px-6 font-medium text-gray-900">{row.id}</td>
                  <td className="py-4 px-6 text-gray-500">{row.productName}</td>
                  <td className="py-4 px-6 font-semibold text-gray-900">{row.amount}</td>
                  <td className="py-4 px-6">

                    <span className={`font-medium px-2.5 py-1 rounded-full text-xs ${row.status === "WINNER"
                      ? "text-green-600 bg-green-50"
                      : "text-red-600 bg-red-50"
                      }`}>
                      {row.status}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-gray-500">{row.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      :<MessageCard name={`Details are not available`}/>
}
      {/* Pagination Controls 
      <div className="flex justify-center items-center gap-2 mt-8">
        <button className="w-8 h-8 rounded-full bg-red-700 text-white font-bold text-xs flex items-center justify-center">01</button>
        <button className="w-8 h-8 rounded-full border border-gray-200 text-gray-600 font-bold text-xs hover:bg-gray-50 flex items-center justify-center">02</button>
        <button className="w-8 h-8 rounded-full border border-gray-200 text-gray-600 font-bold text-xs hover:bg-gray-50 flex items-center justify-center">03</button>
        <button className="w-8 h-8 rounded-full border border-gray-200 text-gray-600 flex items-center justify-center hover:bg-gray-50">
          <span className="text-xs">→</span>
        </button>
      </div>
      */}
    </div>
  );
};

export default Dashboard;