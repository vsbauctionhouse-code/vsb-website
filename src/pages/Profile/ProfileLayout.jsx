import React, { useState, useEffect } from "react";
import { Menu, X, LayoutDashboard, Gavel, ShoppingBag, BookOpen, HelpCircle, User, HeartIcon, Tag } from "lucide-react";

import PurchaseHistory from "./PurchaseHistory";
import MySell from "./MySell";
import Bidding from "./Bidding";
import HelpSupport from "./HelpSupport";
import Profile from "./Profile";

import AddressBook from "./AddressBook";
import Dashboard from "./dashboard";
import axiosInstance from "../../api/axiosInstance";

const ProfileLayout = () => {
  const [activeTab, setActiveTab] = useState("Dashboard");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  
  // User profile state initialization
  const [userData, setUserData] = useState({
    fullName: "Loading...",
    profilePhoto: ""
  });

  // 1. GET API 
  useEffect(() => {
    const fetchGlobalProfile = async () => {
      try {
        const response = await axiosInstance.get('/profile-details');
        const result = response.data;

        if (result.code === 200 && result.data?.formattedProfile) {
          setUserData({
            fullName: result.data.formattedProfile.fullName || "User",
            profilePhoto: result.data.formattedProfile.profilePhoto || ""
          });
        }
      } catch (err) {
        console.error("Sidebar profile fetch error:", err);
        setUserData({ fullName: "Profile Error", profilePhoto: "" });
      }
    };

    fetchGlobalProfile();
  }, []); 

  const menuItems = [
    { id: "Dashboard", label: "Dashboard", icon: <LayoutDashboard size={18} /> },
    { id: "Profile", label: "Profile", icon: <User size={18} /> }, // Emoji hata kar clean Lucide-icon lagaya hai
    { id: "Bidding", label: "Bidding", icon: <Gavel size={18} /> },
    { id: "PurchaseHistory", label: "Purchase History", icon: <ShoppingBag size={18} /> },
    { id: "My Sell Request", label: "My Sell Request", icon: <Tag size={18} /> },
    //{ id: "Favourite", label: "Favourite", icon: <HeartIcon size={18} /> },
    { id: "AddressBook", label: "Address Book", icon: <BookOpen size={18} /> },
    { id: "HelpSupport", label: "Help & Support", icon: <HelpCircle size={18} /> },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col ">

      {/* --- TOP HEADER / BREADCRUMB SECTION --- */}
      <div className="text-center py-8 bg-white border-b border-gray-100">
        <h1 className="text-3xl font-black text-gray-900 tracking-tight">{activeTab}</h1>
        <p className="text-xs text-gray-400 mt-1 font-medium">
          Home <span className="mx-1 text-gray-300">→</span> <span className="text-red-500 font-semibold">{activeTab}</span>
        </p>
      </div>

      {/* --- MOBILE TOP NAVIGATION BAR --- */}
      <div className="lg:hidden flex items-center justify-between bg-[#140E0E] text-white px-6 py-4 sticky top-0 z-50 shadow-md">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-neutral-700 overflow-hidden flex items-center justify-center border border-white/20">
            {userData.profilePhoto ? (
              <img src={userData.profilePhoto} alt="User" className="w-full h-full object-cover" />
            ) : (
              <span className="text-xs">👨‍💻</span>
            )}
          </div>
          <span className="font-bold text-sm tracking-wide">{userData.fullName}</span>
        </div>
        <button
          onClick={() => setIsSidebarOpen(true)}
          className="p-1 hover:bg-white/10 rounded-lg transition-colors"
        >
          <Menu size={24} />
        </button>
      </div>

      {/* --- MAIN MAIN WRAPPER CONTAINER --- */}
      <div className="max-w-[1250px] w-full mx-auto my-0 lg:my-8 bg-white lg:rounded-[2.5rem] shadow-xl border border-gray-100 flex flex-1 overflow-hidden min-h-[700px] relative">

        {/* --- MOBILE SIDEBAR DRAWER OVERLAY --- */}
        {isSidebarOpen && (
          <div
            className="lg:hidden fixed inset-0 bg-black/50 z-50 transition-opacity backdrop-blur-sm"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}

        {/* --- LEFT SIDEBAR PANEL (DESKTOP & MOBILE DRAW) --- */}
        <div className={`
          fixed inset-y-0 left-0 w-[280px] bg-[#140E0E] text-white p-6 flex flex-col justify-between z-50 transition-transform duration-300 ease-in-out
          lg:relative lg:translate-x-0 lg:z-10
          ${isSidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
        `}>
          <div>
            {/* Dynamic User Details Profile Block */}
            <div className="flex items-center justify-between mb-8 pb-6 border-b border-white/5">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-neutral-700 overflow-hidden flex items-center justify-center border-2 border-white/20">
                  {userData.profilePhoto ? (
                    <img src={userData.profilePhoto} alt="User" className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-lg">👨‍💻</span>
                  )}
                </div>
                <div>
                  <h4 className="font-bold text-sm tracking-wide">{userData.fullName}</h4>
                  {/*<p className="text-[11px] text-gray-500 font-medium tracking-wider uppercase mt-0.5">Premium Bidder</p>*/}
                
                </div>
              </div>
              {/* Close Button on Mobile View */}
              <button
                onClick={() => setIsSidebarOpen(false)}
                className="lg:hidden p-1 hover:bg-white/10 rounded-lg transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Menu Routing Navigation Links Mapping */}
            <nav className="space-y-1.5">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setIsSidebarOpen(false); // 
                  }}
                  className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-xl text-xs font-bold tracking-wide uppercase transition-all duration-200 text-left ${activeTab === item.id
                      ? "bg-white/10 text-white shadow-inner border-l-4 border-red-500 pl-3"
                      : "text-gray-400 hover:bg-white/5 hover:text-white"
                    }`}
                >
                  <span className="opacity-80">{item.icon}</span>
                  {item.label}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* --- RIGHT CONTENT PANEL VIEW PANEL --- */}
        <div className="flex-1 overflow-x-hidden bg-white">
          {activeTab === "Profile" && <Profile />}
          {activeTab === "Dashboard" && <Dashboard/>}
          {activeTab === "Bidding" && <Bidding />}
          {activeTab === "PurchaseHistory" && <PurchaseHistory />}
          {activeTab === "My Sell Request" && <MySell />}
          {/*activeTab === "Favourite" && <AddressBook/>*/}
          {activeTab === "AddressBook" && <AddressBook/>}
          {activeTab === "HelpSupport" && <HelpSupport />}
        </div>

      </div>
    </div>
  );
};

export default ProfileLayout;