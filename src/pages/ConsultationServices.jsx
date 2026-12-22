import React, { useState, useEffect, useContext } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import axiosInstance from '../api/axiosInstance';
import { AuthContext } from '../context/AuthContext';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { MessageToast } from '../components/Messagetoast';

const ConsultationServices = () => {

    const navigate = useNavigate();
    const location = useLocation();
    const [formData, setFormData] = useState({
        name: '',
        phoneNumber: '',
        email: '',
        categoryId: '',
        queryDescription: ''
    });
    const [loading, setLoading] = useState(false);
    const [savedData, setSavedData] = useState([]);
    const auth = useContext(AuthContext);
    const user = auth?.user;

    const fetchData = async () => {
        try {
            setLoading(true);
            const response = await axiosInstance.get('/category');
            if (response.data && response.data.code === 200) {
                const categories = response.data.data || [];
                setSavedData(categories);
            }
        } catch (err) {
            console.error("category data fetch failure:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (user) {
            try {
                const response = await axiosInstance.post('/add-consultation', formData);
                console.log('Consultation Request Submitted Successfully:', response.data);
                // alert('Consultation request submitted successfully!');
                MessageToast('success','Consultation request submitted successfully!')
                setFormData({
                    name: '',
                    phoneNumber: '',
                    email: '',
                    categoryId: '',
                    queryDescription: ''
                })
            } catch (error) {
                console.error('Error submitting consultation request:', error.response?.data || error.message);
                // alert('Failed to submit consultation request. Please try again.');
                MessageToast('error','Failed to submit consultation request. Please try again.')
            }
        } else {
           navigate('/login', { state: { from: location } });
        }
    };

    return (
        <div className="min-h-screen bg-white text-gray-800">

            {/* --- HERO SECTION --- */}
            <div
                className="relative h-[400px] bg-cover bg-center flex flex-col justify-center items-center text-center px-4"
                style={{
                    backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url('https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?q=80&w=1200')`
                }}
            >
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                    Our Consultation Services
                </h1>
                {/* <p className="text-gray-300 max-w-2xl text-xs md:text-sm leading-relaxed">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                </p> */}
            </div>

            {/* --- MAIN CONTENT SECTION --- */}
            <div className="max-w-6xl mx-auto px-4 py-16">

                {/* Section Header */}
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold mb-3">
                        Consult With <span className="text-red-500">VSB Auction House</span>
                    </h2>
                    {/* <p className="text-gray-400 text-xs max-w-xl mx-auto leading-relaxed">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                    </p> */}
                </div>

                {/* Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

                    {/* LEFT: FORM SECTION */}
                    <form onSubmit={handleSubmit} className="lg:col-span-6 space-y-5">
                        <div>
                            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1">Name</label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                placeholder="Your Name"
                                className="w-full px-4 py-2.5 border border-gray-200 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-400 text-sm"
                                onChange={handleInputChange}
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1">Phone Number</label>
                            <input
                                type="tel"
                                name="phoneNumber"
                                value={formData.phoneNumber}
                                placeholder="+91"
                                className="w-full px-4 py-2.5 border border-gray-200 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-400 text-sm"
                                onChange={handleInputChange}
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1">Email</label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                placeholder="user@gmail.com"
                                className="w-full px-4 py-2.5 border border-gray-200 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-400 text-sm"
                                onChange={handleInputChange}
                                required
                            />
                        </div>

                        <div className="relative">
                            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1">Consultation Category</label>
                            <select
                                name="categoryId"
                                value={formData.categoryId}
                                onChange={handleInputChange}
                                className="w-full border border-gray-200 rounded-sm px-4 py-3 text-sm text-gray-500 bg-white outline-none focus:border-red-500 transition-colors"
                                required
                            >
                                <option value="">Select a category</option>
                                {savedData.map((item) => (
                                    <option key={item._id} value={item._id}>{item.categoryName}</option>
                                ))}
                            </select>
                            {/* <ChevronDown className="absolute right-3 bottom-3 w-4 h-4 text-gray-400 pointer-events-none" />
                         */}
                        </div>

                        <div>
                            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1">Describe your Query</label>
                            <textarea
                                name="queryDescription"
                                value={formData.queryDescription}
                                rows="5"
                                placeholder="Write your query..."
                                className="w-full px-4 py-2.5 border border-gray-200 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-400 text-sm resize-none"
                                onChange={handleInputChange}
                                required
                            ></textarea>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-black text-white py-3 rounded-md font-medium text-sm tracking-wide hover:bg-gray-900 transition-colors mt-2 disabled:opacity-50"
                        >
                            {loading ? 'Submitting...' : 'Submit'}
                        </button>
                    </form>

                    {/* RIGHT: IMAGE COLLAGE SECTION */}
                    <div className="lg:col-span-6 relative h-[450px] w-full max-w-[480px] mx-auto lg:pl-6">
                        <div className="w-[85%] h-[80%] rounded-2xl overflow-hidden shadow-lg border-4 border-white">
                            <img
                                src="/image (2).png"
                                alt="Vintage asset showcase"
                                className="w-full h-full object-cover"
                            />
                        </div>

                        <div className="absolute right-0 bottom-4 w-[52%] h-[48%] rounded-xl overflow-hidden shadow-xl border-4 border-white z-10">
                            <img
                                src="https://images.unsplash.com/photo-1605721911519-3dfeb3be25e7?q=80&w=400"
                                alt="Classic masterpiece review"
                                className="w-full h-full object-cover grayscale"
                            />
                        </div>

                        <div className="absolute top-[40%] right-[-15px] bg-white px-4 py-3 rounded-xl shadow-xl border border-gray-100 flex items-center gap-3 z-20 max-w-[200px]">
                            <div className="p-2 bg-gray-50 rounded-lg">
                                <HelpCircle className="w-5 h-5 text-gray-600" />
                            </div>
                            <div>
                                <h4 className="text-sm font-bold text-gray-900">5.6k+ Consultation</h4>
                                <p className="text-[10px] text-gray-400 leading-tight">Number Of Total Consultation</p>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default ConsultationServices;