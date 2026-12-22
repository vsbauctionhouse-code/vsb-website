import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axiosInstance from '../api/axiosInstance';
import Preloader from '../others/Preloader';
import MessageCard from '../components/MessageCard';

const BG_COLORS = ['#FFFFFF', '#FDF8E9', '#F2EEE8', '#FFFFFF'];
const ZERO_TIME = { Days: '00', Hours: '00', Minutes: '00', Seconds: '00' };

const ListPage = () => {
  const navigate = useNavigate();
  const { type } = useParams();
  const [auctions, setAuctions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    const fetchAuctions = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await axiosInstance.get('/auction-list', {
          params: { auctionType: type },
        });
        if (!cancelled) setAuctions(response.data?.data || []);
      } catch (err) {
        if (!cancelled) {
          setAuctions([]);
          setError(err.response?.data?.message || err.message);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchAuctions();
    return () => {
      cancelled = true;
    };
  }, [type]);

  const auctionItems = useMemo(
    () =>
      auctions.map((item, index) => ({
        id: item._id,
        title: item.title,
        bgColor: BG_COLORS[index % BG_COLORS.length],
        img: item.auctionImage,
        startDate: item.startDate,
        endDate: item.endDate,
      })),
    [auctions]
  );

  if (loading) return <Preloader />;
  if (error)
    return <div className="p-10 text-center text-red-500 font-bold">Error: {error}</div>;

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="pt-20 pb-16 text-center bg-gradient-to-b from-[#FFF1F1] to-white">
        <h1 className="text-4xl font-bold text-[#1A1A1A] mb-2 capitalize">{type} Auctions</h1>
        <div className="flex justify-center items-center gap-2 text-[13px] font-medium">
          <span className="text-[#E54848] cursor-pointer" onClick={() => navigate('/')}>
            Home
          </span>
          <span className="text-gray-400">→</span>
          <span className="text-gray-400 capitalize">{type} Auctions</span>
        </div>
      </header>

      {auctionItems.length > 0 ? (
        <main className="max-w-[1200px] mx-auto px-6 py-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {auctionItems.map((item) => (
              <AuctionGridCard key={item.id} item={item} type={type} navigate={navigate} />
            ))}
          </div>
        </main>
      ) : (
        <MessageCard name={`${type} Auctions not found`} />
      )}
    </div>
  );
};

// Isolated card so each card manages its own countdown interval
const AuctionGridCard = ({ item, type, navigate }) => {
  const isPast = type === 'past';
  const [statusText, setStatusText] = useState('');
  const [timeLeft, setTimeLeft] = useState(ZERO_TIME);

  useEffect(() => {
    if (isPast) return;

    const start = new Date(item.startDate).getTime();
    const end = new Date(item.endDate).getTime();
    let timer;

    const tick = () => {
      const now = Date.now();
      let remaining;

      if (now < start) {
        setStatusText('Starts In');
        remaining = start - now;
      } else if (now <= end) {
        setStatusText('Auction Live');
        remaining = end - now;
      } else {
        setStatusText('Auction Ended');
        setTimeLeft(ZERO_TIME);
        clearInterval(timer);
        return;
      }

      const days = Math.floor(remaining / 86400000);
      const hours = Math.floor((remaining % 86400000) / 3600000);
      const minutes = Math.floor((remaining % 3600000) / 60000);
      const seconds = Math.floor((remaining % 60000) / 1000);

      setTimeLeft({
        Days: String(days).padStart(2, '0'),
        Hours: String(hours).padStart(2, '0'),
        Minutes: String(minutes).padStart(2, '0'),
        Seconds: String(seconds).padStart(2, '0'),
      });
    };

    tick();
    timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, [item.startDate, item.endDate, isPast]);

  return (
    <div
      onClick={() => navigate(`/auctionlistpage/${type}/${item.id}`)}
      className="relative min-h-[280px] w-full overflow-hidden rounded-xl shadow-sm border border-gray-100 cursor-pointer transition-transform hover:scale-[1.01]"
      style={{ backgroundColor: item.bgColor }}
    >
      {/* Left: content */}
      <div className="relative z-10 flex flex-col justify-center min-h-[280px] w-[55%] p-6 sm:p-8">
        <h3 className="text-lg sm:text-[20px] font-bold leading-[1.3] text-[#1A1A1A] mb-3 line-clamp-2">
          {item.title}
        </h3>

        {!isPast && (
          <>
            <p className="text-[12px] font-bold underline decoration-1 underline-offset-4 mb-5 uppercase tracking-tight text-[#1A1A1A]">
              {statusText}
            </p>
            <div className="flex gap-4 sm:gap-5 flex-wrap">
              {['Days', 'Hours', 'Minutes', 'Seconds'].map((unit) => (
                <TimerBlock key={unit} val={timeLeft[unit]} label={unit} />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Right: image */}
      <div className="absolute inset-y-20  right-4  w-[38%] h-[45%] sm:w-[45%] sm:sm:inset-y-0 sm:h-full sm:right-0">
        <img
          src={item.img}
          alt={item.title || 'Auction Item'}
          className="h-full w-full object-cover"
          loading="lazy"
        />
      </div>
    </div>
  );
};

const TimerBlock = ({ val, label }) => (
  <div className="text-center min-w-[38px]">
    <div className="text-[15px] sm:text-[17px] font-bold text-[#1A1A1A] leading-none mb-1 border-b border-gray-300 inline-block px-0.5">
      {val}
    </div>
    <div className="text-[9px] text-gray-400 uppercase font-bold tracking-tight">{label}</div>
  </div>
);

export default ListPage;