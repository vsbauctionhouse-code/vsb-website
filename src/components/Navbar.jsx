import React, { useState, useEffect, useRef, useContext } from "react";
import {
  Search,
  User,
  ChevronDown,
  ChevronRight,
  Menu,
  X,
  LogOut,
  Bell,
  CheckCheck,
  Gavel,
  Tag,
  ShoppingBag,
  Info,
  Phone,
  LayoutDashboard,
} from "lucide-react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import axiosInstance from "../api/axiosInstance";

const Navbar = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const status = searchParams.get("status");

  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [isOpenNotification, setIsOpenNotification] = useState(false);
  const { logout } = useContext(AuthContext);
  const token = localStorage.getItem("token");

  // Notifications state
  const [notifications, setNotifications] = useState([]);

  // Initialize searchData from localStorage if it exists
  const [searchData, setSearchData] = useState(() => {
    return localStorage.getItem("searchData") || "";
  });

  const navRef = useRef(null);

  // Fetch notifications on mount
  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const res = await axiosInstance.get("/notification");
        setNotifications(res.data.data || []);
      } catch (error) {
        console.log("notification error", error);
      }
    };

    fetchNotifications();
  }, []);

  // Clear search data if status search param is explicitly "false"
  useEffect(() => {
    if (status === "false") {
      setSearchData("");
      localStorage.removeItem("searchData");
    }
  }, [status]);

  // Update localStorage whenever searchData changes
  useEffect(() => {
    if (searchData) {
      localStorage.setItem("searchData", searchData);
    } else {
      localStorage.removeItem("searchData");
    }
  }, [searchData]);

  // Lock body scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const toggleDropdown = (menu) => {
    setActiveDropdown(activeDropdown === menu ? null : menu);
    setIsOpenNotification(false);
  };

  const toggleNotifications = () => {
    setIsOpenNotification((prev) => !prev);
    setActiveDropdown(null);
  };

  // Close dropdowns and notifications when clicking outside navbar
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setActiveDropdown(null);
        setIsOpenNotification(false);
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Navigation helper
  const handleNavClick = (path) => {
    navigate(path);
    setActiveDropdown(null);
    setIsOpenNotification(false);
    setIsOpen(false);
  };

  // Mark all notifications as read
  const handleMarkAllAsRead = () => {
    setNotifications((prev) =>
      prev.map((notif) => ({ ...notif, read: true }))
    );
  };

  // ================= SEARCH HANDLERS =================
  const handleChange = (e) => {
    setSearchData(e.target.value);
  };

  const handleSubmit = (e) => {
    if (e) e.preventDefault();
    if (!searchData.trim()) return;

    navigate(`/searchdetails?query=${encodeURIComponent(searchData)}&status=true`);
    localStorage.setItem("searchData", searchData);
    setIsOpen(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSubmit(e);
    }
  };

  // Logout
  const handleLogoutAction = () => {
    if (logout) logout();

    setActiveDropdown(null);
    setIsOpenNotification(false);
    setIsOpen(false);

    navigate("/login");
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  // Mobile sub-link click helper
  const closeMobileMenu = () => {
    setActiveDropdown(null);
    setIsOpen(false);
  };

  return (
    <nav
      ref={navRef}
      className="fixed top-0 left-0 w-full bg-white border-b border-gray-200 z-[100] shadow-sm"
    >
      <div className="flex items-center justify-between px-4 lg:px-8 py-4">
        {/* ================= LEFT SECTION ================= */}
        <div className="flex items-center lg:space-x-10">
          {/* Logo */}
          <div
            onClick={() => handleNavClick("/")}
            className="flex items-baseline cursor-pointer"
          >
            <img src="/VSB auction house logo navbar.png" alt="logo" className="h-10 cursor-pointer" />
          </div>

          {/* ================= DESKTOP NAVIGATION ================= */}
          <div className="hidden lg:flex items-center space-x-8 text-gray-800 font-medium">
            {/* ================= AUCTIONS ================= */}
            <div className="relative">
              <div
                onClick={() => toggleDropdown("auctions")}
                className="flex items-center hover:text-red-700 transition-colors focus:outline-none cursor-pointer"
              >
                <h4 className="cursor-pointer">Auctions</h4>
                <ChevronDown
                  size={16}
                  className={`ml-1 transition-transform cursor-pointer ${activeDropdown === "auctions" ? "rotate-180" : ""
                    }`}
                />
              </div>

              {activeDropdown === "auctions" && (
                <div className="absolute top-full left-0 mt-4 w-48 bg-white border border-gray-200 shadow-xl z-50 py-2 text-sm">
                  <Link
                    to="/list/live"
                    onClick={() => setActiveDropdown(null)}
                    className="block px-4 py-2 hover:bg-gray-50 hover:text-red-700 cursor-pointer"
                  >
                    Live Auctions
                  </Link>
                  <Link
                    to="/list/upcoming"
                    onClick={() => setActiveDropdown(null)}
                    className="block px-4 py-2 hover:bg-gray-50 hover:text-red-700 cursor-pointer"
                  >
                    Upcoming Auctions
                  </Link>
                  <Link
                    to="/list/past"
                    onClick={() => setActiveDropdown(null)}
                    className="block px-4 py-2 hover:bg-gray-50 hover:text-red-700 cursor-pointer"
                  >
                    Past Auctions
                  </Link>
                </div>
              )}
            </div>

            {/* ================= SELL DROPDOWN ================= */}
            <div className="relative">
              <div
                onClick={() => toggleDropdown("sell")}
                className="flex items-center hover:text-red-700 transition-colors focus:outline-none cursor-pointer"
              >
                <h4 className="cursor-pointer">Sell</h4>
                <ChevronDown
                  size={16}
                  className={`ml-1 transition-transform cursor-pointer ${activeDropdown === "sell" ? "rotate-180" : ""
                    }`}
                />
              </div>

              {activeDropdown === "sell" && (
                <div className="absolute top-full left-0 mt-4 w-48 bg-white border border-gray-200 shadow-xl z-50 py-2 text-sm">
                  <Link
                    to="/sellingpage"
                    onClick={() => setActiveDropdown(null)}
                    className="block px-4 py-2 hover:bg-gray-50 hover:text-red-700 cursor-pointer"
                  >
                    Sell with Us
                  </Link>
                  <Link
                    to="/privateselling"
                    onClick={() => setActiveDropdown(null)}
                    className="block px-4 py-2 hover:bg-gray-50 hover:text-red-700 cursor-pointer"
                  >
                    Private Sale
                  </Link>
                </div>
              )}
            </div>

            {/* ================= BUY NOW ================= */}
            <div
              onClick={() => handleNavClick("/buynowlistpage")}
              className="hover:text-red-700 cursor-pointer transition-colors"
            >
              <h4 className="cursor-pointer">Buy Now</h4>
            </div>

            {/* ================= ABOUT US ================= */}
            <div
              onClick={() => handleNavClick("/aboutus")}
              className="hover:text-red-700 cursor-pointer transition-colors"
            >
              <h4 className="cursor-pointer">About us</h4>
            </div>

            {/* ================= CONTACT DROPDOWN ================= */}
            <div className="relative">
              <div
                onClick={() => toggleDropdown("contact")}
                className="flex items-center hover:text-red-700 transition-colors focus:outline-none cursor-pointer"
              >
                <h4 className="cursor-pointer">Contact</h4>
                <ChevronDown
                  size={16}
                  className={`ml-1 transition-transform cursor-pointer ${activeDropdown === "contact" ? "rotate-180" : ""
                    }`}
                />
              </div>

              {activeDropdown === "contact" && (
                <div className="absolute top-full left-0 mt-4 w-48 bg-white border border-gray-200 shadow-xl z-50 py-2 text-sm">
                  <Link
                    to="/ConsultationServices"
                    onClick={() => setActiveDropdown(null)}
                    className="block px-4 py-2 hover:bg-gray-50 hover:text-red-700 cursor-pointer"
                  >
                    Consultation Services
                  </Link>
                  <Link
                    to="/RestorationServices"
                    onClick={() => setActiveDropdown(null)}
                    className="block px-4 py-2 hover:bg-gray-50 hover:text-red-700 cursor-pointer"
                  >
                    Restoration Services
                  </Link>
                </div>
              )}
            </div>

          </div>
        </div>

        {/* ================= RIGHT SECTION ================= */}
        <div className="flex items-center space-x-2 lg:space-x-4">
          {/* Search */}
          <div className="hidden md:flex items-center border border-gray-300 rounded-sm overflow-hidden">
            <input
              type="text"
              placeholder="Search..."
              value={searchData}
              onChange={handleChange}
              onKeyDown={handleKeyDown}
              className="px-3 py-2 w-32 lg:w-64 outline-none text-sm "
            />
            <button
              onClick={handleSubmit}
              className="bg-[#FFDDD7] p-2.5 hover:bg-[#ffccc5] transition-colors cursor-pointer"
            >
              <Search size={18} color="black" />
            </button>
          </div>

          {/* ================= NOTIFICATIONS POPUP ================= */}
          <div className="relative">
            <button
              onClick={toggleNotifications}
              className="relative p-2 rounded-full hover:bg-gray-100 transition-colors cursor-pointer focus:outline-none"
              aria-label="Notifications"
            >
              <Bell size={20} className="text-gray-700" />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-600 text-[10px] font-bold text-white">
                  {unreadCount}
                </span>
              )}
            </button>

            {isOpenNotification && (
              <div className="absolute left-1/14 -translate-x-1/2 sm:left-auto sm:right-0 sm:translate-x-0 mt-3 w-80 sm:w-96 bg-white border border-gray-200 shadow-2xl z-50 rounded-md overflow-hidden text-sm">
                {/* Notification Header */}
                <div className="flex items-center justify-between px-4 py-3 bg-gray-50 border-b border-gray-100">
                  <div className="flex items-center space-x-2">
                    <span className="font-semibold text-gray-800">Notifications</span>
                    {unreadCount > 0 && (
                      <span className="bg-red-100 text-red-600 text-xs px-2 py-0.5 rounded-full font-medium">
                        {unreadCount} new
                      </span>
                    )}
                  </div>
                  {unreadCount > 0 && (
                    <button
                      onClick={handleMarkAllAsRead}
                      className="text-xs text-red-600 hover:underline flex items-center space-x-1 cursor-pointer font-medium"
                    >
                      <CheckCheck size={14} />
                      <span>Mark all read</span>
                    </button>
                  )}
                </div>

                {/* Notifications List */}
                <div className="max-h-80 overflow-y-auto divide-y divide-gray-100">
                  {notifications.length > 0 ? (
                    notifications.map((item) => (
                      <div
                        key={item.id}
                        className={`p-4 transition-colors hover:bg-gray-50 cursor-pointer ${!item.read ? "bg-red-50/40" : "bg-white"
                          }`}
                        onClick={() => {
                          setNotifications((prev) =>
                            prev.map((n) =>
                              n.id === item.id ? { ...n, read: true } : n
                            )
                          );
                        }}
                      >
                        <div className="flex items-start justify-between">
                          <h5 className="font-semibold text-gray-900 text-xs sm:text-sm">
                            {item.title}
                          </h5>
                          <span className="text-[10px] text-gray-400">
                            {item.time}
                          </span>
                        </div>
                        <p className="text-xs text-gray-600 mt-1">
                          {item.message}
                        </p>
                      </div>
                    ))
                  ) : (
                    <div className="py-8 text-center text-gray-400 text-xs">
                      No notifications right now
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* ================= LOGGED IN / OUT ================= */}
          {token ? (
            <div className="relative">
              <div
                onClick={() => toggleDropdown("profile")}
                className="flex items-center justify-center bg-black text-white px-3 py-2 lg:px-4 lg:py-2.5 rounded-sm text-xs lg:text-sm hover:bg-gray-900 transition-all cursor-pointer focus:outline-none"
              >
                <img
                  src="/Vector.png"
                  alt="adminicon"
                  className="mr-1 lg:mr-2"
                />
                <h2 className="hidden sm:inline mr-1 cursor-pointer">
                  My Account
                </h2>
                <ChevronDown
                  size={14}
                  className={`transition-transform cursor-pointer ${activeDropdown === "profile" ? "rotate-180" : ""
                    }`}
                />
              </div>

              {activeDropdown === "profile" && (
                <div className="absolute right-0 top-full mt-4 w-48 bg-white border border-gray-200 shadow-xl z-50 py-1 text-sm text-gray-700 rounded-sm">
                  <button
                    onClick={() => handleNavClick("/dashboard")}
                    className="w-full text-left px-4 py-2.5 hover:bg-gray-50 hover:text-red-700 transition-colors cursor-pointer"
                  >
                    Dashboard
                  </button>
                  <hr className="border-gray-100" />
                  <button
                    onClick={handleLogoutAction}
                    className="w-full flex items-center justify-between text-left px-4 py-2.5 text-red-600 font-bold hover:bg-red-50 transition-colors cursor-pointer"
                  >
                    <span className="cursor-pointer">Log Out</span>
                    <LogOut size={14} />
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div
              onClick={() => handleNavClick("/register")}
              className="flex items-center bg-black text-white px-3 py-2 lg:px-4 lg:py-2.5 rounded-sm text-xs lg:text-sm hover:bg-gray-900 transition-all cursor-pointer"
            >
              <User size={16} className=" cursor-pointer" />
              <h2 className="hidden sm:inline cursor-pointer ml-2">Login/Sign-up</h2>
            </div>
          )}

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden flex items-center justify-center h-10 w-10 rounded-full bg-[#FFDDD7] text-black active:scale-95 transition-all cursor-pointer"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            onClick={() => {
              setIsOpen(!isOpen);
              setIsOpenNotification(false);
            }}
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* ================= MOBILE MENU (REDESIGNED) ================= */}
      {isOpen && (
        <>
          {/* Dimmed backdrop */}
          <div
            onClick={closeMobileMenu}
            className="lg:hidden absolute top-full left-0 w-full h-screen bg-black/40 backdrop-blur-[2px] z-40"
          />

          {/* Slide-down panel */}
          <div className="lg:hidden absolute top-full left-0 w-full z-50 bg-white rounded-b-3xl shadow-2xl max-h-[calc(100vh-80px)] overflow-y-auto px-4 pt-5 pb-6">
            {/* Search pill */}
            <div className="flex items-center bg-gray-100 rounded-full pl-5 pr-1.5 py-1.5 mb-5 focus-within:ring-2 focus-within:ring-[#FFDDD7] transition">
              <input
                type="text"
                placeholder="Search auctions, items..."
                value={searchData}
                onChange={handleChange}
                onKeyDown={handleKeyDown}
                className="flex-grow bg-transparent outline-none text-sm text-gray-800 placeholder:text-gray-400 placeholder:italic"
              />
              <button
                onClick={handleSubmit}
                aria-label="Search"
                className="bg-[#FFDDD7] h-9 w-9 rounded-full flex items-center justify-center active:scale-95 transition cursor-pointer"
              >
                <Search size={17} color="black" />
              </button>
            </div>

            <p className="px-2 mb-2 text-[11px] font-semibold uppercase tracking-widest text-gray-400">
              Explore
            </p>

            <div className="space-y-2">
              {/* Auctions (expandable) */}
              <div className="rounded-2xl border border-gray-100 overflow-hidden">
                <button
                  onClick={() => toggleDropdown("auctions")}
                  className={`w-full flex items-center justify-between px-3 py-3 transition-colors cursor-pointer ${activeDropdown === "auctions" ? "bg-[#FFDDD7]/40" : "bg-white"
                    }`}
                >
                  <span className="flex items-center gap-3">
                    <span className="h-9 w-9 rounded-xl bg-[#FFDDD7] flex items-center justify-center">
                      <Gavel size={18} className="text-black" />
                    </span>
                    <span className="font-semibold text-gray-900">Auctions</span>
                  </span>
                  <ChevronDown
                    size={18}
                    className={`text-gray-500 transition-transform ${activeDropdown === "auctions" ? "rotate-180" : ""
                      }`}
                  />
                </button>

                {activeDropdown === "auctions" && (
                  <div className="bg-gray-50 px-3 py-2 space-y-1">
                    <Link
                      to="/list/live"
                      onClick={closeMobileMenu}
                      className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm text-gray-800 hover:bg-white hover:text-red-700 active:bg-white transition"
                    >
                      <span className="flex items-center gap-3">
                        <span className="relative flex h-2.5 w-2.5">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-60" />
                          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-red-600" />
                        </span>
                        Live Auctions
                      </span>
                      <ChevronRight size={16} className="text-gray-400" />
                    </Link>
                    <Link
                      to="/list/upcoming"
                      onClick={closeMobileMenu}
                      className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm text-gray-800 hover:bg-white hover:text-red-700 active:bg-white transition"
                    >
                      <span className="flex items-center gap-3">
                        <span className="h-2.5 w-2.5 rounded-full bg-[#FFDDD7] border border-red-200" />
                        Upcoming Auctions
                      </span>
                      <ChevronRight size={16} className="text-gray-400" />
                    </Link>
                    <Link
                      to="/list/past"
                      onClick={closeMobileMenu}
                      className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm text-gray-800 hover:bg-white hover:text-red-700 active:bg-white transition"
                    >
                      <span className="flex items-center gap-3">
                        <span className="h-2.5 w-2.5 rounded-full bg-gray-300" />
                        Past Auctions
                      </span>
                      <ChevronRight size={16} className="text-gray-400" />
                    </Link>
                  </div>
                )}
              </div>

              {/* Sell (expandable) */}
              <div className="rounded-2xl border border-gray-100 overflow-hidden">
                <button
                  onClick={() => toggleDropdown("sell")}
                  className={`w-full flex items-center justify-between px-3 py-3 transition-colors cursor-pointer ${activeDropdown === "sell" ? "bg-[#FFDDD7]/40" : "bg-white"
                    }`}
                >
                  <span className="flex items-center gap-3">
                    <span className="h-9 w-9 rounded-xl bg-[#FFDDD7] flex items-center justify-center">
                      <Tag size={18} className="text-black" />
                    </span>
                    <span className="font-semibold text-gray-900">Sell</span>
                  </span>
                  <ChevronDown
                    size={18}
                    className={`text-gray-500 transition-transform ${activeDropdown === "sell" ? "rotate-180" : ""
                      }`}
                  />
                </button>

                {activeDropdown === "sell" && (
                  <div className="bg-gray-50 px-3 py-2 space-y-1">
                    <Link
                      to="/sellingpage"
                      onClick={closeMobileMenu}
                      className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm text-gray-800 hover:bg-white hover:text-red-700 active:bg-white transition"
                    >
                      Sell with Us
                      <ChevronRight size={16} className="text-gray-400" />
                    </Link>
                    <Link
                      to="/privateselling"
                      onClick={closeMobileMenu}
                      className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm text-gray-800 hover:bg-white hover:text-red-700 active:bg-white transition"
                    >
                      Private Sale
                      <ChevronRight size={16} className="text-gray-400" />
                    </Link>
                  </div>
                )}
              </div>

              {/* Buy Now */}
              <button
                onClick={() => handleNavClick("/buynowlistpage")}
                className="w-full flex items-center justify-between px-3 py-3 rounded-2xl border border-gray-100 active:bg-[#FFDDD7]/40 transition cursor-pointer"
              >
                <span className="flex items-center gap-3">
                  <span className="h-9 w-9 rounded-xl bg-[#FFDDD7] flex items-center justify-center">
                    <ShoppingBag size={18} className="text-black" />
                  </span>
                  <span className="font-semibold text-gray-900">Buy Now</span>
                </span>
                <ChevronRight size={18} className="text-gray-400" />
              </button>

              {/* About us */}
              <button
                onClick={() => handleNavClick("/aboutus")}
                className="w-full flex items-center justify-between px-3 py-3 rounded-2xl border border-gray-100 active:bg-[#FFDDD7]/40 transition cursor-pointer"
              >
                <span className="flex items-center gap-3">
                  <span className="h-9 w-9 rounded-xl bg-[#FFDDD7] flex items-center justify-center">
                    <Info size={18} className="text-black" />
                  </span>
                  <span className="font-semibold text-gray-900">About us</span>
                </span>
                <ChevronRight size={18} className="text-gray-400" />
              </button>

              {/* Contact (expandable) */}
              <div className="rounded-2xl border border-gray-100 overflow-hidden">
                <button
                  onClick={() => toggleDropdown("contact")}
                  className={`w-full flex items-center justify-between px-3 py-3 transition-colors cursor-pointer ${activeDropdown === "contact" ? "bg-[#FFDDD7]/40" : "bg-white"
                    }`}
                >
                  <span className="flex items-center gap-3">
                    <span className="h-9 w-9 rounded-xl bg-[#FFDDD7] flex items-center justify-center">
                      <Phone size={18} className="text-black" />
                    </span>
                    <span className="font-semibold text-gray-900">Contact</span>
                  </span>
                  <ChevronDown
                    size={18}
                    className={`text-gray-500 transition-transform ${activeDropdown === "contact" ? "rotate-180" : ""
                      }`}
                  />
                </button>

                {activeDropdown === "contact" && (
                  <div className="bg-gray-50 px-3 py-2 space-y-1">
                    <Link
                      to="/ConsultationServices"
                      onClick={closeMobileMenu}
                      className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm text-gray-800 hover:bg-white hover:text-red-700 active:bg-white transition"
                    >
                      Consultation Services
                      <ChevronRight size={16} className="text-gray-400" />
                    </Link>
                    <Link
                      to="/RestorationServices"
                      onClick={closeMobileMenu}
                      className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm text-gray-800 hover:bg-white hover:text-red-700 active:bg-white transition"
                    >
                      Restoration Services
                      <ChevronRight size={16} className="text-gray-400" />
                    </Link>
                  </div>
                )}
              </div>
            </div>

            {/* Account actions */}
            <div className="mt-5 pt-5 border-t border-gray-100 space-y-3">
              {token ? (
                <>
                  <button
                    onClick={() => handleNavClick("/dashboard")}
                    className="w-full flex items-center justify-center gap-2 bg-black text-white font-semibold py-3 rounded-full text-sm active:scale-[0.98] transition cursor-pointer"
                  >
                    <LayoutDashboard size={16} />
                    <span>Dashboard</span>
                  </button>
                  <button
                    onClick={handleLogoutAction}
                    className="w-full flex items-center justify-center gap-2 bg-red-50 text-red-600 font-bold py-3 rounded-full text-sm active:scale-[0.98] transition cursor-pointer"
                  >
                    <LogOut size={16} />
                    <span>Log Out</span>
                  </button>
                </>
              ) : (
                <button
                  onClick={() => handleNavClick("/register")}
                  className="w-full flex items-center justify-center gap-2 bg-black text-white font-semibold py-3 rounded-full text-sm active:scale-[0.98] transition cursor-pointer"
                >
                  <User size={16} />
                  <span>Login / Sign-up</span>
                </button>
              )}
            </div>
          </div>
        </>
      )}
    </nav>
  );
};

export default Navbar;