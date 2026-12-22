import React, { useEffect, useState } from 'react';
import axiosInstance from '../api/axiosInstance';
import { useSearchParams, Link } from 'react-router-dom';
import parse from 'html-react-parser';
import Preloader from '../others/Preloader';
import MessageCard2 from '../components/MessageCard2';

const SearchDetailsPage = () => {
    const [searchParams] = useSearchParams();
    const query = searchParams.get('query');
    const status = searchParams.get('status');
    const [auctions, setAuctions] = useState([]);
    const [buyNow, setBuyNow] = useState([]); // 
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                setLoading(true);
                setError(null);

                const res = await axiosInstance.get(`/product-list?searchData=${query}`);

                setAuctions(res.data.data.auction || []);
                setBuyNow(res.data.data.buyNow || []);

            } catch (err) {
                setError(err.message || 'Failed to load products.');
            } finally {
                setLoading(false);
            }
        };

        if (query) {
            fetchProducts();
        } else {
            setAuctions([]);
            setBuyNow([]);
        }
    }, [query]);

    // Loading State
    if (loading) {
        return <Preloader />;
    }

   
    // Error State
    if (error) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
                <div className="bg-white p-6 rounded-lg shadow-md max-w-md w-full text-center">
                    <div className="text-red-500 text-xl font-semibold mb-2">Oops! Something went wrong</div>
                    <p className="text-gray-600 mb-4">{error}</p>
                    <button
                        onClick={() => window.location.reload()}
                        className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition"
                    >
                        Retry
                    </button>
                </div>
            </div>
        );
    }

    const hasResults = auctions.length > 0 || buyNow.length > 0;

    return (
        <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
            {hasResults ? (
                <>
                    {/* Auctions Section */}
                    {auctions.length > 0 && (
                        <div className="max-w-7xl mx-auto mb-12">
                            <div className="mb-8">
                                <h1 className="text-3xl font-bold text-gray-900">Auction Products</h1>
                                <p className="mt-1 text-sm text-gray-500">Explore items matching your search</p>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                                {auctions.map((product) => (
                                    <div
                                        key={product._id || product.productId}
                                        className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition duration-300 flex flex-col"
                                    >
                                        <div className="h-48 w-full bg-gray-200 overflow-hidden relative">
                                            <img
                                                src={product.productPhoto?.[0] || ''}
                                                alt={product.productName}
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                        <div className="p-4 flex-1 flex flex-col justify-between">
                                            <div>
                                                <h3 className="text-lg font-semibold text-gray-800 truncate">{product.productName}</h3>
                                            </div>
                                            <div className="mt-4 flex items-center justify-between">
                                                <div className="flex flex-col">
                                                    <span className="text-md font-bold text-gray-900">Estimated bid</span>
                                                    <span className="text-md font-bold text-gray-900">₹ {product.estimatePrice}</span>
                                                </div>
                                                <Link
                                                    to={`/auctiondetail/${product.productId}?typeId=${product.auctionId || product.productId}`}
                                                    className="px-3 py-1.5 bg-gray-900 text-white text-sm font-medium rounded hover:bg-red-700 transition"
                                                >
                                                    View Details
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* BuyNow Section */}
                    {buyNow.length > 0 && (
                        <div className="max-w-7xl mx-auto">
                            <div className="mb-8">
                                <h1 className="text-3xl font-bold text-gray-900">BuyNow Products</h1>
                                <p className="mt-1 text-sm text-gray-500">Explore items matching your search</p>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                                {buyNow.map((product) => (
                                    <div
                                        key={product._id || product.productId}
                                        className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition duration-300 flex flex-col"
                                    >
                                        <div className="h-48 w-full bg-gray-200 overflow-hidden relative">
                                            <img
                                                src={product.productPhoto?.[0] || ''}
                                                alt={product.productName}
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                        <div className="p-4 flex-1 flex flex-col justify-between">
                                            <div>
                                                <h3 className="text-lg font-semibold text-gray-800 truncate">{product.productName}</h3>
                                            </div>
                                            <div className="mt-4 flex items-center justify-between">
                                                <div className="flex flex-col">
                                                    <span className="text-md font-bold text-gray-900">Price at</span>
                                                    <span className="text-md font-bold text-gray-900">₹ {product.sellPrice}</span>
                                                </div>
                                                <Link
                                                    to={`/buynowdetail/${product.productId}`}
                                                    className="px-3 py-1.5 bg-gray-900 text-white text-sm font-medium rounded hover:bg-red-700 transition"
                                                >
                                                    View Details
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </>
            ) : (
                <MessageCard2 name={'Details are not found'}  status={status}/>
            )}
        </div>
    );
};

export default SearchDetailsPage;