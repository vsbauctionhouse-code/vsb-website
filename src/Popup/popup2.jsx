import React from 'react';

const Popup2 = () => {
  return (
    /* py-16 -> py-8 (Height km ki) | max-w-4xl -> max-w-3xl (Width km ki) */
    <>
      <section className=" mx-24 py-8 px-6 lg:px-20 font-serif  rounded-2xl">
        <div className="bg-white    max-w-3xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">

          {/* Left Content */}
          <div className="space-y-1">
            {/* text-5xl -> text-3xl (Heading size chota) */}
            <h2 className="text-3xl lg:text-4xl leading-tight text-black font-bold">
              Download <span className="text-red-700 ">Galleria</span> <br />
              <span className="text-red-700 font-bold">Vsb</span> For Your Mobile
            </h2>

            {/* text-sm (Description size chota) */}
            <p className="text-gray-600 text-sm max-w-md leading-relaxed">
              Connect one-on-one with trusted sellers who understand your needs—discover curated items, track your bids in real time, and enjoy a seamless, personalized auction experience from start to finish.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <a href="#" className="transition-transform hover:scale-105">
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                  alt="Play Store"
                  className="h-7 w-auto"
                />
              </a>

              <a href="#" className="transition-transform hover:scale-105">
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg"
                  alt="App Store"
                  className="h-7 w-auto"
                />
              </a>
            </div>
          </div>

          {/* Right Content: Smaller Mobile Mockup */}
          <div className="relative flex justify-center lg:justify-end items-center">
            {/* w-64/80 -> w-48/56 (Phone ki width km ki) */}
            <div className="relative z-10 w-48 md:w-56">
              <img
                src="/Phone Frame.png"
                alt="App Main Screen"
                className="w-full h-auto drop-shadow-lg"
              />
            </div>
          </div>

        </div>
      </section>
    </>
  );
};

export default Popup2;