import React, { useEffect, useState } from 'react';
import axiosInstance from '../api/axiosInstance';
import Preloader from '../others/Preloader';
import { useNavigate } from 'react-router-dom';

const AllCategoriesPage = () => {
    const navigate = useNavigate();
    const [categories, setCategories] = useState([]);
    const [subCategories, setSubCategories] = useState([]);
    const [isPopupOpen, setIsPopupOpen] = useState(false);
    const [loading, setLoading] = useState(true);
    const [subLoading, setSubLoading] = useState(false);
    const [error, setError] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');

    // Pagination states
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const pageSize = 12;

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                setLoading(true);
                // Passing page and pageSize parameters to the API
                const response = await axiosInstance.get(`/master-category?page=${page}&pageSize=${pageSize}`);
                
                // Adjust based on your API's response layout for pagination
                const Categorydata = response.data.data.data;
                const totalCount = response.data.data.totalCount || response.data.data.total || 0;
                
                if (totalCount > 0) {
                    setTotalPages(Math.ceil(totalCount / pageSize));
                } else {
                    // Fallback if totalCount is missing: check length to deduce if next page exists
                    setTotalPages(Categorydata.length < pageSize ? page : page + 1);
                }

                const formattedCategories = Categorydata.map((item) => ({
                    id: item.categoryId,
                    name: item.categoryName,
                    img: item.categoryLogo,
                    count: `${item.totalItems} Item${item.totalItems === 1 ? '' : 's'}`
                }));

                setCategories(formattedCategories);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchCategories();
    }, [page]); // Re-fetches categories whenever the page changes

    const handleSubCategory = async (id) => {
        try {
            setSubLoading(true);
            const response = await axiosInstance.get(`/master-subCategory?categoryId=${id}`);
            const data = response.data.data;

            if (!data || data.length === 0) {
                setIsPopupOpen(false);
                navigate(`/product?categoryId=${id}`);
                return;
            }
            setIsPopupOpen(true);
            setSubCategories(data);
        } catch (error) {
            console.log("Error fetching subcategories:", error);
            setSubCategories([]);
        } finally {
            setSubLoading(false);
        }
    };

    // Filter categories based on search input
    const filteredCategories = categories.filter((item) =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    if (loading) return <Preloader />;
    if (error) return <div className="p-10 text-center text-red-500 font-bold">Error: {error}</div>;

    return (
        <div className="bg-[#FEDDD6]/30 min-h-screen py-12 px-4 sm:px-6 lg:px-8 flex flex-col justify-between">
            <div className="max-w-7xl mx-auto w-full">

                {/* Page Header & Search Bar Section */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10 pb-6 border-b border-gray-300">
                    <div>
                        <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">
                            All <span className="text-[#3F2A00]">Categories</span>
                        </h1>
                        <p className="text-gray-600 mt-1 text-sm sm:text-base">
                            Explore our wide range of categories and find exactly what you are looking for.
                        </p>
                    </div>

                    {/* Optional Search / Filter input */}
                    <div className="w-full md:w-72">
                        <input
                            type="text"
                            placeholder="Search categories..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#3F2A00] bg-white text-sm shadow-sm"
                        />
                    </div>
                </div>

                {/* Categories Grid Container */}
                {filteredCategories.length === 0 ? (
                    <div className="py-20 text-center text-gray-500 font-medium">
                        No categories found matching "{searchQuery}".
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {filteredCategories.map((item) => (
                            <div
                                key={item.id}
                                onClick={() => handleSubCategory(item.id)}
                                className="group bg-white rounded-2xl p-5 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col items-center text-center border border-gray-100 hover:border-amber-200 relative mt-6"
                            >
                                {/* Floating Image Container */}
                                <div className="w-24 h-24 -mt-14 mb-4 overflow-hidden rounded-2xl shadow-md bg-gray-100 border-2 border-white">
                                    <img
                                        src={item.img}
                                        alt={item.name}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                                        loading="lazy"
                                    />
                                </div>

                                {/* Text Content */}
                                <h3 className="font-bold text-lg text-gray-900 group-hover:text-amber-900 transition-colors line-clamp-1">
                                    {item.name}
                                </h3>
                                <p className="text-gray-500 text-xs sm:text-sm mt-1 font-medium">
                                    {item.count}
                                </p>
                            </div>
                        ))}
                    </div>
                )}

                {/* Bottom Pagination Component */}
                <div className="flex justify-between items-center mt-12 pt-6 border-t border-gray-300">
                    <button
                        onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
                        disabled={page === 1}
                        className={`px-5 py-2.5 rounded-xl border border-gray-400 font-medium text-sm transition ${
                            page === 1
                                ? 'bg-gray-200 text-gray-400 cursor-not-allowed border-gray-300'
                                : 'bg-white text-gray-800 hover:bg-gray-100 active:scale-95 cursor-pointer'
                        }`}
                    >
                        Previous
                    </button>

                    <div className="text-sm font-semibold text-gray-700">
                        Page <span className="text-[#3F2A00]">{page}</span> of {totalPages}
                    </div>

                    <button
                        onClick={() => setPage((prev) => (categories.length === pageSize ? prev + 1 : prev))}
                        disabled={categories.length < pageSize}
                        className={`px-5 py-2.5 rounded-xl border border-gray-400 font-medium text-sm transition ${
                            categories.length < pageSize
                                ? 'bg-gray-200 text-gray-400 cursor-not-allowed border-gray-300'
                                : 'bg-white text-gray-800 hover:bg-gray-100 active:scale-95 cursor-pointer'
                        }`}
                    >
                        Next
                    </button>
                </div>

            </div>

            {/* Subcategory Popup / Modal Section */}
            {isPopupOpen && (
                <div className="popup-overlay fixed inset-0 bg-black/50 backdrop-blur-xs flex items-center justify-center z-50 p-4">
                    <div className="popup-content bg-white p-6 rounded-2xl max-w-4xl w-full relative shadow-2xl flex flex-col max-h-[85vh] animate-in fade-in zoom-in-95 duration-200">

                        {/* Modal Header */}
                        <div className="flex justify-between items-center mb-4 pb-3 border-b">
                            <h2 className="text-2xl font-bold text-gray-900">Subcategories</h2>
                            <button
                                onClick={() => setIsPopupOpen(false)}
                                className="text-gray-500 hover:text-gray-800 font-bold p-2 rounded-full hover:bg-gray-100 transition"
                                aria-label="Close"
                            >
                                ✕
                            </button>
                        </div>

                        {/* Modal Content Grid */}
                        <div className="overflow-y-auto overflow-x-hidden pr-1 flex-1 scrollbar-thin">
                            {subLoading ? (
                                <div className="py-16 text-center text-gray-500">Loading subcategories...</div>
                            ) : (
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-2">
                                    {subCategories.map((sub) => (
                                        <div
                                            key={sub.subCategoryId}
                                            onClick={() => navigate(`/product?subCategoryId=${sub.subCategoryId}`)}
                                            className="group bg-white border border-gray-100 hover:border-amber-200 p-4 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 flex items-center gap-4 cursor-pointer"
                                        >
                                            {/* Subcategory Logo */}
                                            <div className="w-16 h-16 shrink-0 overflow-hidden rounded-lg bg-gray-100 shadow-inner">
                                                <img
                                                    src={sub.subCategoryLogo}
                                                    alt={sub.subCategoryName}
                                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                                    loading="lazy"
                                                />
                                            </div>

                                            {/* Subcategory Info */}
                                            <div className="flex flex-col justify-center flex-1 min-w-0">
                                                <h3 className="font-bold text-lg text-gray-900 group-hover:text-amber-900 transition-colors truncate">
                                                    {sub.subCategoryName}
                                                </h3>
                                                <p className="text-gray-500 text-sm mt-0.5">
                                                    {sub.totalItems} {sub.totalItems === 1 ? 'Item' : 'Items'}
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                    </div>
                </div>
            )}
        </div>
    );
};

export default AllCategoriesPage;