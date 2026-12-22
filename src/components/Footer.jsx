import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import axiosInstance from "../api/axiosInstance";

const Footer = () => {
  const navigate = useNavigate();

  const [categories, setCategories] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState(null);


  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoading(true);
        const response = await axiosInstance.get(`/master-category`);
        const Categorydata = response.data.data.data;

        const formattedCategories = Categorydata.slice(0, 6).map((item) => ({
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
  }, []);







  return (
    <>
      <section className="bg-[#EDE8DD] px-4 py-4 w-full ">
        <div className="max-w-8xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* 1. How to Bid Card */}
          <Link
            to={`list/${"live"}`}
            className="group relative flex items-end justify-between min-h-[100px] p-8 overflow-hidden rounded shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
          >
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage:
                  "url('/1.jpg')",
              }}
            />
            <div className="absolute inset-0 bg-black/75 transition-colors duration-300 group-hover:bg-black/65" />

            <div className="relative z-10 text-white">
              <span className="block text-sm text-gray-300 font-normal mb-1">
                How to use
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white leading-tight">
                How to bid your item
              </h2>
            </div>

            <div className="relative z-10 w-16 h-16 shrink-0  transition-all duration-300  group-hover:translate-x-1 group-hover:-translate-y-1">
              <img src="/Link.png" alt="group arrow" className=" text-white opacity-100" />
            </div>
          </Link>

          {/* 2. How to Sell Card */}
          <Link
            to="/sellingpage"
            className="group relative flex items-end justify-between min-h-[100px] p-8 overflow-hidden rounded shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
          >
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage:
                  "url('/3.jpg')",
              }}
            />
            <div className="absolute inset-0 bg-black/75 transition-colors duration-300 group-hover:bg-black/65" />

            <div className="relative z-10 text-white">
              <span className="block text-sm text-gray-300 font-normal mb-1">
                How to use
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white leading-tight">
                How to sell your item
              </h2>
            </div>

            <div className="relative z-10 w-16 h-16 shrink-0  transition-all duration-300  group-hover:translate-x-1 group-hover:-translate-y-1">
              <img src="/Link.png" alt="group arrow" />
            </div>
          </Link>
        </div>
      </section>

      <footer className="bg-[#f3f3f3] pt-16 pb-8 px-4 md:px-8">
        <div className="max-w-8xl mx-auto">
          {/* Main Footer Content */}
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-8 mb-0">
            <div className="grid grid-cols-2 justify-center md:grid-cols-2 lg:grid-cols-2 gap-8 mb-4">
              {/* Category */}
              <div className="text-left">
                <h4 className="text-xl font-bold text-gray-900 mb-6 border-b-2 border-black inline-block">
                  Category
                </h4>

                {/* Moved <ul> outside and changed space-y-12 to space-y-3 to match Company */}
                <ul className="space-y-3 text-gray-500 font-bold text-[15px]">
                  {categories.map((item, index) => (
                    <li key={index}>
                      <Link to="#cat" className="hover:text-black">{item.name}</Link>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => navigate('/categories')}
                  className="text-black cursor-pointer underline mt-4"
                >
                  See More
                </button>
              </div>

              {/* Company */}
              <div className="text-left">
                <h4 className="text-xl font-bold text-gray-900 mb-6 border-b-2 border-black inline-block">
                  Company
                </h4>
                <ul className="space-y-3 text-gray-500 font-bold text-[15px]">
                  <li><Link to="#bidId" className="hover:text-black">How to bid with us</Link></li>
                  <li><Link to="/sellingpage" className="hover:text-black">How to sell with us</Link></li>
                  <li><Link to="/terms" className="hover:text-black">Terms & Conditions</Link></li>
                  <li><Link to="/policy" className="hover:text-black">Privacy Policy</Link></li>
                  <li><Link to="/aboutus" className="hover:text-black">About us</Link></li>
                  <li><Link to="/acknowledgement" className="hover:text-black   ">Acknowledgement</Link></li>
                  <li><Link to="/blogs" className="hover:text-black  block sm:hidden ">Blogs</Link></li>
                  <li><Link to="#faq" className="hover:text-black">F.A.Q</Link></li>
                </ul>
              </div>
            </div>



            {/* Brand & Social */}
            <div className="flex flex-col items-center justify-center text-center">


              <div
                onClick={() => handleNavClick('/')}
                className="flex items-baseline cursor-pointer">
                <img src="/VSB auction house logo.png" alt="logo" className="h-28 md:h-52" />
              </div>

              <h2 className="text-lg  text-gray-900 mt-6  tracking-wider">
                Social Just You Connected Us!
              </h2>
              <p className="text-xs text-gray-400 mb-8">All of update in social</p>

              <div className="grid grid-cols-4 gap-6 text-gray-900">
                <div className="flex flex-col items-center gap-1 group cursor-pointer">
                  <img src="/linkednew.png" alt="Linkedin" className="h-8" />
                  <span className="text-[10px] font-medium group-hover:text-red-600">
                    LinkedIn
                  </span>
                </div>
                <div className="flex flex-col items-center gap-1 group cursor-pointer">
                  <img src="/fbnew.png" alt="facebook" className="h-8" />
                  <span className="text-[10px] font-medium group-hover:text-red-600">
                    Facebook
                  </span>
                </div>
                <div className="flex flex-col items-center gap-1 group cursor-pointer">
                  <img src="/tweet.png" alt="Twiter" className="h-8" />
                  <span className="text-[10px] font-medium group-hover:text-red-600">
                    Twitter
                  </span>
                </div>
                <div className="flex flex-col items-center gap-1 group cursor-pointer">
                  <img src="/instanew.png" alt="Instagram" className="h-8" />
                  <span className="text-[10px] font-medium group-hover:text-red-600">
                    Instagram
                  </span>
                </div>
              </div>
            </div>

            {/* Newsletter */}
            <div className="flex flex-col items-center justify-center   md:text-left ">
              <div  className="flex flex-col justify-center items-center">
               
                <h4 className="text-3xl font-semibold text-gray-900  leading-tight mb-1">
                  Join Our Newsletter & 
                </h4>
                <h4 className="text-3xl font-semibold text-gray-900  leading-tight mb-8">More information.</h4>
              
              </div>
              <form onSubmit={(e) => e.preventDefault()} className="relative border-2 border-gray-900 focus-within:border-black rounded-md transition-colors flex items-center  w-[85%]">
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full bg-transparent py-3 px-4  outline-none text-gray-700 placeholder:text-gray-400"
                />
                <button type="submit" aria-label="Subscribe" className="p-2 hover:translate-x-1 transition-transform">
                  <ArrowRight size={20} />
                </button>
              </form>
            </div>
          </div>

          {/* Bottom Links */}
          {/* <div className="flex flex-col md:flex-row justify-end items-center gap-8 pt-8 border-t border-gray-200 text-[12px] font-medium text-gray-500  tracking-widest">

            <Link to="/terms" className="hover:text-black">Terms & Conditions</Link>
            <Link to="/policy" className="hover:text-black">Privacy Policy</Link>
          </div> */}
        </div>
      </footer>
    </>
  );
};

export default Footer;