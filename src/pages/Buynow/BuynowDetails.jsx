import React, { useEffect, useState } from 'react';
import { User, Phone, Mail } from 'lucide-react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import axiosInstance from '../../api/axiosInstance';
import Preloader from '../../others/Preloader';
import parser from 'html-react-parser';

const BuynowDetailPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const newId = searchParams?.get("typeId");

    // 1. Declare ALL states and hooks at the very top
    const [activeTab, setActiveTab] = useState('Description');
    const [auctions, setAuctions] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [descriptionData, setDescriptionData] = useState({});
    const [deliveryOption, setDeliveryOption] = useState('pickup');
    const [selectedPhoto, setSelectedPhoto] = useState(null);

    // 2. All useEffect hooks placed before any early returns
    useEffect(() => {
        const fetchLiveAuctionsdetails = async () => {
            try {
                setLoading(true);
                const response = await axiosInstance.get("/product-details", {
                    params: { id: id },
                });
                const data = response?.data?.data;
                setAuctions(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchLiveAuctionsdetails();
    }, [id, newId]);

    useEffect(() => {
        const fetchdescription = async () => {
            try {
                const response = await axiosInstance.get('/list-detail');
                const result = response.data.data;
                setDescriptionData(result || {});
            } catch (err) {
                console.error("description fetch error:", err);
            }
        };

        fetchdescription();
    }, []);

    // 3. Early returns come AFTER all hooks have been declared
    if (loading) return <Preloader />;
    if (error) return <div className="text-center py-20 text-red-500">Error: {error}</div>;
    if (!auctions) return <div className="text-center py-20 text-gray-500">No product found.</div>;

    const productData = {
        title: auctions?.productName || " ",
        specs: auctions?.specs || " ",
        caseNo: auctions?.caseNo || " ",
        reserve: auctions?.reservePrice ? `Rs${auctions.reservePrice}` : " ",
        productDescription: auctions?.productDescription || ` `,
        productPhotos: auctions?.productPhotos || [],
        seller: {
            name: auctions?.sellerInfo?.sellerName ? auctions.sellerInfo.sellerName.trim() : " ",
            phone: auctions?.sellerInfo?.sellerMobile || " ",
            email: auctions?.sellerInfo?.sellerEmail || " ",
            sellerPhoto: auctions?.sellerInfo?.sellerPhoto
        }
    };

    const mainPhoto = selectedPhoto || productData.productPhotos[0];

    const handleBuyNow = () => {
        console.log("Add to Bag clicked");
        try {
            const newBuyNowItem = {
                id: auctions?._id,
                title: auctions?.productName || " ",
                specs: auctions?.specs || " ",
                deliveryOption: deliveryOption,
                prize: productData.reserve,
                productPhotos: auctions?.productPhotos || []
            };

            // Safe read: bad/corrupt localStorage data will not break the click
            let existingItems = [];
            try {
                const stored = JSON.parse(localStorage.getItem("BuyNow"));
                existingItems = Array.isArray(stored) ? stored : [];
            } catch {
                existingItems = [];
            }

            const isAlreadyAdded = existingItems.some(item => item.id === newBuyNowItem.id);

            const updatedItems = isAlreadyAdded
                ? existingItems.map(item =>
                      item.id === newBuyNowItem.id ? newBuyNowItem : item
                  )
                : [...existingItems, newBuyNowItem];

            localStorage.setItem("BuyNow", JSON.stringify(updatedItems));
            navigate("/billing");
        } catch (err) {
            console.error("Add to Bag failed:", err);
        }
    };

    const tabs = [
        'Description',
        'What Will The Transport Cost?',
        'Purchasing Info',
        'Contact Info'
    ];

    return (
        <div className="max-w-full mx-auto px-4 py-8 text-[#111]">
            {/* Top Grid Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-12">

                {/* Left Column: Gallery */}
                <div>
                    <div className="rounded-sm overflow-hidden mb-4 border border-gray-100 bg-[#f9f9f9]">
                        <img
                            src={mainPhoto}
                            alt="Main Product"
                            className="w-full object-cover max-h-[350px]"
                        />
                    </div>

                    {/* Thumbnails */}
                    <div className="grid grid-cols-5 gap-3">
                        {productData.productPhotos.map((photo, index) => (
                            <div
                                key={index}
                                onClick={() => setSelectedPhoto(photo)}
                                className="rounded-sm border border-gray-200 overflow-hidden cursor-pointer hover:border-red-600 transition-all aspect-square"
                            >
                                <img
                                    src={photo}
                                    alt="thumb"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right Column: Product Info */}
                <div className="flex flex-col justify-start">
                    <h1 className="text-2xl md:text-3xl font-bold mb-3 tracking-tight text-gray-900 leading-tight">
                        {productData.title}
                    </h1>

                    <p className="text-gray-500 text-xs md:text-sm leading-relaxed mb-1">
                        {productData.specs}
                    </p>

                    <p className="text-gray-500 text-xs md:text-sm mb-6">
                        {productData.caseNo}
                    </p>

                    <div className="mb-6">
                        <span className="text-xl text-gray-400 block mb-0.5">Priced at</span>
                        <span className="text-xl font-semibold text-gray-900">{productData.reserve}</span>
                    </div>

                    <div className="w-[80%] mb-6">
                        {/* Order Fulfillment Options */}
                        <div className="mb-6">
                            <label className="text-xs font-semibold text-gray-700 block mb-3">
                                How Would You Like To Receive Your Order?
                            </label>
                            <div className="space-y-2.5 text-xs text-gray-600">
                                <label className="flex items-center justify-between cursor-pointer">
                                    <span>Pick Your Order From Museum</span>
                                    <input
                                        type="radio"
                                        name="deliveryOption"
                                        value="pickup"
                                        checked={deliveryOption === 'pickup'}
                                        onChange={() => setDeliveryOption('pickup')}
                                        className="accent-red-600 w-4 h-4 cursor-pointer"
                                    />
                                </label>
                                <label className="flex items-center justify-between cursor-pointer">
                                    <span>Get Your Antique Delivered To You</span>
                                    <input
                                        type="radio"
                                        name="deliveryOption"
                                        value="delivery"
                                        checked={deliveryOption === 'delivery'}
                                        onChange={() => setDeliveryOption('delivery')}
                                        className="accent-red-600 w-4 h-4 cursor-pointer"
                                    />
                                </label>
                            </div>
                        </div>

                        {/* Buy Now Button */}
                        <button
                            type="button"
                            onClick={handleBuyNow}
                            className="relative z-10 w-full cursor-pointer bg-[#b80000] text-white py-3 rounded-sm font-semibold hover:bg-red-700 transition-colors text-sm"
                        >
                            Add to Bag
                        </button>
                    </div>

                    {/* Seller Info */}
                    <div className='mt-12'>
                        <h3 className="font-bold text-xl mb-3 text-gray-900">Seller Info</h3>
                        <div className="flex items-start gap-4">
                            <div className="h-20 w-[2px] bg-gray-300 shrink-0"></div>
                            <div className="w-16 h-20 rounded-sm overflow-hidden bg-gray-100 flex-shrink-0">
                                <img
                                    src={productData.seller.sellerPhoto}
                                    alt="Seller"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <div className="space-y-1.5 text-xs text-gray-600">
                                <div className="flex items-center gap-2.5">
                                    <User size={14} className="text-gray-400" />
                                    <span>{productData.seller.name}</span>
                                </div>
                                <div className="flex items-center gap-2.5">
                                    <Phone size={14} className="text-gray-400" />
                                    <span>{productData.seller.phone}</span>
                                </div>
                                <div className="flex items-center gap-2.5">
                                    <Mail size={14} className="text-gray-400" />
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
                    <div className="flex flex-row w-full gap-8 md:gap-52 overflow-x-auto scrollbar-none">
                        {tabs.map((tab) => (
                            <p
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`pb-4 text-[15px] font-bold transition-all relative whitespace-nowrap flex-shrink-0 cursor-pointer ${activeTab === tab ? 'text-red-600' : 'text-gray-400 hover:text-gray-600'}`}
                            >
                                {tab}
                                {activeTab === tab && (
                                    <div className="absolute bottom-0 left-0 w-full h-[2px] bg-red-600" />
                                )}
                            </p>
                        ))}
                    </div>
                </div>

                <div className="max-w-5xl mb-20">
                    {activeTab === 'Description' && (
                        <div className="text-[#666] text-[15px] leading-[1.7] max-w-5xl prose">
                            {parser(productData.productDescription || '')}
                        </div>
                    )}
                    {activeTab === 'What Will The Transport Cost?' && (
                        <div className="text-[#666] text-[15px]">{parser(descriptionData.transportCost || '')}</div>
                    )}

                    {activeTab === 'Purchasing Info' && (
                        <div className="text-[#666] text-[15px]">{parser(descriptionData.purchaseInfo || '')}</div>
                    )}

                    {activeTab === 'Contact Info' && (
                        <div className="text-[#666] text-[15px]">{parser(descriptionData.contactInfo || '')}</div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default BuynowDetailPage;