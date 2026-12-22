import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../api/axiosInstance';
import Preloader from '../others/Preloader';

const BuyNow = () => {
    const navigate = useNavigate();
    const [showAll, setShowAll] = useState(false);

    const [buyNow, setBuyNow] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchBuynow = async () => {
            try {
                setLoading(true);
                const response = await axiosInstance.get('/buy-now');

                // Ensure data is always an array, even if API returns null/undefined/object
                const responseData = response.data?.data?.data;

                console.log('responseData', responseData);
                if (Array.isArray(responseData)) {
                    setBuyNow(responseData);
                } else if (Array.isArray(response.data)) {
                    setBuyNow(response.data); // Fallback in case endpoint returns array directly
                } else {
                    setBuyNow([]);
                }
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchBuynow();
    }, []);

    if (loading) return <Preloader />;
    if (error) return <div className="p-10 text-center text-red-500 font-bold">Error: {error}</div>;

    // Optional chaining and fallback array prevent app crash
    const products = (Array.isArray(buyNow) ? buyNow : []).map((item, index) => {
        const bgColors = ["#FFFFFF", "#FDF8E9", "#F2EEE8", "#FFFFFF"];
        return {
            id: item._id,
            title: item.productName || 'Untitled Product',
            bgColor: bgColors[index % bgColors.length],
            img: item.productPhotos && item.productPhotos.length > 0
                ? item.productPhotos[0]
                : 'https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?auto=format&fit=crop&q=80&w=400',
            price: item.sellPrice ? `Rs ${item.sellPrice.toLocaleString('en-IN')}` : 'N/A',
            isFavourite: item.isFavourite ?? false
        };
    });

    const visibleProducts = showAll ? products : products.slice(0, 4);

    return (
        (visibleProducts.length > 0) ?

            <section className="bg-white py-16 px-8">
                <div className="max-w-7xl mx-auto">

                    {/* Header Section */}
                    <div className="flex flex-col items-center text-center sm:flex-row sm:justify-between sm:text-left">

                        {/* Heading & Subtitle Group */}
                        <div className="flex flex-col items-center sm:items-start mb-4">
                            <h2 className="text-4xl font-bold text-gray-900">
                                Buy<span className='text-[#3F2A00]'> Now</span>
                            </h2>
                            {/* <p className="text-gray-500 my-4 text-sm">
                                Feel free to adapt this based on the specific managed services, features
                            </p> */}
                        </div>

                        {/* View All Toggle Button (Hidden on mobile, visible on sm and up) */}
                        <p
                            onClick={() => navigate('/buynowlistpage')}
                            className="hidden sm:block font-semibold cursor-pointer text-[#3F2A00] text-sm hover:underline mt-4 sm:mt-0"
                        >
                            View All
                        </p>

                    </div>




                    {/* Product Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {visibleProducts.map((product) => (
                            <div
                                key={product.id}
                                className="bg-white cursor-pointer border border-gray-100 rounded-lg shadow-sm hover:shadow-md transition-shadow p-3 flex flex-col"
                            >
                                {/* Product Image Wrapper */}
                                <div className="aspect-[4/3] w-full bg-gray-400 rounded-md overflow-hidden mb-4">
                                    <img
                                        src={product.img}
                                        alt={product.title}
                                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                                    />
                                </div>

                                {/* Product Info */}
                                <div className="flex-grow mb-2">
                                    <h3 className="text-md font-bold text-gray-900  min-h-[40px]">
                                        {product.title}
                                    </h3>
                                    <div >
                                        <p className="text-md text-gray-400 ">Price</p>
                                        <p className="text-lg font-bold text-gray-900">{product.price}</p>
                                    </div>
                                </div>

                                {/* Buy Button */}
                                <p
                                    onClick={() => navigate(`/buynowdetail/${product.id}`)}
                                    className="w-full bg-[#f3bbbb] text-center text-grey-900 text-xs font-extrabold py-3 rounded-md hover:bg-gray-800 hover:text-white transition-colors  tracking-wider"
                                >
                                    Buy Now
                                </p>

                            </div>
                        ))}
                    </div>
                    <div className="flex justify-center w-full mt-4">
                        <p
                            onClick={() => navigate('/buynowlistpage')}
                            className="block sm:hidden font-semibold cursor-pointer text-[#3F2A00] text-sm underline  hover:underline mt-4 sm:mt-0"
                        >
                            View All
                        </p>
                    </div>
                </div>
            </section>
            : ''


    );
};

export default BuyNow;