
import React, { useEffect, useState } from 'react';
import axiosInstance from '../api/axiosInstance';
import { useNavigate } from 'react-router-dom';

const CategorySection = () => {
  const navigate = useNavigate();

  const [categories, setCategories] = useState([]);
  const [subCategories, setSubCategories] = useState([]);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [subLoading, setSubLoading] = useState(false);
  const [error, setError] = useState(null);

  // Pagination
  const [page, setPage] = useState(1);
  const [hasNextPage, setHasNextPage] = useState(false);

  const pageSize = 5;

  // Fetch categories
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await axiosInstance.get(
          `/master-category?page=${page}&pageSize=${pageSize}`
        );

        const categoryData = response?.data?.data?.data || [];

        const formattedCategories = categoryData.map((item) => ({
          id: item.categoryId,
          name: item.categoryName,
          img: item.categoryLogo,
          count: `${item.totalItems ?? 0} ${item.totalItems === 1 ? 'Item' : 'Items'
            }`,
        }));

        setCategories(formattedCategories);
        setHasNextPage(categoryData.length === pageSize);
      } catch (err) {
        console.error('Failed to fetch categories:', err);
        setError('Failed to load categories. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, [page]);

  const handlePrevPage = () => {
    if (page > 1 && !loading) {
      setPage((prev) => prev - 1);
    }
  };

  const handleNextPage = () => {
    if (hasNextPage && !loading) {
      setPage((prev) => prev + 1);
    }
  };

  // View all categories
  const handleViewAll = () => {
    navigate('/categories');
  };

  // Fetch subcategories
  const handleSubCategory = async (id) => {
    try {
      setSubLoading(true);
      setSubCategories([]);
      setIsPopupOpen(true);

      const response = await axiosInstance.get(
        `/master-subCategory?categoryId=${id}`
      );

      const data = response?.data?.data;

      if (!Array.isArray(data) || data.length === 0) {
        setIsPopupOpen(false);
        navigate(`/product?categoryId=${id}`);
        return;
      }

      setSubCategories(data);
    } catch (err) {
      console.error('Error fetching subcategories:', err);
      setSubCategories([]);
    } finally {
      setSubLoading(false);
    }
  };

  if (error) {
    return (
      <div className="p-6 text-center text-red-500 font-medium">
        {error}
      </div>
    );
  }

  return (
    <section
      id="cat"
      className="relative bg-[#FEDDD6]/50 px-4 py-6 md:px-8 md:py-16"
    >
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-5 flex flex-col items-center justify-center gap-3">
          <div className="min-w-0">
            <h2 className="text-4xl font-bold text-gray-900  ">
              Our <span className="text-[#3F2A00]">Category</span>
            </h2>

            {/* <p className="mt-2 hidden text-gray-500 md:block">
              Feel free to adapt this based on the specific managed services, features.
            </p> */}
          </div>

          {/* Mobile View All
          <button
            type="button"
            onClick={handleViewAll}
            className=" hidden sm:block    shrink-0 pt-2 text-sm font-semibold text-[#3F2A00] transition hover:underline md:hidden"
          >
            View All
          </button> */}

          {/* Desktop Pagination
          <div className="hidden items-center gap-2 md:flex">
            <button
              type="button"
              onClick={handlePrevPage}
              disabled={page === 1 || loading}
              className="rounded-full border border-gray-400 p-2 transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-40"
              aria-label="Previous page"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>

            <button
              type="button"
              onClick={handleNextPage}
              disabled={!hasNextPage || loading}
              className="rounded-full border border-gray-400 p-2 transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-40"
              aria-label="Next page"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </div> */}
        </div>

        {/* Categories: 2x2 on mobile, five columns on desktop */}
        {loading ? (
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 lg:grid-cols-5">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="animate-pulse rounded-xl bg-white p-4 shadow-sm"
              >
                <div className="mb-3 h-20 rounded-lg bg-gray-200 md:h-24" />
                <div className="mx-auto mb-2 h-3 w-3/4 rounded bg-gray-200" />
                <div className="mx-auto h-3 w-1/2 rounded bg-gray-100" />
              </div>
            ))}
          </div>
        ) : categories.length === 0 ? (
          <p className="py-8 text-center text-gray-500">
            No categories found.
          </p>
        ) : (
          <>
            <div className="grid grid-cols-2 gap-4">
              {categories
                .slice(0, 4)
                .map((item) => (
                  <button
                    type="button"
                    key={item.id}
                    onClick={() => handleSubCategory(item.id)}
                    className="min-w-0 cursor-pointer rounded-xl py-2 text-center transition-transform hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-[#0b7887]"
                  >
                    <div className="flex h-full flex-col items-center rounded-xl bg-white px-3 py-4 shadow-sm transition-shadow hover:shadow-md md:mt-8 md:px-4 md:pb-8 md:pt-0">
                      <div className="mb-3 h-24 w-full max-w-28 overflow-hidden rounded-xl  ">
                        <img
                          src={item.img}
                          alt={item.name}
                          className="h-full w-full object-cover transition-transform duration-300 hover:scale-110"
                          loading="lazy"
                        />
                      </div>

                      <h3 className="w-full truncate text-sm font-bold leading-tight text-gray-900 md:text-xl">
                        {item.name}
                      </h3>

                      {/* <p className="mt-1 text-xs text-gray-500 md:text-sm">
                        {item.count}
                      </p> */}
                    </div>
                  </button>
                ))}
            </div>
            <div className="flex justify-center w-full mt-4">
              <button
                type="button"
                onClick={handleViewAll}
                className="shrink-0 pt-2 text-sm font-semibold text-[#3F2A00] underline transition hover:underline"
              >
                View All
              </button>
            </div>
          </>
        )}
      </div>

      {/* Subcategories Popup */}
      {isPopupOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 mt-18 sm:mt-0"
          onClick={() => !subLoading && setIsPopupOpen(false)}
        >
          <div
            className="flex max-h-[85vh] w-full max-w-4xl flex-col rounded-2xl bg-white p-4 shadow-xl md:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Popup Header */}
            <div className="mb-4 flex items-center justify-between border-b pb-3">
              <h2 className="text-xl font-bold text-gray-900 md:text-2xl">
                Subcategories
              </h2>

              <button
                type="button"
                onClick={() => setIsPopupOpen(false)}
                className="rounded-full p-2 text-gray-500 transition hover:bg-gray-100 hover:text-gray-900"
                aria-label="Close popup"
              >
                ✕
              </button>
            </div>

            {/* Popup Content */}
            <div className="flex-1 overflow-y-auto">
              {subLoading ? (
                <p className="py-12 text-center text-gray-500">
                  Loading subcategories...
                </p>
              ) : subCategories.length === 0 ? (
                <p className="py-8 text-center text-gray-500">
                  No subcategories found.
                </p>
              ) : (
                <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 md:gap-4">
                  {subCategories.map((sub) => (
                    <button
                      type="button"
                      key={sub.subCategoryId}
                      onClick={() => {
                        setIsPopupOpen(false);
                        navigate(
                          `/product?subCategoryId=${sub.subCategoryId}`
                        );
                      }}
                      className="group flex min-w-0 cursor-pointer items-center gap-4 rounded-xl border border-gray-100 bg-white p-3 text-left shadow-sm transition hover:border-orange-200 hover:shadow-md md:p-4"
                    >
                      <div className="h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-gray-100 md:h-16 md:w-16">
                        <img
                          src={sub.subCategoryLogo}
                          alt={sub.subCategoryName}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                          loading="lazy"
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <h3 className="truncate text-base font-bold text-gray-900 transition-colors group-hover:text-amber-900 md:text-lg">
                          {sub.subCategoryName}
                        </h3>

                        <p className="mt-1 text-sm text-gray-500">
                          {sub.totalItems ?? 0}{' '}
                          {(sub.totalItems ?? 0) === 1 ? 'Item' : 'Items'}
                        </p>
                      </div>
                    </button>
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

export default CategorySection;
