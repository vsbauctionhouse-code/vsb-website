import React, { Suspense, lazy, useContext } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Home from '../pages/home';
import Register from '../pages/Auth/Register';
import Login from '../pages/Auth/Login';
import Otp from '../pages/Auth/Otp';
import AuctionDetailPage from '../pages/AuctionDetailPage';
import LotDetailPage from '../pages/LotDetailsPage';
import AuctionListPage from '../components/AuctionListPage';
import ListPage from '../pages/list';
import BillingDetails from '../pages/BillingDetails';
import SellPage from '../pages/SellPage';
import AboutUs from '../pages/Profile/Aboutus';
import BuyNowListPage from '../pages/Buynow/BuyNowListPage';
import Dashboard from '../pages/Profile/dashboard';
import { AuthContext } from '../context/AuthContext';
import ProfileLayout from '../pages/Profile/ProfileLayout';
import RestorationServices from '../pages/RestorationServices';
import ConsultationServices from '../pages/ConsultationServices';
import BuynowDetailPage from '../pages/Buynow/BuynowDetails';
import CartCheckoutPage from '../pages/Buynow/CartCheckoutPage';
import ScrollToTop from '../components/ScrollToTop';
import ProductDetailPage from '../pages/ProductDetailPage';
import Preloader from '../others/Preloader';
import ProductsPage from '../pages/ProductsPage';
import TermsAndConditions from '../pages/TermsAndConditions';
import PrivacyPolicy from '../pages/PrivacyPolicy';
import Productdetails from '../pages/OthreProductdetails';
import OthreProductdetails from '../pages/OthreProductdetails';
import ArticleDetailspage from '../pages/ArticleDetailspage';
import AllCategoriesPage from '../pages/AllCategoriesPage';
import MessageCard from '../components/MessageCard';
import SearchDetailsPage from '../pages/SearchDetailsPage';
import Articlesection from '../components/Articlesection';
import Articlesectionmobile from '../components/Articlesectionmobile';
import PrivateSellPage from '../pages/PrivateSellPage';
import Acknowledgment from '../pages/Acknowledgment';


// --- PROTECTED ROUTE CHECK ---
const ProtectedRoute = ({ children }) => {
  const auth = useContext(AuthContext);
  const user = auth?.user;
  const loading = auth?.loading;
  const location = useLocation();
  if (loading) return <Preloader />;
  return user ? (
    children
  ) : (
    <Navigate to="/login" state={{ from: location }} replace />
  );
};



const Approutes = () => {
  return (
    <Suspense fallback={<Preloader />}>
      <ScrollToTop />
      <Routes>
        {/* PUBLIC ROUTES */}
        <Route path="/" element={<Home />} />
        <Route path='/register' element={<Register />} />
        <Route path='/login' element={<Login />} />
        <Route path='/otp' element={<Otp />} />

        {/* Detail Page Route */}

        <Route path='/auctiondetail/:id' element={

          <AuctionDetailPage />


        } />

        <Route path='/productdetail/:id' element={

          <ProductDetailPage />

        } />

        <Route path='/billing' element={
          <ProtectedRoute>
            <BillingDetails />
          </ProtectedRoute>
        } />


        {/*category product*/}
        <Route path='/product' element={

          <ProductsPage />


        } />

        <Route path='/otherproductdetails/:id' element={

          <OthreProductdetails />

        } />

        {/* List Page Routes */}
        <Route path='/buynowdetail/:id' element={<BuynowDetailPage />} />
        <Route path='/buynowlistPage' element={<BuyNowListPage />} />
        <Route path='/lotdetailspage/:id' element={<LotDetailPage />} />
        <Route path='/aboutus' element={<AboutUs />} />
        <Route path='/auctionlistpage/:type/:id' element={<AuctionListPage />} />
        <Route path='/list/:type' element={<ListPage />} />

        {/* SECURE ROUTES (Example of how to use ProtectedRoute) */}

        <Route path='/billing2' element={<CartCheckoutPage />} />
        <Route path='/dashboard' element={<ProfileLayout />} />
        <Route path='/sellingpage' element={<SellPage />} />
        <Route path='/privateselling' element={<PrivateSellPage />} />
        <Route path='/Profle' element={<AboutUs />} />
        <Route path='/RestorationServices' element={<RestorationServices />} />
        <Route path='/ConsultationServices' element={<ConsultationServices />} />
        <Route path='/searchdetails' element={<SearchDetailsPage />} />
        <Route path='/categories' element={<AllCategoriesPage />} />
        <Route path='/msg' element={<MessageCard />} />

        <Route path='/acknowledgement' element={<Acknowledgment />} />


        {/* cms */}
        <Route path='/terms' element={<TermsAndConditions />} />
        <Route path='/policy' element={<PrivacyPolicy />} />
        <Route path='/blogs' element={<Articlesectionmobile />} />
        <Route path='/articledetails/:id' element={<ArticleDetailspage />} />



        {/* 404 Route */}
        <Route path="*" element={
          <div className="min-h-screen flex items-center justify-center bg-gray-50 text-center">
            <div>
              <h1 className="text-6xl font-black text-red-700 mb-4">404</h1>
              <p className="text-gray-600 italic">Oops! This page doesn't exist.</p>
              <button
                onClick={() => window.location.href = '/'}
                className="mt-6 text-red-600 font-bold underline"
              >
                Go Back Home
              </button>
            </div>
          </div>
        } />
      </Routes>
    </Suspense>
  );
};

export default Approutes;