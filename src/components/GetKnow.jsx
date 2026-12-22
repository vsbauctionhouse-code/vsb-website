import React from 'react';
import { CheckCircle2, Trophy, Package, Users, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const GetKnow = () => {
  const navigate = useNavigate();
  const stats = [
    { icon: <Trophy size={24} />, label: "Customer", value: "3.5k", sub: "Total Customer" },
    { icon: <Package size={24} />, label: "Auction", value: "700", sub: "Total Product" },
    { icon: <Users size={24} />, label: "Bidder", value: "5.6k", sub: "Number Of Total Bidder" },
  ];

  const features = [
    "Discover exceptional collections across diverse categories.",
    "Explore live, upcoming and exclusive auctions.",
    "Participate in auctions through a seamless digital experience.",
    "Connect with a wider community of collectors and buyers",
    "Buy, sell and discover unique opportunities with VSB Auction House.",
  ];

  return (
    <section className="max-w-7xl mx-auto py-16 px-6 ">
      {/* Top Section: Image and Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        {/* Left: Professional Image */}
        <div className="relative rounded-sm overflow-hidden">
          <img
            src="/Margin.png"
            alt="Professional at desk"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Right: Text and Stats */}
        <div className="flex flex-col justify-center">
          <h2 className="text-5xl font-bold mb-6">
            Get To <span className="text-[#B90101]/73  ">Know</span>
          </h2>
          <p className="text-gray-600 leading-relaxed mb-8">
            VSB Auction House brings together a world of exceptional art, rare collectibles, luxury possessions and distinctive treasures. Built on a vision of creating a trusted and accessible auction destination, we connect passionate collectors, discerning buyers and sellers through an engaging auction experience.
          </p>
          <p className="text-gray-600 text-sm leading-relaxed mb-2">
            What Makes VSB Different?
          </p>
          {/* Features Checklist */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-6 mb-2">
            {features.map((item, index) => (
              <div key={index} className="flex items-center gap-2">
                <CheckCircle2 size={18} className="text-red-700 shrink-0" fill="currentColor" fillOpacity={0.2} />
                <span className="text-sm text-gray-800 font-medium">{item}</span>
              </div>
            ))}
          </div>
          <p className="text-gray-600 text-sm leading-relaxed mb-2">
            Discover. Collect. Connect.
          </p>
          {/* <div className="border-t border-gray-200 pt-4 sm:pt-8 mb-8">
            <div className="grid grid-cols-3 gap-1.5 sm:gap-4">
              {stats.map((stat, index) => (
                <div key={index} className="flex items-start gap-1 sm:gap-3 min-w-0">
                  {/* Responsive Icon *
                  <div className="text-gray-400 mt-0.5 shrink-0 scale-75 sm:scale-100">
                    {stat.icon}
                  </div>

                  <div className="min-w-0 overflow-hidden">
                    {/* Main Value & Label *
                    <div className="flex flex-wrap sm:flex-nowrap items-baseline gap-0.5 sm:gap-1">
                      <span className="text-sm sm:text-xl font-bold leading-tight truncate">
                        {stat.value}
                      </span>
                      <span className="text-[10px] sm:text-xs text-gray-500 font-bold truncate">
                        {stat.label}
                      </span>
                    </div>

                    {/* Subtitle *
                    <p className="text-[9px] sm:text-xs text-gray-500 font-bold truncate leading-tight mt-0.5">
                      {stat.sub}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div> */}

          {/* <p 
          onClick={()=>navigate('/aboutus')}
          className="bg-[#FFDDD7] cursor-pointer text-gray-900 font-bold px-8 py-3 w-fit rounded-sm flex items-center gap-2 hover:bg-[#3F2A00] hover:text-white transition-colors">
            About us More <ArrowDownRight size={18} />
          </p> */}
        </div>
      </div>

      {/* Bottom Section: Testimonial and Gallery */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="relative pl-6 rounded-4xl overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-8 bg-red-700/20 "></div>
          <p className="text-xl text-gray-500 italic leading-relaxed mb-4">
            "I work with Alguneb Johnl on many projects, he always told
            my expectations with his quality work and fastestopa tope services
            smooth and simple communication."
          </p>
          <h4 className="text-xl font-bold text-gray-900">Leslie Alexander</h4>
        </div>

        <div className="rounded-sm overflow-hidden h-64">
          <img
            src="https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&q=80&w=1000"
            alt="Art gallery"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}

export default GetKnow;