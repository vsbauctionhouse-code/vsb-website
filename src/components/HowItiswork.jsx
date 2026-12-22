import React from 'react';
import { UserPlus, Search, Hammer, Wallet } from 'lucide-react';

const HowItiswork = () => {
  const steps = [
    {
      id: "01",
      title: "Registration",
      points: ["Specific Information", "Required For Registration", "Such As Identification"],
      icon: '/Icon4.png',
      bgColor: "bg-[#FFF9F0]", // Cream/Beige
      textColor: "text-black",
      stepColor: "text-gray-900"
    },
    {
      id: "02",
      title: "Select Product",
      points: ["Search Your Auction", "Find The Right Product", "Choose Your Final Auction"],
      icon: '/icon1.png',
      bgColor: "bg-[#C4342D]", // Red
      textColor: "text-white",
      stepColor: "text-red-200"
    },
    {
      id: "03",
      title: "Go to Bidding",
      points: ["Choose The Bid Product", "Bid According Your Ability", "Keep Your Eyes On The Bid"],
      icon: '/icon2.png',
      bgColor: "bg-[#FFF0F3]", // Light Pink
      textColor: "text-black",
      stepColor: "text-gray-900"
    },
    {
      id: "04",
      title: "Make Payment",
      points: ["Specific Information", "Required For Registration", "Such As Identification"],
      icon: '/Icon3.png',
      bgColor: "bg-[#1E4382]", // Deep Blue
      textColor: "text-white",
      stepColor: "text-blue-200"
    }
  ];

  return (
    <section id='bidId' className=" hidden sm:block     py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto text-center mb-20">
        <h2 className="text-4xl md:text-4xl font-bold mb-4">
          How It’s Work
        </h2>
        <p className="text-gray-500 max-w-2xl mx-auto">
          Feel free adapt this based on the specific managed services, features
        </p>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-start">
        {steps.map((step, index) => {
          // Check if it's the 1st (index 0) or 3rd (index 2) card
          const isUpCard = index === 0 || index === 2;

          return (
            <div 
              key={index} 
              className={`
                ${step.bgColor} ${step.textColor} 
                p-8 rounded-xl shadow-sm flex flex-col h-full 
                transition-all duration-300
                /* Initial offset up for 1st and 3rd cards on large screens */
                ${isUpCard ? 'lg:-translate-y-8' : 'lg:translate-y-8'}
                /* Hover effect building on top of the initial position */
                hover:-translate-y-12
              `}
            >
              {/* Header: Icon and Step Number */}
              <div className="flex justify-between items-start mb-10">
                <div className="opacity-80">
                 <img src={step.icon} alt={step.title} />
                </div>
                <span className={`text-sm font-bold uppercase tracking-widest ${step.stepColor}`}>
                  Step {step.id}
                </span>
              </div>

              {/* Content */}
              <h3 className="text-2xl font-bold mb-6">{step.title}</h3>
              
              <ul className="space-y-4 mt-auto">
                {step.points.map((point, i) => (
                  <li key={i} className="flex items-start text-sm border-t border-black/10 pt-3 first:border-0 first:pt-0">
                    <span className="mr-2 font-bold">{String(i + 1).padStart(2, '0')}.</span>
                    <span className="opacity-90">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default HowItiswork;