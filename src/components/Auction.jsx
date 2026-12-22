import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../api/axiosInstance';
import Preloader from '../others/Preloader';

const Auction = ({ type }) => {
    const navigate = useNavigate();
    const [showAll, setShowAll] = useState(false);
    const [activeIndex, setActiveIndex] = useState(0);
    const scrollRef = useRef(null);
    const [auctions, setAuctions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchLiveAuctions = async () => {
            try {
                setLoading(true);
                const response = await axiosInstance.get(`/auction-list?auctionType=${type}`);
                const data = response.data.data;
                setAuctions(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchLiveAuctions();
    }, [type]);



    if (loading) return <Preloader />;
    if (error) return <div>Error: {error}</div>;

    const auctionData = auctions.map((item, index) => {
        const bgColors = ["#FFFFFF", "#FDF8E9", "#F2EEE8", "#FFFFFF"];
        return {
            id: item._id,
            title: item.title,
            bgColor: bgColors[index % bgColors.length],
            imageUrl: item.auctionImage,
            link: `/auction/${item._id}`,
            startDate: item.startDate,
            endDate: item.endDate
        };
    });

    const totalDots =
        auctions.length <= 2
            ? 1
            : auctions.length <= 5
                ? 2
                : 3;

    const handleScroll = () => {
        if (scrollRef.current) {
            const container = scrollRef.current;
            const scrollLeft = container.scrollLeft;
            const firstChild = container.children[0];

            if (firstChild) {
                // Card width + gap-8 (32px)
                const cardWidth = firstChild.offsetWidth + 32;

                // Current card index
                const cardIndex = Math.round(scrollLeft / cardWidth);

                // Every 2 cards = 1 dot
                const dotIndex = Math.floor(cardIndex / 2);

                // Maximum 3 dots
                setActiveIndex(
                    Math.min(dotIndex, totalDots - 1)
                );
            }
        }
    };

    const scrollToPath = (index) => {
        if (scrollRef.current) {
            const container = scrollRef.current;
            const firstChild = container.children[0];

            if (firstChild) {
                // Card width + gap-8 (32px)
                const cardWidth = firstChild.offsetWidth + 32;

                // Each dot moves 2 cards
                const cardIndex = index * 2;

                container.scrollTo({
                    left: cardWidth * cardIndex,
                    behavior: "smooth",
                });
            }
        }
    };

    const displayData = showAll ? auctionData : auctionData.slice(0, 4);
    // console.log("displayData",displayData);

    return (
        (auctions?.length > 0) ?
            <>
                <section className="max-w-7xl mx-auto px-6 py-12 bg-white">
                    <div className="flex flex-col items-center text-center sm:flex-row sm:justify-between sm:text-left">

                        <div className="flex flex-col items-center sm:items-start">

                            <h2 className="text-4xl font-bold mb-4 text-gray-900 capitalize">
                                {type} <span className='text-[#3F2A00]'>Auction</span>
                            </h2>

                            {/* <p className="text-gray-500 mb-4 max-w-lg">
                                Feel free to adapt this based on the specific managed services.
                            </p> */}
                        </div>

                        <p
                            onClick={() => navigate(`/list/${type}`)}
                            className=" hidden sm:block     font-bold cursor-pointer text-[#3F2A00] text-sm hover:opacity-80 transition-opacity"
                        >
                            {showAll ? "Show Slider" : "View All "}
                        </p>
                    </div>

                    <div
                        ref={scrollRef}
                        onScroll={handleScroll}
                        className={`${showAll
                            ? "grid grid-cols-1 lg:grid-cols-2 gap-6"
                            : "flex gap-8 overflow-x-auto scrollbar-hide snap-x snap-mandatory pb-6"
                            }`}
                        style={{
                            scrollbarWidth: 'none',
                            msOverflowStyle: 'none',
                            WebkitOverflowScrolling: 'touch'
                        }}
                    >
                        {displayData.map((item) => (
                            <AuctionCard
                                key={item.id}
                                link={`/auctionlistpage/${type}/${item.id}`}
                                type={type}
                                title={item.title}
                                bgColor={item.bgColor}
                                imageUrl={item.imageUrl}
                                startDate={item.startDate}
                                endDate={item.endDate}
                            />
                        ))}
                    </div>
                    <div className="flex justify-center w-full mt-4 hidden sm:block ">
                        {!showAll && auctionData.length > 1 && (
                            <div className="    flex justify-center items-center gap-3 mt-12">
                                {Array.from({ length: totalDots }).map((_, dotIndex) => (
                                    <button
                                        key={dotIndex}
                                        onClick={() => scrollToPath(dotIndex)}
                                        className={`transition-all duration-300 rounded-full h-3 ${activeIndex === dotIndex
                                            ? "w-8 bg-gray-900"
                                            : "w-3 bg-gray-200 hover:bg-gray-300"
                                            }`}
                                        aria-label={`Go to slide ${dotIndex + 1}`}
                                    />
                                ))}
                            </div>
                        )}
                    </div>
                    <div className="flex justify-center w-full mt-4">
                        <p
                            onClick={() => navigate(`/list/${type}`)}
                            className=" block sm:hidden     font-bold cursor-pointer text-[#3F2A00] text-sm hover:opacity-80 transition-opacity"
                        >
                            {showAll ? "Show Slider" : "View All "}
                        </p>
                    </div>
                </section>
            </>
            : ''

    );
};

const AuctionCard = ({ title, type, bgColor, imageUrl, link, startDate, endDate }) => {
    const navigate = useNavigate();
    const [statusText, setStatusText] = useState('');
    const [timeLeft, setTimeLeft] = useState({ Days: '00', Hours: '00', Minutes: '00', Seconds: '00' });

    useEffect(() => {
        const calculateTime = () => {
            const now = new Date().getTime();
            const start = new Date(startDate).getTime();
            const end = new Date(endDate).getTime();
            let targetTime = null;

            if (now < start) {
                setStatusText('Starts In');
                targetTime = start - now;
            } else if (now >= start && now <= end) {
                setStatusText('Auction Live');
                targetTime = end - now;
            } else {
                setStatusText('Auction Ended');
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

        const hasMoreTime = calculateTime();
        let timer;
        if (hasMoreTime) {
            timer = setInterval(calculateTime, 1000);
        }
        return () => clearInterval(timer);
    }, [startDate, endDate]);

    return (
        <div
            onClick={() => navigate(link)}
            className="relative min-h-[280px] w-full sm:w-[calc(50%-1rem)] flex-shrink-0 overflow-hidden rounded-xl shadow-sm snap-start border border-gray-100 cursor-pointer transition-transform hover:scale-[1.01]"
           
            style={{ backgroundColor: bgColor }}
        >
            {/* Right image - full height, touches top/right/bottom */}
            <div className="absolute inset-y-20  right-4  w-[38%] h-[45%] sm:w-[45%] sm:sm:inset-y-0 sm:h-full sm:right-0">
                <img
                    src={imageUrl}
                    alt="Auction Item"
                    className="h-full w-full object-cover"
                />
                
            </div>

            {/* Left content */}
            <div className="relative z-10 flex flex-col justify-center min-h-[280px] w-[55%] p-6 sm:p-8">
                
                <h3 className="text-xl sm:text-2xl lg:text-3xl font-extrabold leading-tight text-gray-900 mb-4 line-clamp-3">
                    {title}
                </h3>

                {type !== 'past' && (
                    <>
                        <p className="text-sm font-bold underline tracking-tighter mb-6 text-gray-900">
                            {statusText}
                        </p>

                        <div className="flex gap-3 sm:gap-4 flex-wrap">
                            {['Days', 'Hours', 'Minutes', 'Seconds'].map((unit) => (
                                <div key={unit} className="flex flex-col items-start min-w-[40px] sm:min-w-[50px]">
                                    <span className="text-xl sm:text-2xl font-bold tracking-tighter text-gray-900">
                                        {timeLeft[unit]}
                                    </span>
                                    <span className="text-[10px] sm:text-[11px] font-medium text-gray-500 uppercase">
                                        {unit}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default Auction;