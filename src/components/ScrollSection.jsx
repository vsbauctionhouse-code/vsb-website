import React, { useEffect, useRef, useState } from 'react';
import axiosInstance from '../api/axiosInstance';
import Preloader from '../others/Preloader';
import { useNavigate } from 'react-router-dom';

const ScrollSection = () => {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [subCategories, setSubCategories] = useState([]);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [subLoading, setSubLoading] = useState(false);
  const [error, setError] = useState(null);
  
  // Pagination States
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1); 
  const pageSize = 5;

  const scrollRef = useRef(null);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoading(true);
        const response = await axiosInstance.get(`/master-category?page=${page}&pageSize=${pageSize}`);
        
        // Assuming response structure contains pagination metadata or data arrays
        const Categorydata = response.data.data.data;
        
        // If your API returns total count or total pages, update it here:
        // e.g., setTotalPages(response.data.data.totalPages || 1);
        // For now, if the returned array length is less than pageSize, we know it's the last page.
        if (Categorydata.length < pageSize && page > 1) {
          // Optional safety check
        }

        const formattedCategories = Categorydata.map((item) => ({
          id: item.categoryId,
          name: item.categoryName,
          img: item.categoryLogo,
          count: `${item.totalItems} Item`
        }));

        setCategories(formattedCategories);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, [page]); // Re-fetch whenever `page` changes

  const handlePrevPage = () => {
    if (page > 1) {
      setPage((prev) => prev - 1);
    }
  };

  const handleNextPage = () => {
    // If categories length is less than pageSize, we've likely hit the end
    if (categories.length === pageSize) {
      setPage((prev) => prev + 1);
    }
  };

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

  // if (loading) return <Preloader />;
  if (error) return <div className="p-10 text-center text-red-500 font-bold">Error: {error}</div>;
  if (categories.length === 0 && page === 1) return <div className="p-10 text-center text-gray-500">No categories found.</div>;

  return (
    <section id='cat' className="bg-[#FEDDD6]/50 py-16 px-8 relative">
      <div className="max-w-7xl mx-auto">

        {/* Header Section */}
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-4xl font-bold text-gray-900">
              Our <span className='text-[#3F2A00]'>Category</span>
            </h2>
            {/* <p className="text-gray-500 mt-2">
              Feel free to adapt this based on the specific managed services, features.
            </p> */}
          </div>

          {/* Pagination Navigation Buttons */}
          <div className="flex items-center gap-4">
            {/* <span className="text-sm font-semibold text-gray-700">Page {page}</span> */}
            <div className="flex gap-2">
              <button
                onClick={handlePrevPage}
                disabled={page === 1 || loading}
                className={`border border-gray-400 rounded-full p-2 bg-transparent transition active:scale-95 ${
                  page === 1 ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer hover:bg-white'
                }`}
                aria-label="Previous Page"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                onClick={handleNextPage}
                disabled={categories.length < pageSize || loading}
                className={`border border-gray-400 rounded-full p-2 bg-transparent transition active:scale-95 ${
                  categories.length < pageSize ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer hover:bg-white'
                }`}
                aria-label="Next Page"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Container */}
        <div
          ref={scrollRef}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5 pb-4"
        >
          {categories.map((item) => (
            <div
              key={item.id}
              onClick={() => handleSubCategory(item.id)}
              className="min-w-[200px] md:min-w-[0px] pt-10 pb-5 cursor-pointer"
            >
              <div className="bg-white rounded-xl px-4 pb-8 pt-0 shadow-sm flex flex-col items-center text-center relative mt-8">
                <div className="w-32 h-24 -mt-10 mb-4 overflow-hidden rounded-2xl shadow-md bg-gray-100">
                  <img
                    src={item.img}
                    alt={item.name}
                    className="w-full object-cover hover:scale-110 transition-transform duration-300"
                    loading="lazy"
                  />
                </div>
                <h3 className="font-bold text-xl text-gray-900 leading-tight line-clamp-1">
                  {item.name}
                </h3>
                <p className="text-gray-500 text-sm mt-1">
                  {item.count}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Popup / Modal Section */}
      {isPopupOpen && (
        <div className="popup-overlay fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 mt-16">
          <div className="popup-content bg-white p-6 rounded-2xl max-w-4xl w-full relative shadow-xl flex flex-col max-h-[85vh]">
            <div className="flex justify-between items-center mb-4 pb-2 border-b">
              <h2 className="text-2xl font-bold text-gray-900">Subcategories</h2>
              <button
                onClick={() => setIsPopupOpen(false)}
                className="text-gray-500 hover:text-gray-800 font-bold p-2 rounded-full hover:bg-gray-100 transition"
                aria-label="Close"
              >
                ✕
              </button>
            </div>
            <div className="overflow-y-auto overflow-x-hidden pr-1 flex-1 scrollbar-thin">
              {subLoading ? (
                <p className="py-12 text-center text-gray-500">Loading subcategories...</p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-2">
                  {subCategories.map((sub) => (
                    <div
                      key={sub.subCategoryId}
                      onClick={() => navigate(`/product?subCategoryId=${sub.subCategoryId}`)}
                      className="group bg-white border border-gray-100 hover:border-orange-200 p-4 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 flex items-center gap-4 cursor-pointer"
                    >
                      <div className="w-16 h-16 shrink-0 overflow-hidden rounded-lg bg-gray-100 shadow-inner">
                        <img
                          src={sub.subCategoryLogo}
                          alt={sub.subCategoryName}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          loading="lazy"
                        />
                      </div>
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
    </section>
  );
};

export default ScrollSection;