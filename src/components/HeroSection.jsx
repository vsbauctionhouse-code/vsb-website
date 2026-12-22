import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const HeroSection = () => {
 const navigate=useNavigate();
  return (
    <section className="relative h-[80vh] min-h-[600px] w-full flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url('/5.jpg')`,
          backgroundPosition: 'center',
          backgroundSize: 'cover'
        }}
      >
        {/* <div className="absolute inset-0 bg-black/60"></div> Dark overlay */}
      </div>

      {/* Content Container */}
      <div className="relative z-10 max-w-5xl px-6 text-center mt-72 text-white">

        {/* Top Tagline
        <div className="flex items-center justify-center gap-2 mb-4 bg-gray-200/10 w-fit mx-auto px-4 py-4 ">
          <span className="text-[#FFDDD7] text-lg">
            <img src="/SVG.png" alt="icon" className='w-4' />
          </span>
          <span className="uppercase tracking-[0.2em] text-xs font-semibold">Galleria You Can Trust</span>
          <span className="text-[#FFDDD7] text-lg">
            <img src="/SVG.png" alt="icon" className='w-4' />
          </span>
        </div>

        {/* Main Title 
        <h1 className="text-5xl md:text-5xl font-bold leading-tight mb-8">
          Select <span className='text-gray-300'>Our Product </span> <br />
          At Our Auction.
        </h1>

        {/* Feature List 
        <div className="flex flex-wrap justify-center gap-6 md:gap-10 mb-10 text-sm md:text-base">
          <div className="flex items-center gap-2">
            <div >
              <img src="/iconh.png" alt='icon' />
            </div>
            <span className='font-bold'>Auction Excellence</span>
          </div>
          <div className="flex items-center gap-2">
            <div >
              <img src="/iconh.png" alt='icon' />
            </div>
            <span className='font-bold'>Moneyback Guarantee</span>
          </div>
          <div className="flex items-center gap-2">
            <div >
              <img src="/iconh.png" alt='icon' />
            </div>
            <span className='font-bold'>24/7 Support</span>
          </div>
        </div> */}

        {/* CTA Buttons */}
        {/* <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <p 
          
          className="bg-[#FFDDD7] hover:bg-[#000] hover:text-white text-gray-900 px-8 py-4 rounded-md font-bold transition-all flex items-center justify-center gap-2 group w-full sm:w-auto">
            <Link to={`list/${"live"}`}>Start A Bid</Link>
            <span className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform font-bold">↘</span>
          </p>
          <p
          onClick={()=>navigate('/sellingpage')}
          className="bg-white cursor-pointer hover:bg-gray-100 text-gray-900 px-8 py-4 rounded-md font-bold transition-all w-full sm:w-auto">
            Sell Your Items
          </p>
        </div> */}

      </div>
    </section>
  );
};

export default HeroSection;