import React from 'react';

const Popup1 = () => {
  return (
    <div className="max-w-[1200px] mx-auto px-6 py-12">
      <div className="relative overflow-hidden rounded-[40px] bg-gradient-to-br from-[#F5E6E0] via-[#F9F1EF] to-[#F2E4DF] p-4 md:p-8 lg:p-10 flex flex-col lg:flex-row items-center">
        
        {/* Left Content Area */}
        <div className="flex-1 z-10 text-center lg:text-left">
          {/* Logo */}
          <div className="mb-10 flex justify-center lg:justify-start">
            <h2 className="text-3xl font-bold tracking-tight">
              <span className="text-[#D33D33] italic font-serif">Galleria</span>
              <span className="text-[#D33D33] ml-1">VSB</span>
            </h2>
          </div>

          {/* Heading */}
          <h1 className="text-5xl md:text-6xl font-black leading-[1.1] text-[#1A1A1A] mb-10 max-w-md mx-auto lg:mx-0">
            Download <span className="text-[#D33D33]">Galleria Vsb</span> For Your Mobile
          </h1>

          {/* Store Buttons */}
          <div className="flex flex-wrap justify-center lg:justify-start gap-4">
            {/* Play Store */}
            <a href="#" className="transition-transform hover:scale-105 active:scale-95">
              <div className="bg-white border border-gray-200 rounded-xl px-5 py-2 flex items-center gap-3 shadow-sm">
                <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Play Store" className="h-10 w-auto" />
              </div>
            </a>

            {/* App Store */}
            <a href="#" className="transition-transform hover:scale-105 active:scale-95">
              <div className="bg-black rounded-xl px-5 py-2 flex items-center gap-3 shadow-md">
                <img src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg" alt="App Store" className="h-10 w-auto invert" />
              </div>
            </a>
          </div>
        </div>

        {/* Right Image/Mockup Area */}
        <div className="flex-1 relative w-full mt-16 lg:mt-0 flex justify-center lg:justify-end">
          {/* The background phone (Splash Screen) */}
          <div className="relative z-0 transform translate-x-12 translate-y-4 scale-90 opacity-90 hidden md:block">
            <img 
              src="https://raw.githubusercontent.com/cruip/open-react-template/main/src/images/iphone-mockup.png" 
              alt="iPhone Frame" 
              className="w-[280px] h-auto drop-shadow-2xl"
            />
            {/* Inner Content Placeholder for Splash */}
            <div className="absolute inset-0 m-[12px] rounded-[30px] bg-white flex flex-col items-center justify-center">
                <div className="w-12 h-12 bg-[#F2E4DF] rotate-45 mb-2 flex items-center justify-center">
                    <div className="w-4 h-4 bg-black rounded-full rotate-45"></div>
                </div>
                <span className="text-xs font-bold text-[#D33D33]">Galleria VSB</span>
            </div>
          </div>

          {/* The foreground phone (Live Auctions) */}
          <div className="relative z-10 transform lg:translate-x-0">
             <div className="relative">
                <img 
                src="https://raw.githubusercontent.com/cruip/open-react-template/main/src/images/iphone-mockup.png" 
                alt="iPhone Frame" 
                className="w-[300px] h-auto drop-shadow-2xl"
                />
                {/* Simulated UI Content */}
                <div className="absolute inset-[10px] bg-white rounded-[35px] overflow-hidden flex flex-col">
                    <div className="p-4 flex items-center justify-between border-b border-gray-100">
                        <span className="text-[10px] font-bold">Live Auctions</span>
                    </div>
                    <div className="p-2 space-y-2">
                        {/* Video Mockup */}
                        <div className="w-full h-32 bg-gray-200 rounded-lg flex items-center justify-center overflow-hidden relative">
                             <img src="https://images.unsplash.com/photo-1578500494198-246f612d3b3d?q=80&w=400&auto=format&fit=crop" className="w-full h-full object-cover opacity-50" />
                             <div className="absolute w-8 h-8 bg-white/80 rounded-full flex items-center justify-center">
                                <div className="ml-1 w-0 h-0 border-t-[6px] border-t-transparent border-l-[10px] border-l-black border-b-[6px] border-b-transparent"></div>
                             </div>
                        </div>
                        {/* Grid Items */}
                        <div className="grid grid-cols-2 gap-2">
                            {[1, 2].map(i => (
                                <div key={i} className="p-1 border border-gray-100 rounded-md">
                                    <div className="h-16 bg-gray-100 rounded mb-1"></div>
                                    <div className="h-1 w-3/4 bg-gray-200 mb-1"></div>
                                    <div className="h-1 w-1/2 bg-gray-300"></div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
             </div>
          </div>
        </div>

        {/* Decorative corner blur */}
        <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-red-200/30 blur-3xl rounded-full"></div>
      </div>
    </div>
  );
};

export default Popup1;