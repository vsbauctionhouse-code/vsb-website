import React, { useEffect, useRef, useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-react';
import axiosInstance from '../api/axiosInstance';

const RelatedAuction = ({ auctionId, productId }) => {


  const navigate = useNavigate();
  const scrollRef = useRef(null);

  const [auctions, setAuctions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchLiveAuctions = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await axiosInstance.get(
          `/products-by-auction?_id=${auctionId}`
        );
        const productsList = response?.data?.data?.Products || [];
        setAuctions(productsList);
      } catch (err) {
        setError(err?.response?.data?.message || err.message || 'Failed to fetch items');
      } finally {
        setLoading(false);
      }
    };

    if (auctionId) {
      fetchLiveAuctions();
    } else {
      setLoading(false);
    }
  }, [auctionId]);

  // Filter out the currently viewed product using productId
  const relativeData = auctions.filter((item) => item._id !== productId);

  const products = relativeData.map((prod) => ({
    id: prod._id,
    name: prod.productName || '',
    price: prod.estimatePrice
      ? `Rs ${prod.estimatePrice.toLocaleString('en-IN')}`
      : '',
    img:
      prod.productPhotos && prod.productPhotos.length > 0
        ? prod.productPhotos[0]
        : '',
  }));

  const scroll = (direction) => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollAmount = clientWidth * 0.75;
      scrollRef.current.scrollTo({
        left: direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  // Loading Skeleton State
  if (loading) {
    return (
      <section className="max-w-7xl mx-auto px-6 py-12 bg-white">
        <div className="h-8 w-48 bg-slate-200 rounded animate-pulse mb-8" />
        <div className="flex gap-6 overflow-hidden">
          {[1, 2, 3, 4].map((n) => (
            <div
              key={n}
              className="min-w-[280px] max-w-[280px] border border-slate-100 rounded-2xl p-4 bg-white space-y-4"
            >
              <div className="w-full h-48 bg-slate-100 rounded-xl animate-pulse" />
              <div className="h-4 bg-slate-100 rounded w-3/4 animate-pulse" />
              <div className="h-6 bg-slate-100 rounded w-1/2 animate-pulse" />
              <div className="h-10 bg-slate-100 rounded-xl animate-pulse w-full" />
            </div>
          ))}
        </div>
      </section>
    );
  }

  // Error State
  if (error) {
    return (
      <section className="max-w-7xl mx-auto px-6 py-12 text-center">
        <p className="text-red-500 font-medium text-sm">
          Unable to load related auctions: {error}
        </p>
      </section>
    );
  }

  // Hide component if no related items exist
  if (products.length === 0) return null;

  return (
    <section className="max-w-7xl mx-auto px-6 py-12 bg-white">
      {/* Section Header */}
      <div className="flex justify-between items-end mb-8">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-red-600 block mb-1">
            Discover More
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Related <span className="text-slate-400 font-normal">Auctions</span>
          </h2>
        </div>

        {/* Carousel Controls */}
        <div className="flex gap-2">
          <button
            onClick={() => scroll('left')}
            aria-label="Scroll Left"
            className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-700 hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-all shadow-sm active:scale-95"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={() => scroll('right')}
            aria-label="Scroll Right"
            className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-700 hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-all shadow-sm active:scale-95"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      {/* Cards Slider */}
      <div
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory py-2 px-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {products.map((product) => (
          <div
            key={product.id}
            className="group min-w-[280px] sm:min-w-[310px] max-w-[310px] bg-white border border-slate-100 hover:border-slate-200 rounded-2xl p-4 flex flex-col justify-between transition-all duration-300 hover:shadow-xl hover:-translate-y-1 snap-start"
          >
            <div>
              {/* Product Image */}
              <div className="relative aspect-[4/3] w-full bg-slate-50 rounded-xl overflow-hidden mb-4">
                <img
                  src={product.img}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  loading="lazy"
                />
              </div>

              {/* Title */}
              <h3 className="font-bold text-sm text-slate-800 group-hover:text-red-600 transition-colors line-clamp-2 h-10 mb-3 leading-snug">
                {product.name}
              </h3>
            </div>

            {/* Price & Action Button */}
            <div>
              <div className="border-t border-slate-100 pt-3 mb-4 flex justify-between items-baseline">
                <div>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                    Estimated Value
                  </p>
                  <p className="font-extrabold text-base text-slate-900">
                    {product.price}
                  </p>
                </div>
              </div>

              <button
                onClick={() =>
                  navigate(`/auctiondetail/${product.id}?typeId=${newId}`)
                }
                className="w-full bg-slate-900 text-white text-xs font-black py-3.5 px-4 rounded-xl hover:bg-red-600 transition-all uppercase tracking-widest shadow-md active:scale-95 flex items-center justify-center gap-2 group/btn"
              >
                <span>View Details</span>
                <ArrowUpRight
                  size={14}
                  className="group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform"
                />
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default RelatedAuction;