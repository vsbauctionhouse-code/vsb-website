import React from 'react'
import AppStoreSection from '../components/AppStoreSection';
import Articlesection from '../components/Articlesection';
import Faqsection from '../components/Faqsection';
import GetKnow from '../components/GetKnow';
import HowItiswork from '../components/HowItiswork';
import Testonomials from '../components/Testonomials';
import Auction from '../components/Auction';
import ScrollSection from '../components/ScrollSection';
import BuyNow from '../components/BuyNow';
import HeroSection from '../components/HeroSection';
import Popup1 from '../Popup/Popup1';
import Popup2 from '../Popup/popup2';
import LiveAuction from './LiveAuction/LiveAuction';
import CategorySection from '../components/CategorySection';

const Home = () => {
  return (
    <>
      <HeroSection />
      {/* <Auction type={"live"} /> */}
      <LiveAuction />

      {/* Category on web */}
      <div className="hidden md:block">
        <ScrollSection />
      </div>

      {/* Category on mobile */}
      <div className="block md:hidden">
        <CategorySection />
      </div>

      <BuyNow />
      <GetKnow />

      <Auction type={"upcoming"} />
      <HowItiswork />

      <Auction type={"past"} />

      <Faqsection />

      <Testonomials />
      <Articlesection />
      <AppStoreSection />
    </>
  )
}

export default Home;
