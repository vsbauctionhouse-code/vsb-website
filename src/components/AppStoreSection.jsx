import React from 'react';

const AppStoreSection = () => {
  return (
    <section className="bg-white py-16 px-6 lg:px-20 ">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-4 items-center">
        
        {/* Left Content: Text and Store Buttons */}
        <div className="space-y-8">
          <h2 className="      text-5xl lg:text-6xl  text-black font-bold">
            Download VSB Auction House
            <br />For Your Mobile
          </h2>
          
          {/* <p className="text-gray-600 text-lg lg:text-sm max-w-xl leading-relaxed">
            Connect one-on-one with trusted sellers who understand your needs—discover 
            curated items, track your bids in real time, and enjoy a seamless, 
            personalized auction experience from start to finish.
          </p> */}

          <div className="flex flex-wrap gap-4 pt-4 ">
            {/* Play Store Button */}
            <a href="#" className="transition-transform hover:scale-105">
              <img 
                src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" 
                alt="Download on Play Store" 
                className="h-8 w-auto"
              />
            </a>

            {/* App Store Button */}
            <a href="#" className="transition-transform hover:scale-105">
              <img 
                src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg" 
                alt="Get it on App Store" 
                className="h-8 w-auto"
              />
            </a>
          </div>
        </div>

        {/* Right Content: Mobile Mockups */}
        <div className="relative flex justify-center lg:justify-end items-center">
          {/* Main Phone Mockup */}
          <div className="relative z-10 w-64 md:w-140 ">
             <img 
              src="/Phone Frame.png"
              alt="App Main Screen" 
              className="w-full h-auto"
            />
            {/* Logo Overlay on Phone (Matches your image) 
            <div className="absolute inset-0 flex items-center justify-center bg-white">
                <div className="text-center">
                    <div className="text-red-700 text-4xl mb-2">▲</div>
                    <p className="italic text-xl">Galleria <span className="font-bold text-red-700 not-italic">VSB</span></p>
                </div>
            </div>
            */}
          </div>

          {/* Background Phones (Left and Right) 
          <div className="absolute -left-4 lg:left-0 transform -translate-x-1/4 opacity-40 w-56 md:w-72 rounded-[2.5rem] overflow-hidden border-4 border-gray-300">
             <img src="/Phone Frame.png" alt="App Screen 2" />
          </div>
          <div className="absolute -right-4 lg:right-0 transform translate-x-1/4 opacity-40 w-56 md:w-72 rounded-[2.5rem] overflow-hidden border-4 border-gray-300">
             <img src="https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&q=80&w=1000" alt="App Screen 3" />
          </div>

          */}
        </div>

      </div>
    </section>
  );
};

export default AppStoreSection;