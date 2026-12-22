import React, { useContext, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axiosInstance from '../api/axiosInstance';
import { SearchIcon, Video } from 'lucide-react';
import Preloader from '../others/Preloader';
import { AuctionSidebar } from './AuctionSidebar';
import { AuthContext } from '../context/AuthContext';
import { MessageToast } from './Messagetoast';

const AuctionListPage = () => {
    const { id, type } = useParams();
    const auth = useContext(AuthContext);
    const user = auth?.user;
    const [isFilterOpen, setIsFilterOpen] = useState(false);
    const [activeTab, setActiveTab] = useState('Sku’s');
    const [selectedSubFilter, setSelectedSubFilter] = useState('All');
    const [auctions, setAuctions] = useState([]);
    const [Stream, setStream] = useState('');
    const [StreamImg, setStreamImg] = useState('');
    const [isPlaying, setIsPlaying] = useState(false);
    const [Response, setResponse] = useState([]);
    // States for loading
    const [loading, setLoading] = useState(true);
    const [tabLoading, setTabLoading] = useState(false);
    const [error, setError] = useState(null);

    // Countdown state for the Live Stream Banner
    const [bannerTimeLeft, setBannerTimeLeft] = useState({
        Days: '00',
        Hours: '00',
        Minutes: '00',
        Seconds: '00',
    });


    //filter //

    const [searchTerm, setSearchTerm] = useState('');
    // Price states for movable min and max
    const [minPrice, setMinPrice] = useState(1560);
    const [maxPrice, setMaxPrice] = useState(25000);
    const [selectedCategoryId, setSelectedCategoryId] = useState('');
    const [sort, setSort] = useState('');

    const handleApplyFilters = () => {
        const filterData = {
            searchData: searchTerm,
            sort: sort === 'Low to High' ? '1' : sort === 'High to Low' ? '-1' : '',
            minPrice: minPrice,
            maxPrice: maxPrice,
            categoryId: selectedCategoryId
        };

        //console.log("filterData ", filterData);

        const fetchLiveAuctionsfilter = async () => {
            try {
                if (auctions.length === 0) {
                    setLoading(true);
                } else {
                    setTabLoading(true);
                }

                // Map endpoints correctly
                const apiEndpoints = {
                    "Skus": { url: `/web-products-by-auction`, params: { _id: id, ...filterData } },
                    "Lots": { url: `/web-lots-by-auction`, params: { _id: id, ...filterData } },
                    "My Bids": { url: `/user-bids-web`, params: { auctionId: id, type: 'ALL', ...filterData } },
                    "Follow": { url: `/follow-list-web`, params: { auctionId: id, type: 'product', ...filterData } }
                };
                const endpointConfig = apiEndpoints[activeTab];
                if (!endpointConfig) return;

                // Pass params to axios.get using the config object
                const response = await axiosInstance.get(endpointConfig.url, {
                    params: endpointConfig.params
                });

                const streamURL = response?.data?.data.global.streamURL;
                const streamImg = response?.data?.data.global.auctionImage;
                setResponse(response?.data?.data.global);
                if (streamURL || streamImg) {
                    setStream(streamURL);
                    setStreamImg(streamImg);
                }

                let tabData = [];
                if (activeTab === "Sku’s") {
                    tabData = response?.data?.data?.products || [];
                } else if (activeTab === "Lots") {
                    tabData = response?.data?.data?.Lots || [];
                } else if (activeTab === "My Bids") {
                    tabData = response?.data?.data?.data || [];
                } else if (activeTab === "Follow") {
                    tabData = response?.data?.data?.Followed || [];
                }

                setAuctions(tabData);

            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
                setTabLoading(false);
            }
        };

        fetchLiveAuctionsfilter();
    };







    // Active Tab change hone par sub-filter reset karein
    useEffect(() => {
        setSelectedSubFilter('All');
    }, [activeTab]);

    useEffect(() => {
        const fetchLiveAuctions = async () => {
            try {
                if (auctions.length === 0) {
                    setLoading(true);
                } else {
                    setTabLoading(true);
                }

                const apiEndpoints = {
                    "Sku’s": `/web-products-by-auction?_id=${id}`,
                    "Lots": `/web-lots-by-auction?_id=${id}`,
                    "My Bids": `/user-bids-web?auctionId=${id}&type=ALL`,
                    "Follow": `/follow-list-web?auctionId=${id}&type=product`
                };

                const url = apiEndpoints[activeTab];
                if (!url) return;

                const response = await axiosInstance.get(url);

                const streamURL = response?.data?.data.global.streamURL;
                const streamImg = response?.data?.data.global.auctionImage;
                setResponse(response?.data?.data.global);
                if (streamURL || streamImg) {
                    setStream(streamURL);
                    setStreamImg(streamImg);
                }
               // console.log("response?.data?.data",response?.data?.data);

                let tabData = [];
                if (activeTab === "Sku’s") {
                    tabData = response?.data?.data?.products || [];
                } else if (activeTab === "Lots") {
                    tabData = response?.data?.data?.Lots || [];
                } else if (activeTab === "My Bids") {
                    tabData = response?.data?.data?.data || [];
                } else if (activeTab === "Follow") {
                    tabData = response?.data?.data?.Followed || [];
                }

                setAuctions(tabData);

            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
                setTabLoading(false);
            }
        };

        fetchLiveAuctions();
    }, [id, activeTab]);
   

    // Live Stream Banner Countdown Timer Logic
    useEffect(() => {
        const startDateStr = Response?.startDate;
        const endDateStr = Response?.endDate;
        if (!startDateStr || !endDateStr) return;

        const calculateBannerTime = () => {
            const now = new Date().getTime();
            const start = new Date(startDateStr).getTime();
            const end = new Date(endDateStr).getTime();
            let targetTime = null;

            if (now < start) {
                targetTime = start - now; // Countdown to start
            } else if (now >= start && now <= end) {
                targetTime = end - now;   // Countdown to end (live)
            } else {
                setBannerTimeLeft({ Days: '00', Hours: '00', Minutes: '00', Seconds: '00' });
                return false;
            }

            const days = Math.floor(targetTime / (1000 * 60 * 60 * 24));
            const hours = Math.floor((targetTime % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((targetTime % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((targetTime % (1000 * 60)) / 1000);

            setBannerTimeLeft({
                Days: String(days).padStart(2, '0'),
                Hours: String(hours).padStart(2, '0'),
                Minutes: String(minutes).padStart(2, '0'),
                Seconds: String(seconds).padStart(2, '0')
            });
            return true;
        };

        calculateBannerTime();
        const interval = setInterval(() => {
            const active = calculateBannerTime();
            if (!active) clearInterval(interval);
        }, 1000);

        return () => clearInterval(interval);
    }, [Response?.startDate, Response?.endDate]);

    // Sirf pehli baar jab poora page load ho raha ho tab Preloader dikhayein
    if (loading) return <Preloader />;
    if (error) return <div className="p-10 text-center text-red-500 font-bold">Error: {error}</div>;

    const auctionItems = auctions?.map((item, index) => {
        const bgColors = ["#FFFFFF", "#FDF8E9", "#F2EEE8", "#FFFFFF"];
        return {
            id: item._id,
            title: item.productName || item.lotName || '',
            bgColor: bgColors[index % bgColors.length],
            image: item.productPhotos || item.lotImage || item.photos,
            price: item.estimatePrice ? `Rs ${item.estimatePrice.toLocaleString('en-IN')}` : item.yourBid,
            isActive: item.isActive,
            isFollow: item.isFollow ?? false,
            estimate: item.estimatePrice ? `Rs ${item.estimatePrice}` : item.yourBid,
            currentBid: item.currentBid ? `Rs ${item.currentBid}` : item.highestBid,
            startDate: item.auctionStartDate || item.startDate,
            endDate: item.auctionEndDate || item.endDate,
            status: item.status
        };
    });

    const getYoutubeVideoId = (Stream) => {
        if (!Stream) return null;
        const regExp = /(?:youtube\.com\/(?:.*v=|v\/|embed\/|shorts\/)|youtu\.be\/)([^&?/]+)/;
        return Stream.match(regExp)?.[1] || null;
    };

    const auction = {
        title: Response?.title,
        startDate: Response?.startDate?.split('T')[0],
        endDate: Response?.endDate?.split('T')[0],

        countdown: [
            { value: bannerTimeLeft.Days, label: "Days" },
            { value: bannerTimeLeft.Hours, label: "Hours" },
            { value: bannerTimeLeft.Minutes, label: "Mint" },
            { value: bannerTimeLeft.Seconds, label: "Sec" },
        ],
    };




    const handleFollow = async () => {
        try {
            const res = await axiosInstance.post('/follow-auction', { auctionId: id });

            console.log('Successfully followed:', res.data);
            MessageToast('success','Successfully followed')
        } catch (error) {

            console.error('Failed to follow auction:', error);
            MessageToast('error','Failed to follow auction')
        }
    };
    return (
        <div className="min-h-screen bg-slate-50/50 text-slate-900">
            {/* Header Section */}
            <div className='bg-gradient-to-b from-red-50 to-white border-b border-red-100/50'>
                <header className="py-16 text-center max-w-4xl mx-auto px-6">
                    <h1 className="text-5xl font-extrabold tracking-tight mb-4 bg-clip-text text-black capitalize">
                        {type} Auctions
                    </h1>
                    <nav className="flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-400">
                        <span className="hover:text-red-500 transition-colors cursor-pointer">Home</span>
                        <span className="text-slate-300">/</span>
                        <span className="text-red-500/80">{type} Auctions</span>
                    </nav>
                </header>
            </div>

            <div className="max-w-[1440px] mx-auto px-8 py-6">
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
                        {/* Live Stream Banner */}
                        <div className="relative hidden sm:block aspect-video md:aspect-[3/1] bg-slate-900 rounded-[2rem] mb-10 overflow-hidden group shadow-2xl shadow-slate-200">
                            {!isPlaying ? (
                                <div className="relative w-full h-full min-h-[520px] overflow-hidden rounded-2xl bg-[#f6f7fb] border border-gray-200 flex items-center">
                                    {/* Right image */}
                                    <img
                                        src={StreamImg}
                                        alt="Live stream"
                                        className="absolute bottom-8 right-0 h-[100%] w-[55%] object-cover object-left-top"
                                    />

                                    {/* Left content container */}
                                    <div className="relative z-10  md:p-10 max-w-xl flex flex-col gap-8 h-full">
                                        <div >
                                            {/* Countdown pill */}
                                            <div className="inline-flex items-center gap-4 bg-white border border-gray-200 rounded-full px-6 py-2 shadow-sm">
                                                {auction.countdown.map((item, i) => (
                                                    <div key={item.label} className="flex items-center gap-4">
                                                        <div className="text-center leading-tight">
                                                            <p className="text-sm font-bold text-gray-900">{item.value}</p>
                                                            <p className="text-[10px] text-gray-500">{item.label}</p>
                                                        </div>
                                                        {i !== auction.countdown.length - 1 && (
                                                            <span className="w-1 h-1 rounded-full bg-gray-300"></span>
                                                        )}
                                                    </div>
                                                ))}
                                            </div>

                                            {/* Title */}
                                            <h2 className="mt-8 text-2xl md:text-3xl font-bold text-gray-900 leading-snug">
                                                {auction.title}
                                            </h2>

                                            {/* Dates */}
                                            <div className="mt-8 flex gap-12">
                                                <div>
                                                    <p className="text-xs text-gray-600 underline font-semibold underline-offset-2">Start Date</p>
                                                    <p className="mt-1 text-sm md:text-lg font-bold text-gray-900">{auction.startDate}</p>
                                                </div>
                                                <div>
                                                    <p className="text-xs text-gray-600 underline font-semibold underline-offset-2">End Date</p>
                                                    <p className="mt-1 text-sm md:text-lg font-bold text-gray-900">{auction.endDate}</p>
                                                </div>
                                            </div>
                                        </div>

                                        {(type !== 'past') ?
                                            <div className="mt-2">
                                                <button
                                                    onClick={() => {
                                                        handleFollow()
                                                    }}
                                                    className="bg-white hover:bg-gray-100 text-black text-xs font-medium px-4 py-2 rounded-xl shadow-sm border border-gray-200 transition-colors"
                                                >
                                                    Follow
                                                </button>
                                            </div>
                                            : ""
                                        }
                                    </div>

                                    {/* Center play / live icon button */}
                                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20">
                                        <button
                                            onClick={() => setIsPlaying(true)}
                                            className="pointer-events-auto w-14 h-14 bg-white rounded-full flex items-center justify-center border border-gray-300 shadow-lg hover:scale-110 transition-transform"
                                        >
                                            <Video size={20} className="text-red-500" />
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <iframe
                                    className="w-full h-full border-none"
                                    src={`https://www.youtube.com/embed/${getYoutubeVideoId(Stream)}`}
                                    title="YouTube video player"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                    allowFullScreen
                                ></iframe>
                            )}
                        </div>


                        <div className="relative block sm:hidden aspect-[12/10] bg-slate-900 rounded-[2rem] mb-10 overflow-hidden group shadow-2xl shadow-slate-200">
                            {!isPlaying ? (
                                <div className="relative w-full h-[420px] overflow-hidden rounded-2xl bg-[#f6f7fb] border border-gray-200">
                                    {/* Full cover background image */}
                                    <img
                                        src={StreamImg}
                                        alt="Live stream"
                                        className="absolute inset-0 w-full h-full object-cover"
                                    />

                                    {/* Container for countdown pill (top-left) & follow button (bottom-left) */}
                                    <div className="absolute inset-0 z-10 p-4 flex flex-col justify-between pointer-events-none">
                                        {/* Top: Countdown pill */}
                                        <div className="self-start pointer-events-auto inline-flex items-center gap-2 bg-white/90 backdrop-blur-sm border border-gray-200 rounded-full px-4 py-2 shadow-sm">
                                            {auction.countdown.map((item, i) => (
                                                <div key={item.label} className="flex items-center gap-1">
                                                    <div className="text-center leading-tight">
                                                        <p className="text-[8px] font-bold text-gray-900">{item.value}</p>
                                                        <p className="text-[8px] text-gray-500">{item.label}</p>
                                                    </div>
                                                    {i !== auction.countdown.length - 1 && (
                                                        <span className="w-1 h-1 rounded-full bg-gray-300"></span>
                                                    )}
                                                </div>
                                            ))}
                                        </div>

                                        {(type !== 'past') ?
                                            <div className="absolute  z-10 p-4 mt-48 flex flex-col justify-start pointer-events-auto">
                                                <button
                                                    onClick={() => {
                                                        handleFollow()
                                                    }}
                                                    className="bg-white text-[12px] text-black px-4 py-1 rounded-xl"
                                                >
                                                    Follow
                                                </button>
                                            </div>
                                            : ""
                                        }
                                    </div>

                                    {/* Top Right: Play / live icon button */}
                                    <div className="absolute top-4 right-4 z-10 pointer-events-auto">
                                        <button
                                            onClick={() => setIsPlaying(true)}
                                            className="pointer-events-auto w-12 h-12 bg-white rounded-full flex items-center justify-center border border-gray-300 shadow-md hover:scale-110 transition-transform"
                                        >
                                            <Video size={18} className="text-red-500" />
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <iframe
                                    className="w-full h-full border-none"
                                    src={`https://www.youtube.com/embed/${getYoutubeVideoId(Stream)}`}
                                    title="YouTube video player"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                    allowFullScreen
                                ></iframe>
                            )}
                        </div>

                        {/* Navigation Toolbar */}
                        <div className="flex justify-between items-center border-b border-slate-100 mb-8">
                            <div className="flex gap-8">
                                {['Sku’s', 'Lots'].map(tab => (
                                    <h2
                                        key={tab}
                                        onClick={() => setActiveTab(tab)}
                                        className={`relative pb-4 text-md font-black tracking-widest transition-all cursor-pointer ${activeTab === tab ? 'text-red-600' : 'text-slate-400 hover:text-slate-600'}`}
                                    >
                                        {tab}
                                        {activeTab === tab && <span className="absolute bottom-0 left-0 w-full h-0.5 bg-red-600 animate-in fade-in zoom-in"></span>}
                                    </h2>
                                ))}

                                {
                                    (user) ?
                                        ['My Bids', 'Follow'].map(tab => (
                                            <h2
                                                key={tab}
                                                onClick={() => setActiveTab(tab)}
                                                className={`relative pb-4 text-md font-black tracking-widest transition-all cursor-pointer ${activeTab === tab ? 'text-red-600' : 'text-slate-400 hover:text-slate-600'}`}
                                            >
                                                {tab}
                                                {activeTab === tab && <span className="absolute bottom-0 left-0 w-full h-0.5 bg-red-600 animate-in fade-in zoom-in"></span>}
                                            </h2>
                                        ))
                                        : ""
                                }

                            </div>
                        </div>

                        {/* Sorting & Active Tab Specific Options */}
                        <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
                            <p className="text-[12px] text-slate-400 font-black tracking-[0.08em]">
                                Showing 1–{auctionItems.length} Results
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

                        {/* DYNAMIC GRID / LOADER FOR CARDS ONLY */}
                        {tabLoading ? (
                            <div className="py-20 flex flex-col justify-center items-center gap-3">
                                <div className="w-8 h-8 border-4 border-red-600 border-t-transparent rounded-full animate-spin"></div>
                                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Loading items...</p>
                            </div>
                        ) : (
                            <div className={`grid gap-x-8 gap-y-12 transition-all duration-500 ${isFilterOpen ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4'}`}>
                                {auctionItems.map((item, index) => (
                                    <AuctionCard
                                        type={type}
                                        Tab={activeTab}
                                        key={item.id || index}
                                        item={item}
                                    />
                                ))}
                            </div>
                        )}
                    </main>
                </div>
            </div>
        </div>
    );
};

const AuctionCard = ({ item, type, Tab }) => {
    const navigate = useNavigate();
    const { id } = useParams();

    const [timeLeft, setTimeLeft] = useState({ Days: '00', Hours: '00', Minutes: '00', Seconds: '00' });
    const [statusText, setStatusText] = useState(type);

    useEffect(() => {
        if (!item.startDate || !item.endDate) return;

        const calculateTime = () => {
            const now = new Date().getTime();
            const start = new Date(item.startDate).getTime();
            const end = new Date(item.endDate).getTime();
            let targetTime = null;

            if (now < start) {
                setStatusText('Upcoming');
                targetTime = start - now;
            } else if (now >= start && now <= end) {
                setStatusText('Live');
                targetTime = end - now;
            } else {
                setStatusText('Past');
                setTimeLeft({ Days: '00', Hours: '00', Minutes: '00', Seconds: '00' });
                return false;
            }

            const days = Math.floor(targetTime / (1000 * 60 * 60 * 24));
            const hours = Math.floor((targetTime % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((targetTime % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((targetTime % (1000 * 60)) / 1000);

            setTimeLeft({
                Days: String(days).padStart(2, '0'),
                Hours: String(hours).padStart(2, '0'),
                Minutes: String(minutes).padStart(2, '0'),
                Seconds: String(seconds).padStart(2, '0')
            });
            return true;
        };

        calculateTime();
        const interval = setInterval(() => {
            const active = calculateTime();
            if (!active) clearInterval(interval);
        }, 1000);

        return () => clearInterval(interval);
    }, [item.startDate, item.endDate]);

    return (
        <div
            onClick={() => {
                if (Tab.toLowerCase() === 'lots') {
                    navigate(`/lotdetailspage/${item.id}?typeId=${id}`);
                } else {
                    navigate(`/auctiondetail/${item.id}?typeId=${id}`);
                }
            }}
            className="group bg-white rounded-md p-2.5 shadow-sm hover:shadow-2xl hover:shadow-slate-200 transition-all duration-500 border border-slate-50 cursor-pointer"
        >
            <div className="relative aspect-[4/3] rounded-md overflow-hidden mb-3">
                <img
                    src={item.image}
                    alt="Auction"
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-md text-red-600 text-[9px] px-2.5 py-0.5 rounded-full font-black uppercase tracking-widest shadow-sm">
                    ● {statusText}
                </div>
                {type !== 'past' && (
                    <div className="absolute bottom-2 inset-x-2 bg-black/80 backdrop-blur-md p-2 flex justify-between items-center rounded-xl border border-white/10 shadow-lg translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                        <TimeUnit val={timeLeft.Days} label="Days" />
                        <div className="w-px h-4 bg-red-600"></div>
                        <TimeUnit val={timeLeft.Hours} label="Hours" />
                        <div className="w-px h-4 bg-red-600"></div>
                        <TimeUnit val={timeLeft.Minutes} label="Mins" />
                        <div className="w-px h-4 bg-red-600"></div>
                        <TimeUnit val={timeLeft.Seconds} label="Sec" />
                    </div>
                )}
            </div>

            <div className="px-2 pb-2 space-y-2.5">
                <h3 className="font-bold text-xs sm:text-sm leading-snug group-hover:text-red-600 transition-colors line-clamp-2">
                    {item.title}
                </h3>

                {type === "upcoming" ? (
                    <div>
                        <div className="flex justify-between items-end border-t border-slate-100 pt-2 mb-2">
                            <div>
                                <p className="text-[9px] text-slate-400 font-black uppercase tracking-tighter mb-0.5">
                                    Price at
                                </p>
                                <p className="font-bold text-xs text-slate-600">{item.estimate}</p>
                            </div>
                        </div>
                        <p className="w-full text-center bg-black text-white text-[10px] font-black py-2 rounded-xl hover:bg-red-600 transition-all uppercase tracking-[0.2em] shadow-md active:scale-95">
                            Follow
                        </p>
                    </div>
                ) : type === "live" ? (
                    <div>
                        <div className="flex justify-between items-end border-t border-slate-100 pt-2 mb-2">
                            <div>
                                <p className="text-[9px] text-slate-400 font-black uppercase tracking-tighter mb-0.5">
                                    Est. Bid
                                </p>
                                <p className="font-bold text-xs text-slate-600">{item.estimate}</p>
                            </div>
                            <div className="text-right">
                                <p className="text-[9px] text-red-500/80 font-black uppercase tracking-tighter mb-0.5">
                                    Current Bid
                                </p>
                                <p className="font-extrabold text-xs sm:text-sm text-slate-900">
                                    {item.currentBid}
                                </p>
                            </div>
                        </div>
                        <p className="w-full text-center bg-black text-white text-[10px] font-black py-2 rounded-xl hover:bg-red-600 transition-all uppercase tracking-[0.2em] shadow-md active:scale-95">
                            Place Bid Now
                        </p>
                    </div>
                ) : (
                    <div>
                        <div className="flex justify-between items-end border-t border-slate-100 pt-2">
                            <div>
                                <p className="text-[9px] text-slate-400 font-black uppercase tracking-tighter mb-0.5">
                                    Sold for
                                </p>
                                <p className="font-bold text-xs text-slate-600">{item.estimate}</p>
                            </div>
                            <div className="text-right">
                                <p className="text-[9px] text-red-500/80 font-black uppercase tracking-tighter mb-0.5">
                                    Sold
                                </p>
                            </div>
                        </div>
                    </div>
                )}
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

export default AuctionListPage;