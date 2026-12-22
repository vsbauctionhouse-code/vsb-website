import React, { useEffect, useState } from 'react';
import { Plus, Minus, Mail } from 'lucide-react';
import axiosInstance from '../api/axiosInstance';

const Faqsection = () => {
  const [openIndex, setOpenIndex] = useState(0); // First one open by default
  const [activeTab, setActiveTab] = useState('General');
  const [data, setData] = useState([]);



  useEffect(() => {
    const fetchFaq = async () => {
      try {
        
        const response = await axiosInstance.get('/faq');
        const result = response.data.data;

        setData(result);

      } catch (err) {
        console.log(err);
      }
    };

    fetchFaq();
  }, []);

  const faqs =data;
  return (
    <section id='faq' className=" hidden sm:block   bg-white py-20 px-12 ">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-16">
          <span className="bg-[#ffddd7] text-black px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest inline-flex items-center gap-2 mb-6">
            <span className="text-[10px] text-black">→</span> QUESTIONS
          </span>
          <h2 className="text-4xl md:text-5xl font-bold">
            Answers to Your <span className="text-[#040404]/73 font-normal ">Questions</span>
          </h2>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <div className="lg:w-1/4 space-y-4">
            <div className="bg-[#FFF9F0] rounded-2xl overflow-hidden shadow-sm">
              <button
                onClick={() => setActiveTab('General')}
                className={`w-full py-6 text-xl font-medium transition-colors ${activeTab === 'General' ? 'text-red-700' : 'text-gray-800'}`}
              >
                General
              </button>
              <div className="h-[1px] bg-gray-100 mx-6"></div>
              <button
                onClick={() => setActiveTab('Bidding')}
                className={`w-full py-6 text-xl font-medium transition-colors ${activeTab === 'Bidding' ? 'text-red-700' : 'text-gray-800'}`}
              >
                Bidding
              </button>
            </div>

            {/* Help Card */}
            <div className="bg-[#F3EFFF] p-8 rounded-2xl text-center shadow-sm">
              <h4 className="text-xl font-bold text-gray-900 leading-tight mb-4 px-4">
                Ask the help community write now!
              </h4>
              <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 border border-red-100">
                <Mail className="text-red-500" size={28} />
              </div>
              <p className="text-xs text-blue-600 mb-1">To Send Mail</p>
              <p className="text-lg font-bold text-gray-900 ">info@gmail.com</p>
            </div>
          </div>

          {/* Accordion List */}
          <div className="lg:w-3/4 space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="cursor-pointer   border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full cursor-pointer flex items-center justify-between p-6 text-left"
                >
                  <span className="text-lg  text-gray-900 font-bold">{faq.question}</span>
                  <div className={`flex items-center justify-center w-8 h-8 rounded-full transition-colors ${openIndex === index ? 'bg-[#FFDDD7] text-grey-900' : 'bg-[#FFDDD7] text-grey-900'}`}>
                    {openIndex === index ? <Minus size={18} /> : <Plus size={18} />}
                  </div>
                </button>

                {openIndex === index && (
                  <div className="px-6 pb-8">
                    <div className="h-[1px] bg-gray-100 mb-6"></div>
                    <p className="text-[#040404]/73 leading-relaxed  ">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Faqsection;