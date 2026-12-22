import React, { useEffect, useState } from 'react';
import axiosInstance from '../api/axiosInstance';

export const AuctionSidebar = ({
    searchTerm,
    setSearchTerm,
    minPrice,
    setMinPrice,
    maxPrice,
    setMaxPrice,
    selectedCategoryId,
    setSelectedCategoryId,
    sort,
    setSort,
    isFilterOpen,
    setIsFilterOpen,
    handleApplyFilters

}) => {
    const [categories, setCategories] = useState([]);
    // const [searchTerm, setSearchTerm] = useState('');
    // // Price states for movable min and max
    // const [minPrice, setMinPrice] = useState(1560);
    // const [maxPrice, setMaxPrice] = useState(25000);
    // const [selectedCategoryId, setSelectedCategoryId] = useState('');
    // const [sort, setSort] = useState('');

    const absoluteMin = 1560;
    const absoluteMax = 25000;

    useEffect(() => {
        const fetchDetails = async () => {
            try {
                const response = await axiosInstance.get(`/master-category`);
                const fetchedData = response?.data?.data?.data || response?.data?.data || [];
                setCategories(Array.isArray(fetchedData) ? fetchedData : []);
            } catch (err) {
                console.log(err.message || 'Failed to fetch details');
            }
        };

        fetchDetails();
    }, []);

    const handleSelectCategory = (id) => {
        setSelectedCategoryId(prevId => (prevId === id ? '' : id));
    };

    const handleClearAll = () => {
        setSearchTerm('');
        setMinPrice(absoluteMin);
        setMaxPrice(absoluteMax);
        setSelectedCategoryId('');
        setSort('');
        if (onClear) onClear();
    };



    // Calculate dynamic width percentages for the active track
    const minPercent = ((minPrice - absoluteMin) / (absoluteMax - absoluteMin)) * 100;
    const maxPercent = ((maxPrice - absoluteMin) / (absoluteMax - absoluteMin)) * 100;

    return (
        <aside className="w-full lg:w-[280px] shrink-0 space-y-8 animate-in fade-in slide-in-from-left duration-500 p-5 bg-slate-50/50 rounded-2xl border border-slate-100 shadow-sm">


            <div className='right flex justify-end items-center'>
                <p
                    onClick={() => setIsFilterOpen(!isFilterOpen)}
                    className="text-[12px] font-black  px-3 py-1.5  bg-[#FFDDD7] rounded-xl   cursor-pointer"
                >
                    {isFilterOpen ? "✕" : "☰"}
                </p>
            </div>

            {/* Search Input Field */}
            <div className="space-y-2">
                <label className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-800 border-l-4 border-red-500 pl-3 block">
                    Search Auctions
                </label>
                <div className="relative">
                    <input
                        type="text"
                        placeholder="Search by keyword..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-700 placeholder-slate-400 focus:outline-none focus:border-red-500 transition-all shadow-sm"
                    />
                </div>
            </div>

            {/* Categories Filter List */}
            <div className="space-y-3">
                <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-800 border-l-4 border-red-500 pl-3">
                    Categories
                </h3>
                <div className="space-y-2 pl-3 max-h-68 overflow-y-auto pr-1 custom-scrollbar">
                    {categories && categories.length > 0 ? (
                        categories.map((cat) => {
                            const isSelected = selectedCategoryId === cat.categoryId;
                            return (
                                <label
                                    key={cat.categoryId}
                                    className="flex items-center space-x-2 text-xs text-slate-600 hover:text-slate-900 cursor-pointer select-none group"
                                >
                                    <input
                                        type="radio"
                                        name="categorySelection"
                                        checked={isSelected}
                                        onChange={() => handleSelectCategory(cat.categoryId)}
                                        className="w-4 h-4 text-red-600 focus:ring-red-500 cursor-pointer accent-red-600"
                                    />
                                    <span className="group-hover:translate-x-0.5 transition-transform">
                                        {cat.categoryName}
                                    </span>
                                </label>
                            );
                        })
                    ) : (
                        <p className="text-xs text-slate-400 pl-1">Loading categories...</p>
                    )}
                </div>
            </div>

            {/* Dual Price Sliders */}
            <div className="space-y-4">
                <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-800 border-l-4 border-red-500 pl-3">
                    Price Range
                </h3>
                <div className="px-1 space-y-3">
                    <div className="relative flex items-center h-6">
                        {/* Background Gray Track */}
                        <div className="absolute w-full h-1.5 bg-slate-200 rounded-lg"></div>

                        {/* Highlighted Red Active Range */}
                        <div
                            className="absolute h-1.5 bg-red-500 rounded-lg pointer-events-none"
                            style={{ left: `${minPercent}%`, right: `${100 - maxPercent}%` }}
                        ></div>

                        {/* Minimum Price Slider Thumb */}
                        <input
                            type="range"
                            min={absoluteMin}
                            max={absoluteMax}
                            step="100"
                            value={minPrice}
                            onChange={(e) => {
                                const value = Number(e.target.value);
                                if (value <= maxPrice - 100) {
                                    setMinPrice(value);
                                }
                            }}
                            className={`absolute w-full h-1.5 bg-transparent appearance-none cursor-pointer pointer-events-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-red-600 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:shadow-md ${minPercent > 50 ? 'z-30' : 'z-20'
                                }`}
                        />

                        {/* Maximum Price Slider Thumb */}
                        <input
                            type="range"
                            min={absoluteMin}
                            max={absoluteMax}
                            step="100"
                            value={maxPrice}
                            onChange={(e) => {
                                const value = Number(e.target.value);
                                if (value >= minPrice + 100) {
                                    setMaxPrice(value);
                                }
                            }}
                            className="absolute w-full h-1.5 bg-transparent appearance-none cursor-pointer pointer-events-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-red-600 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:shadow-md z-25"
                        />
                    </div>

                    <div className="flex justify-between text-[10px] text-slate-500 font-bold">
                        <span className="bg-white px-2 py-1 rounded shadow-sm border border-slate-100 text-slate-600">
                            Rs. {minPrice.toLocaleString()}
                        </span>
                        <span className="bg-white px-2 py-1 rounded shadow-sm border border-slate-100 text-slate-600">
                            Rs. {maxPrice.toLocaleString()}
                        </span>
                    </div>
                </div>
            </div>

            {/* Action Buttons: Clear All & Apply */}
            <div className="flex items-center gap-3 pt-4 border-t border-slate-200/60">
                <button
                    type="button"
                    onClick={handleClearAll}
                    className="flex-1 py-2.5 px-3 rounded-xl border border-slate-200/80 bg-white text-xs font-bold text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-all shadow-sm"
                >
                    Clear All
                </button>
                <button
                    type="button"
                    onClick={handleApplyFilters}
                    className="flex-1 py-2.5 px-3 rounded-xl bg-[#FFDDD7] text-xs font-bold text-slate-600 hover:bg-[#FFCCD4] transition-all shadow-sm shadow-red-600/20"
                >
                    Apply
                </button>
            </div>

        </aside>
    );
};