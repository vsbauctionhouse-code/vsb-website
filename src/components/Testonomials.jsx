import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote, QuoteIcon } from 'lucide-react';

const Testonomials = () => {
  // Sample data - you can add more reviews here
  const reviews = [
    {
      id: 1,
      title: "Fantastic Bidding Item!",
      content: "You are welcome to alter the main elements according to the services and tactics you provide for every plan. This breakdown makes it easier for prospective customers to comprehend the precise value.",
      name: "Mr. Daniel Scoot",
      role: "CEO at Axleo",
      image: "https://randomuser.me/api/portraits/men/32.jpg"
    },
    {
      id: 2,
      title: "Great User Experience!",
      content: "The platform is incredibly intuitive. I was able to list my first antique item within minutes, and the bidding process was transparent and exciting from start to finish.",
      name: "Sarah Jenkins",
      role: "Collector",
      image: "https://randomuser.me/api/portraits/women/44.jpg"
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
  };

  return (
    <section className="bg-[#FEDDD6]/50 py-24 px-6  relative overflow-hidden">
      <div className="max-w-4xl mx-auto text-center">
        
        {/* Header */}
        <div className="mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-4">
            What Our <span className="text-[#040404]/73">Client say?</span>
          </h2>
          <p className="text-[#040404]/73 ">
            Feel free adapt this based on the specific managed services, features
          </p>
        </div>

        {/* Testimonial Card Area */}
        <div className="relative px-12 md:px-20">
          
          {/* Quote Icon */}
          <div className="flex justify-center mb-6">
             <Quote size={48} strokeWidth={0.5} className="text-[#B90101]/30 "  />
          </div>
          

          {/* Content with Animation Key */}
          <div key={currentIndex} className="animate-fadeIn">
            <h4 className="text-gray-900  mb-6 text-md tracking-wide ">
              {reviews[currentIndex].title}
            </h4>
            
            <p className="text-[#040404]/73 text-md md:text-md leading-relaxed mb-10 max-w-2xl mx-auto">
              "{reviews[currentIndex].content}"
            </p>

            {/* User Info */}
            <div className="flex flex-col items-center">
              <img 
                src={reviews[currentIndex].image} 
                alt={reviews[currentIndex].name} 
                className="w-16 h-16 rounded-full object-cover border-2 border-white shadow-md mb-4"
              />
              <h5 className="font-bold text-gray-900 text-lg">{reviews[currentIndex].name}</h5>
              <p className="text-[#040404]/73 text-sm font-medium">{reviews[currentIndex].role}</p>
            </div>
          </div>

          {/* Navigation Buttons */}
          <button 
            onClick={prevSlide}
            className="absolute cursor-pointer left-0 top-1/2 -translate-y-1/2 p-2 rounded-full border border-gray-300 hover:bg-white hover:border-red-700 transition-all text-gray-600 hover:text-red-700"
          >
            <ChevronLeft size={24} />
          </button>
          
          <button 
            onClick={nextSlide}
            className="absolute cursor-pointer right-0 top-1/2 -translate-y-1/2 p-2 rounded-full border border-gray-300 hover:bg-white hover:border-red-700 transition-all text-gray-600 hover:text-red-700"
          >
            <ChevronRight size={24} />
          </button>
        </div>

      </div>
    </section>
  );
};

export default Testonomials;