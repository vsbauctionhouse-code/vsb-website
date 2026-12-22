import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../../api/axiosInstance';
import { SearchIcon } from 'lucide-react';
import Preloader from '../../others/Preloader';
import MessageCard from '../../components/MessageCard';
import { AuctionSidebar } from '../../components/AuctionSidebar';


const BuyNowListPage = () => {
    const [isFilterOpen, setIsFilterOpen] = useState(false);
    const [activeTab, setActiveTab] = useState('Sku’s');
    const [buyNow, setBuyNow] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);


    const [searchTerm, setSearchTerm] = useState('');
    // Price states for movable min and max
    const [minPrice, setMinPrice] = useState(1560);
    const [maxPrice, setMaxPrice] = useState(25000);
    const [selectedCategoryId, setSelectedCategoryId] = useState('');
    const [sort, setSort] = useState('');

    const handleApplyFilters = async () => {
        const filterData = {
            searchData: searchTerm,
            sort: sort === 'Low to High' ? '1' : sort === 'High to Low' ? '-1' : '',
            minPrice: minPrice,
            maxPrice: maxPrice,
            categoryId: selectedCategoryId
        };

        try {
            setLoading(true);
            // Pass filterData inside the `params` object for GET requests
            const response = await axiosInstance.get('/buy-now', { params: filterData });
            const data = response.data.data.data;
            setBuyNow(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const fetchBuynow = async () => {
            try {
                setLoading(true);
                const response = await axiosInstance.get('/buy-now');
                const data = response.data.data.data;
                setBuyNow(data);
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

    const products = buyNow.map((item, index) => {
        const bgColors = ["#FFFFFF", "#FDF8E9", "#F2EEE8", "#FFFFFF"];
        return {
            id: item._id,
            title: item.productName,
            bgColor: bgColors[index % bgColors.length],
            img: item.productPhotos && item.productPhotos.length > 0
                ? item.productPhotos[0]
                : 'https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?auto=format&fit=crop&q=80&w=400',
            price: item.sellPrice ? `Rs ${item.sellPrice.toLocaleString('en-IN')}` : 'N/A',
            isFavourite: item.isFavourite ?? false
        };
    });

    return (
        <div className="min-h-screen bg-slate-50/50  text-slate-900">
            {/* Header Section */}
            <div className='bg-gradient-to-b from-red-50 to-white border-b border-red-100/50'>
                <header className="py-16 text-center max-w-4xl mx-auto px-6">
                    <h1 className="text-4xl font-extrabold tracking-tight mb-4 bg-clip-text text-black ">
                        Buy Now
                    </h1>
                    <nav className="flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-400">
                        <span className="hover:text-red-500 transition-colors cursor-pointer">Home</span>
                        <span className="text-slate-300">/</span>
                        <span className="text-red-500/80">Buy Now</span>
                    </nav>
                </header>
            </div>

            <div className="max-w-[1440px] mx-auto px-8 py-12">
                <div className="flex flex-col lg:flex-row gap-12">

                    {/* SIDEBAR */}
                    {isFilterOpen && (
                        <AuctionSidebar

                            searchTerm={searchTerm}
                            setSearchTerm={setSearchTerm}
                            minPrice={minPrice}
                            setMinPrice={setMinPrice}
                            maxPrice={maxPrice}
                            setMaxPrice={setMaxPrice}
                            selectedCategoryId={selectedCategoryId}
                            setSelectedCategoryId={setSelectedCategoryId}
                            sort={sort}
                            setSort={setSort}
                            handleApplyFilters={handleApplyFilters}

                            isFilterOpen={isFilterOpen}

                            setIsFilterOpen={setIsFilterOpen}


                        />
                    )}

                    {/* MAIN CONTENT */}
                    <main className="flex-1">
                        {/* Sorting & Active Tab Specific Options */}
                        <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
                            <p className="text-[12px] text-slate-400 font-black tracking-[0.08em]">
                                Showing 1–{buyNow.length} Results
                            </p>
                            <div className="flex gap-4 items-center justify-center">
                                <div className="flex items-center w-full max-w-md bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
                                    <input
                                        type="text"
                                        placeholder="Search your product..."
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        className="w-full px-2 py-1.5 text-sm text-slate-700 bg-transparent focus:outline-none placeholder:text-slate-400 font-normal"
                                    />
                                    <button
                                        type="button"
                                        onClick={handleApplyFilters}
                                        className="bg-[#FFDDD7] hover:bg-gray-900 text-white px-2 py-1.5 flex items-center justify-center transition-colors shrink-0"
                                    >
                                        <SearchIcon />
                                    </button>
                                </div>

                                <p
                                    onClick={() => setIsFilterOpen(!isFilterOpen)}
                                    className="text-[12px] font-black bg-white border border-slate-100 px-3 py-1.5 rounded-xl shadow-sm hover:border-red-200 transition-all active:scale-95 cursor-pointer"
                                >
                                    {isFilterOpen ? "✕" : "☰"}
                                </p>
                            </div>
                        </div>



                        {(buyNow.length > 0) ?
                            <div className={`grid gap-x-8 gap-y-12 transition-all duration-500 ${isFilterOpen ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4'}`}>
                                {products.map((item, index) => (
                                    <AuctionCard
                                        Tab={activeTab}
                                        key={index}
                                        item={item} />
                                ))}
                            </div>
                            : <MessageCard name={`Products are not available`} />
                        }
                        {/* Pagination
                        <div className="flex justify-center items-center gap-3 mt-20">
                            <button className="w-10 h-10 rounded-xl bg-black text-white font-bold text-xs shadow-lg shadow-slate-200 hover:bg-red-600 transition-colors">01</button>
                            <button className="w-10 h-10 rounded-xl bg-white border border-slate-100 text-slate-400 font-bold text-xs hover:border-red-500 hover:text-red-500 transition-all">02</button>
                            <button className="w-10 h-10 rounded-xl bg-white border border-slate-100 text-slate-400 font-bold text-xs hover:border-red-500 hover:text-red-500 transition-all">03</button>
                            <button className="px-4 h-10 rounded-xl bg-white border border-slate-100 text-slate-400 font-bold text-xs hover:border-red-500 hover:text-red-500 transition-all">→</button>
                        </div> */}
                    </main>
                </div>
            </div>
        </div>
    );
};

const SidebarSelect = ({ label, options }) => (
    <div className="space-y-2">
        <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">{label}</label>
        <select className="w-full text-xs font-bold bg-transparent border-b border-slate-100 py-1 outline-none cursor-pointer focus:border-red-500 transition-colors">
            {options.map(opt => <option key={opt}>{opt}</option>)}
        </select>
    </div>
);

const FilterGroup = ({ title, items }) => (
    <div className="space-y-4">
        <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-800 border-l-4 border-red-500 pl-3">{title}</h3>
        <div className="space-y-2.5">
            {items.map(item => (
                <label key={item} className="flex items-center gap-3 text-xs font-bold text-slate-400 cursor-pointer hover:text-slate-900 transition-all group">
                    <input type="checkbox" className="rounded-md border-slate-200 text-red-600 focus:ring-0 w-4 h-4 cursor-pointer" />
                    <span className="group-hover:translate-x-1 transition-transform">{item}</span>
                </label>
            ))}
        </div>
    </div>
);

const AuctionCard = ({ item }) => {
    const navigate = useNavigate();

    return (
        <div
            onClick={() => navigate(`/buynowdetail/${item.id}`)}
            className="bg-white border border-gray-100 rounded-lg shadow-sm hover:shadow-xl hover:shadow-slate-200 transition-all duration-500 p-3 flex flex-col cursor-pointer group"
        >
            {/* Image Container */}
            <div className="aspect-[4/3] w-full bg-gray-400 rounded-md overflow-hidden mb-3">
                <img
                    src={item.img}
                    alt={item.title || "Auction item"}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
            </div>

            {/* Inner Content */}
            <div className="flex-grow flex flex-col justify-between px-1 pb-1">
                <div>
                    <h3 className="font-bold text-xs leading-tight group-hover:text-red-600 transition-colors line-clamp-2 min-h-[32px]">
                        {item.title}
                    </h3>

                    <div className="flex justify-between items-end border-t border-slate-50 pt-2 mt-2">
                        <div>
                            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">Price</p>
                            <p className="font-bold text-sm text-slate-900">{item.price}</p>
                        </div>
                    </div>
                </div>

                {/* Divider */}
                <div className="w-full h-[1px] bg-gray-200 my-3" />

                {/* Action Button */}
                <button
                    type="button"
                    onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/buynowdetail/${item.id}`);
                    }}
                    className="w-full bg-[#f3bbbb] text-center text-gray-900 text-xs font-extrabold py-2.5 rounded-md hover:bg-gray-800 hover:text-white transition-all uppercase tracking-wider shadow-sm active:scale-95"
                >
                    Buy Now
                </button>
            </div>
        </div>
    );
};

const TimeUnit = ({ val, label }) => (
    <div className="text-center text-white">
        <p className="text-xs font-black leading-none">{val}</p>
        <p className="text-[7px] uppercase text-white/40 font-black mt-0.5">{label}</p>
    </div>
);

export default BuyNowListPage;