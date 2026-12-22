import React, { useEffect, useState } from 'react';
import RelatedAuction from '../components/RelatedAuction';
import { User, Phone, Mail } from 'lucide-react';
import { useParams, useSearchParams } from 'react-router-dom';
import axiosInstance from '../api/axiosInstance';
import { socket } from '../services/socket/socketconfig';
import DepositPopup from '../Popup/DepositePopup';
import Preloader from '../others/Preloader';

const OthreProductdetails = () => {
    const { id } = useParams();
    const [searchParams] = useSearchParams();
   
    
    const [activeTab, setActiveTab] = useState('Description');
    const [productDetails, setProductDetails] = useState(null);
    const [auctionDetails, setAuctionDetails] = useState(null);
    const [selectedImage, setSelectedImage] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
   
    
    
    const [timeLeft, setTimeLeft] = useState({ days: '00', hours: '00', minutes: '00', seconds: '00' });

    // 1. Fetch initial product details
    useEffect(() => {
        const fetchLiveAuctionsdetails = async () => {
            try {
                setLoading(true);
                const response = await axiosInstance.get("/product-details", {
                    params: { id: id },
                });
                const responseData = response.data.data;
                const prod = responseData;
                
                
                setProductDetails(prod);
                

                
            } catch (err) {
                setError(err.message || 'Failed to fetch details');
            } finally {
                setLoading(false);
            }
        };

        if (id) {
            fetchLiveAuctionsdetails();
        }
    }, [id]);





    // // 4. Live Countdown Timer
    // useEffect(() => {
    //     if (!auctionDetails?.endDate) return;

    //     const interval = setInterval(() => {
    //         const now = new Date().getTime();
    //         const end = new Date(auctionDetails.endDate).getTime();
    //         const difference = end - now;

    //         if (difference <= 0) {
    //             clearInterval(interval);
    //             setTimeLeft({ days: '00', hours: '00', minutes: '00', seconds: '00' });
    //         } else {
    //             const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    //             const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    //             const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    //             const seconds = Math.floor((difference % (1000 * 60)) / 1000);

    //             setTimeLeft({
    //                 days: String(days).padStart(2, '0'),
    //                 hours: String(hours).padStart(2, '0'),
    //                 minutes: String(minutes).padStart(2, '0'),
    //                 seconds: String(seconds).padStart(2, '0')
    //             });
    //         }
    //     }, 1000);

    //     return () => clearInterval(interval);
    // }, [auctionDetails?.endDate]);











    if (loading) return <Preloader />;
    if (error) return <div className="p-10 text-center text-red-500">Error: {error}</div>;
    if (!productDetails) return <div className="p-10 text-center">No product details found.</div>;

    const productData = {
        title: productDetails.productName,
        caseNo: `ID: ${productDetails._id}`,
        estimate: productDetails.estimatePrice,
        reserve: productDetails.reservePrice,
        
        productDescription: productDetails.productDescription,
        
        productPhotos: productDetails.productPhotos || [],
        
        isfollow: auctionDetails?.isfollow,
        seller: {
            name: productDetails.sellerInfo?.sellerName?.trim() || 'N/A',
            phone: productDetails.sellerInfo?.sellerMobile || 'N/A',
            email: productDetails.sellerInfo?.sellerEmail || 'N/A',
            sellerPhoto: productDetails.sellerInfo?.sellerPhoto || ''
        }
    };


    const tabs = ['Description', 'What Will The Transport Cost?', 'Purchasing Info', 'Contact Info'];
    //console.log("depositstatus", depositstatus);
    return (
        <>
            <div className="max-w-7xl mx-auto px-6 py-12 text-gray-900">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-16">
                    {/* Gallery & Details Layout Remains Same */}
                    <div>
                        <div className="relative rounded-lg overflow-hidden mb-6 bg-[#F9F9F9] border border-gray-100">
                            <img
                                src={selectedImage || productData.productPhotos[0]}
                                alt="Main Product"
                                className="w-full h-auto object-cover max-h-[400px]"
                            />

                           
                        </div>

                        <div className="grid grid-cols-5 gap-3">
                            {productData.productPhotos.map((url, idx) => (
                                <div
                                    key={idx}
                                    onClick={() => setSelectedImage(url)}
                                    className={`rounded-md border overflow-hidden cursor-pointer transition-all aspect-square ${selectedImage === url ? 'border-red-500' : 'border-gray-200'}`}
                                >
                                    <img src={url} alt={`thumb-${idx}`} className="w-full h-full object-cover" />
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className=" w-full    flex flex-col justify-start pt-2">
                        <h2 className="text-3xl font-bold mb-5 tracking-tight text-[#111]">{productData.title}</h2>
                      



                        <>
                            <div className="flex gap-12">
                                <div className="mb-8">
                                    <span className="text-[13px] text-gray-400 font-medium block mb-1">Estimate Bid</span>
                                    <span className="text-3xl font-bold text-[#111]">₹{productData.estimate}</span>
                                </div>

                                <div className="mb-8">
                                    <span className="text-[13px] text-gray-400 font-medium block mb-1">Reserve Bid</span>
                                    <span className="text-3xl font-bold text-[#111]">₹{productData.reserve}</span>
                                </div>
                            </div>

                            
                            
                        </>



                        {/* Seller Info */}

                        <div className="border-t border-gray-100 pt-6">
                            <h3 className="font-bold text-[15px] mb-5 pl-8 text-[#111]">Seller Info</h3>
                            <div className="flex items-center gap-5">
                                <div className="h-20 w-[4px] bg-gray-300 mx-0 shrink-0"></div>
                                <div className="w-20 h-20  rounded-lg overflow-hidden bg-gray-100 border border-gray-100 shrink-0">
                                    <img src={productData.seller.sellerPhoto} alt="seller" className="w-full h-full object-cover" />
                                </div>


                                <div className="space-y-2.5 text-[14px] text-[#555]">
                                    <div className="flex items-center gap-3">
                                        <User size={16} className="text-gray-400" />
                                        <span className="font-medium">{productData.seller.name}</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <Phone size={16} className="text-gray-400" />
                                        <span>{productData.seller.phone}</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <Mail size={16} className="text-gray-400" />
                                        <span>{productData.seller.email}</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>

                {/* Tabs Section */}
                <div className="px-2">
                    <div className="border-b border-gray-200 mb-10">
                        <div className="flex flex-row w-full  gap-8 md:gap-52 overflow-x-auto scrollbar-none">
                            {tabs.map((tab) => (
                                <button
                                    key={tab}
                                    onClick={() => setActiveTab(tab)}
                                    className={`pb-4 text-[15px] font-bold transition-all relative whitespace-nowrap flex-shrink-0 ${activeTab === tab ? 'text-red-600' : 'text-gray-400 hover:text-gray-600'}`}
                                >
                                    {tab}
                                    {activeTab === tab && (
                                        <div className="absolute bottom-0 left-0 w-full h-[2px] bg-red-600" />
                                    )}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="max-w-5xl mb-20">
                        {activeTab === 'Description' && (
                            <div
                                className="text-[#666] text-[15px] leading-[1.7] max-w-5xl prose"
                                dangerouslySetInnerHTML={{ __html: productData.productDescription }}
                            />
                        )}
                        {activeTab !== 'Description' && (
                            <div className="text-[#666] text-[15px]">{activeTab} details coming soon.</div>
                        )}
                    </div>
                </div>
            </div>


        </>
    );
};

export default OthreProductdetails;