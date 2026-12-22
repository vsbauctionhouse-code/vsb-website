import React, { useEffect, useState } from 'react';
import { ShieldCheck, Zap, Award, MoveRight } from 'lucide-react';
import GetKnow from '../../components/GetKnow';
import HowItiswork from '../../components/HowItiswork';
import Testonomials from '../../components/Testonomials';
import Faqsection from '../../components/Faqsection';
import axiosInstance from '../../api/axiosInstance';
import parse from 'html-react-parser';

const AboutUs = () => {

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAboutData = async () => {
      try {
        const res = await axiosInstance.get('/about-us');
        
        setData(res.data?.data.description || '' );
      } catch (error) {
        console.error("Error on about API:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAboutData();
  }, []);

  console.log('data', data);








  return (
    <>
      <div className="min-h-screen bg-white  text-[#1A1A1A]">
        {/* Header Section */}
        <header className="bg-gradient-to-b from-[#FFF5F5] to-white py-12 text-center border-b border-gray-100">
          <h1 className="text-5xl font-extrabold mb-4">About Us</h1>
          <nav className="flex justify-center items-center gap-2 text-[14px] font-medium">
            <span className="text-red-500 cursor-pointer hover:underline">Home</span>
            <MoveRight size={14} className="text-gray-400" />
            <span className="text-gray-400">About Us</span>
          </nav>
        </header>

        <main className="max-w-[1200px] mx-auto px-12 py-4">
          <div className="flex flex-col lg:flex-row items-center gap-24">

            {/* Left Content Section */}
            <div className="flex-1 space-y-8">
              <div>
                <h2 className="text-4xl font-bold mb-6">
                  Who We <span className="text-gray-500 font-medium">Are</span>
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {parse(data || '')}
                </p>
              </div>

              <div className="space-y-8 pt-4">
                <FeatureItem
                  Icon={ShieldCheck}
                  title="Exceptional Discoveries"
                  points={[
                    "Curated collections across diverse auction categories.",
                    "Rare artworks, antiques, jewellery and luxury possessions."
                  ]}
                />
                <FeatureItem
                  Icon={Zap}
                  title="Trusted Auction Experience"
                  points={[
                    "Bringing buyers and sellers together on one platform.",
                    "Opportunities to explore collections and participate in auctions."
                  ]}
                />
                <FeatureItem
                  Icon={Award}
                  title="Experience the Difference"
                  points={[
                    "Discover upcoming auctions and participate in live bidding.",
                    "Explore exceptional items available for direct purchase."
                  ]}
                />
              </div>
            </div>

            {/* Right Image Section */}
            <div className="flex-1 relative w-full max-w-[500px]">
              {/* Main Red Car Image */}
              <div className="rounded-[40px] overflow-hidden shadow-2xl relative z-10">
                <img
                  src="/aboutusimage.jpeg"
                  alt="Vintage Red Car"
                  className="w-full h-[550px] object-cover"
                />
              </div>

              {/* Floating Bidder Card */}
              <div className="absolute -top-6 -right-6 md:-right-12 bg-white p-6 rounded-2xl shadow-xl z-30 flex items-center gap-4 animate-bounce-slow">
                <div className="bg-gray-100 p-3 rounded-xl">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-700"><path d="m15 5 4 4" /><path d="M13 7 8.7 2.7a2.41 2.41 0 0 0-3.4 0L2.7 5.3a2.41 2.41 0 0 0 0 3.4L7 13" /><path d="m8 6 2-2" /><path d="m2 22 5.5-5.5" /><path d="m11 11 7.4 7.4a2.41 2.41 0 0 1 0 3.4l-2.6 2.6a2.41 2.41 0 0 1-3.4 0L5 17" /><path d="m14 17 3 3" /><path d="m17 14 3 3" /></svg>
                </div>
                <div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl font-bold">5.6k</span>
                    <span className="text-[12px] text-gray-500 font-medium">Bidder</span>
                  </div>
                  <p className="text-[10px] text-gray-400 uppercase tracking-tighter">Number Of Total Bidder</p>
                </div>
              </div>

              {/* Secondary Statue Image */}
              {/* <div className="absolute -bottom-10 -right-4 md:-right-16 w-[300px] rounded-[30px] overflow-hidden border-[10px] border-white shadow-2xl z-20 hidden sm:block">
                <img
                  src="https://images.unsplash.com/photo-1549887534-1541e9326642?q=80&w=800&auto=format&fit=crop"
                  alt="Statue"
                  className="w-full h-[200px] object-cover"
                />
              </div> */}
            </div>
          </div>
        </main>

        <style jsx>{`
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .animate-bounce-slow {
          animation: bounce-slow 4s ease-in-out infinite;
        }
      `}</style>
      </div>

      <GetKnow />
      <HowItiswork />
      <Faqsection />
      <Testonomials />
    </>
  );
};

// Sub-component for features
const FeatureItem = ({ Icon, title, points }) => (
  <div className="flex gap-5">
    <div className="flex-shrink-0">
      <div className="w-12 h-12 bg-[#E8EDFB] rounded-full flex items-center justify-center text-[#5C7BC0]">
        <Icon size={24} />
      </div>
    </div>
    <div>
      <h3 className="text-lg font-bold mb-2">{title}</h3>
      <ul className="space-y-1">
        {points.map((point, index) => (
          <li key={index} className="flex items-start gap-2 text-gray-500 text-[13px] leading-relaxed">
            <span className="mt-1.5 w-1 h-1 bg-gray-400 rounded-full flex-shrink-0" />
            {point}
          </li>
        ))}
      </ul>
    </div>
  </div>
);

export default AboutUs;