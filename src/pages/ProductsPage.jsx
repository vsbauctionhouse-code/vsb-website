import React, { useEffect, useState } from 'react';
import axiosInstance from '../api/axiosInstance';
import { useSearchParams, Link } from 'react-router-dom';
import parse from 'html-react-parser';
import Preloader from '../others/Preloader';

const ProductsPage = () => {

    const [searchParams] = useSearchParams();

    // Get both categoryId and subCategoryId from URL search parameters
    const categoryId = searchParams.get('categoryId');
    const subCategoryId = searchParams.get('subCategoryId');

    const [products, setProducts] = useState([]);
    const [auctions, setAuctions] = useState([]);
    const [BuyNow, setBuyNow] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                setLoading(true);
                setError(null);

                // Pass both parameters into the Axios params object
                const res = await axiosInstance.get('/master-products', {
                    params: {
                        categoryId: categoryId,
                        subCategoryId: subCategoryId
                    }
                });

                setProducts(res.data.data.others || []);
                setAuctions(res.data.data.auction || []);
                setBuyNow(res.data.data.buyNow || []);

            } catch (err) {
                setError(err.message || 'Failed to load products.');
            } finally {
                setLoading(false);
            }
        };

        // Fetch products if either categoryId or subCategoryId exists
        if (categoryId || subCategoryId) {
            fetchProducts();
        }
    }, [categoryId, subCategoryId]);

    // Loading State
    if (loading) {
        return (
            <Preloader />
        );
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

    return (
        <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
            {/* auctions */}
            <div className="max-w-7xl mx-auto">

                {/* Empty State */}
                {auctions.length === 0 ? (
                    ''
                ) : (
                    <>
                        {/* Header */}
                        <div className="mb-8">
                            <h1 className="text-3xl font-bold text-gray-900">Auction Products</h1>
                            <p className="mt-1 text-sm text-gray-500">Explore items available in this category</p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {auctions.map((product) => (
                                <div
                                    key={product._id}
                                    className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition duration-300 flex flex-col"
                                >
                                    <div className="h-48 w-full bg-gray-200 overflow-hidden relative">
                                        <img
                                            src={product.productPhotos[0]}
                                            alt={product.productName}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    <div className="p-4 flex-1 flex flex-col justify-between">
                                        <div>
                                            <h3 className="text-lg font-semibold text-gray-800 truncate">{product.productName}</h3>
                                            <p className="mt-1 text-sm text-gray-600 line-clamp-2">{parse(product.productDescription)}</p>
                                        </div>
                                        <div className="mt-4 flex items-center justify-between">
                                            <div className=' flex flex-col'>
                                                <span className="text-md font-bold text-gray-900">Estimated bid</span>
                                                <span className="text-md font-bold text-gray-900">₹ {product.estimatePrice}</span>
                                            </div>
                                            <Link
                                                to={`/auctiondetail/${product._id}?typeId=${product.auctionId}`}
                                                className="px-3 py-1.5 bg-gray-900 text-white text-sm font-medium rounded hover:bg-red-700 transition"
                                            >
                                                View Details
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </>
                )}
            </div>

            {/* buynow */}
            <div className="max-w-7xl mx-auto mt-4">

                {/* Empty State */}
                {BuyNow.length === 0 ? (
                    ''
                ) : (
                    <>
                        {/* Header */}
                        <div className="mb-8">
                            <h1 className="text-3xl font-bold text-gray-900">BuyNow Products</h1>
                            <p className="mt-1 text-sm text-gray-500">Explore items available in this category</p>
                        </div>
                        { /* Product Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {BuyNow.map((product) => (
                                <div
                                    key={product._id}
                                    className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition duration-300 flex flex-col"
                                >
                                    <div className="h-48 w-full bg-gray-200 overflow-hidden relative">
                                        <img
                                            src={product.productPhotos[0]}
                                            alt={product.productName}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    <div className="p-4 flex-1 flex flex-col justify-between">
                                        <div>
                                            <h3 className="text-lg font-semibold text-gray-800 truncate">{product.productName}</h3>
                                            <p className="mt-1 text-sm text-gray-600 line-clamp-2">{parse(product.productDescription)}</p>
                                        </div>
                                        <div className="mt-4 flex items-center justify-between">
                                            <div className=' flex flex-col'>
                                                <span className="text-md font-bold text-gray-900">Price</span>
                                                <span className="text-md font-bold text-gray-900">₹ {product.estimatePrice}</span>
                                            </div>
                                            <Link
                                                to={`/buynowdetail/${product._id}`}
                                                className="px-3 py-1.5 bg-gray-900 text-white text-sm font-medium rounded hover:bg-red-700 transition"
                                            >
                                                View Details
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                    </>
                )}
            </div>

            {/* others */}
            <div className="max-w-7xl mx-auto mt-4">

                {/* Empty State */}
                {products.length === 0 ? (
                    ''
                ) : (
                    <>
                        {/* Header */}
                        <div className="mb-8">
                            <h1 className="text-3xl font-bold text-gray-900">Other Products</h1>
                            <p className="mt-1 text-sm text-gray-500">Explore items available in this category</p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {products.map((product) => (
                                <div
                                    key={product._id}
                                    className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition duration-300 flex flex-col"
                                >
                                    <div className="h-48 w-full bg-gray-200 overflow-hidden relative">
                                        <img
                                            src={product.productPhotos[0]}
                                            alt={product.productName}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    <div className="p-4 flex-1 flex flex-col justify-between">
                                        <div>
                                            <h3 className="text-lg font-semibold text-gray-800 truncate">{product.productName}</h3>
                                            <p className="mt-1 text-sm text-gray-600 line-clamp-2">{parse(product.productDescription)}</p>
                                        </div>
                                        <div className="mt-4 flex items-center justify-between">
                                            <div className=' flex flex-col'>
                                                <span className="text-md font-bold text-gray-900">Price </span>
                                                <span className="text-md font-bold text-gray-900">₹ {product.estimatePrice}</span>
                                            </div>
                                            <Link
                                                to={`/otherproductdetails/${product._id}`}
                                                className="px-3 py-1.5 bg-gray-900 text-white text-sm font-medium rounded hover:bg-red-700 transition"
                                            >
                                                View Details
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default ProductsPage;