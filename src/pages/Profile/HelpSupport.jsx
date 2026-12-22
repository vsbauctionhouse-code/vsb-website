import React, { useEffect, useState } from 'react';
import { Plus, Minus, Mail, Phone } from 'lucide-react';
import axiosInstance from '../../api/axiosInstance';

const HelpSupport = () => {
    const [openIndex, setOpenIndex] = useState(0); // First item open by default
    const [faqs, setFaqs] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchFaq = async () => {
            try {
                const response = await axiosInstance.get('/faq');
                // Adjust this depending on your API structure (e.g., response.data or response.data.data)
                const result = response.data?.data || response.data || [];
                setFaqs(result);
            } catch (err) {
                console.error('Failed to fetch FAQs:', err);
            } finally {
                setLoading(false);
            }
        };

        fetchFaq();
    }, []);

    return (
        <div className="flex-1 p-4 md:p-6 lg:p-12 bg-white w-full">
            <h2 className="mb-6 text-4xl font-bold">
                Answers to Your <span className="text-red-900">Questions</span>
            </h2>

            {loading ? (
                <p className="text-gray-500">Loading FAQs...</p>
            ) : faqs.length === 0 ? (
                <p className="text-gray-500">No FAQs available at the moment.</p>
            ) : (
                <div className="lg:w-3/4 space-y-4">
                    {faqs.map((faq, index) => (
                        <div
                            key={faq._id || index}
                            className="border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
                        >
                            <button
                                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                                className="w-full flex items-center justify-between p-6 text-left"
                            >
                                <span className="text-lg text-gray-900 font-bold">{faq.question}</span>
                                <div
                                    className={`flex items-center justify-center w-8 h-8 rounded-full transition-colors ${
                                        openIndex === index ? 'bg-red-700 text-white' : 'bg-[#F9F1EF] text-red-700'
                                    }`}
                                >
                                    {openIndex === index ? <Minus size={18} /> : <Plus size={18} />}
                                </div>
                            </button>

                            {openIndex === index && (
                                <div className="px-6 pb-8">
                                    <div className="h-[1px] bg-gray-100 mb-6"></div>
                                    <p className="text-red-700/80 leading-relaxed font-bold">
                                        {faq.answer}
                                    </p>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}

            {/* Support Footer Section */}
            <div className="lg:w-3/4 space-y-4 mt-12">
                <h3 className="text-2xl font-bold text-gray-900">Still have any questions?</h3>
                <p className="text-gray-600">
                    It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged.
                </p>

                <div className="space-y-2 pt-2">
                    <div className="flex items-center gap-3 text-red-600 font-medium">
                        <Phone size={18} />
                        <span>+44 09876543210</span>
                    </div>
                    <div className="flex items-center gap-3 text-red-600 font-medium">
                        <Phone size={18} />
                        <span>+44 09876543210</span>
                    </div>
                    <div className="flex items-center gap-3 text-red-600 font-medium">
                        <Mail size={18} />
                        <span>example123@gmail.com</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HelpSupport;