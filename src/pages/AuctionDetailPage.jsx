import React, { useCallback, useContext, useEffect, useRef, useState } from 'react';
import RelatedAuction from '../components/RelatedAuction';
import BidHistory from '../components/BidHistory';
import { User, Phone, Mail } from 'lucide-react';
import { useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import axiosInstance from '../api/axiosInstance';
import { socket } from '../services/socket/socketconfig';
import DepositPopup from '../Popup/DepositePopup';
import Preloader from '../others/Preloader';
import { AuthContext } from '../context/AuthContext';
import parser from 'html-react-parser';
import { MessageToast } from '../components/Messagetoast';

const AuctionDetailPage = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { id } = useParams();
    const [searchParams] = useSearchParams();
    const newId = searchParams?.get("typeId");
    const auth = useContext(AuthContext);
    const user = auth?.user;
    const [depositstatus, setDepositstatus] = useState(false);
    const [DepositeAmount, setDepositeAmount] = useState(0);
    const [activeTab, setActiveTab] = useState('Description');
    const [productDetails, setProductDetails] = useState(null);
    const [auctionDetails, setAuctionDetails] = useState(null);
    const [selectedImage, setSelectedImage] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    // Amount chosen by the user; null means "show the next bid automatically"
    const [chosenAmount, setChosenAmount] = useState(null);
    const [currentBid, setCurrentBid] = useState(null); // null until loaded
    const [bidHistory, setBidHistory] = useState(null);
    const [historyFailed, setHistoryFailed] = useState(false);
    const [placingBid, setPlacingBid] = useState(false);
    const lastBidAt = useRef(0);
    const latestBidRequest = useRef(0);
    const [DipositeToggle, setDipositeToggle] = useState(false);
    const [follow, setFollow] = useState(false);
    const [descriptionData, setDescriptionData] = useState([]);
    const [timeLeft, setTimeLeft] = useState({ days: '00', hours: '00', minutes: '00', seconds: '00' });

    // 1. Fetch initial product details
    useEffect(() => {
        const fetchLiveAuctionsdetails = async () => {
            try {
                setLoading(true);
                setChosenAmount(null);
                setCurrentBid(null);
                setBidHistory(null);
                const response = await axiosInstance.get("/web-product-details", {
                    params: { product_id: id, auction_id: newId },
                });
                const responseData = response.data.data;
                const prod = responseData?.productDetails;
                const auc = responseData?.auctionDetails;
                const isfollow = responseData.productDetails.isFollow;

                setFollow(isfollow);
                setProductDetails(prod);
                setAuctionDetails(auc);

                if (prod?.productPhotos?.length > 0) setSelectedImage(prod.productPhotos[0]);
            } catch (err) {
                setError(err.message || 'Failed to fetch details');
            } finally {
                setLoading(false);
            }
        };

        if (id && newId) {
            fetchLiveAuctionsdetails();
        }
    }, [id, newId]);

    // Fetch current bid and bid history (history needs login)
    const isLoggedIn = Boolean(user);
    const loadBids = useCallback(async () => {
        if (!id || !newId) return;
        const requestId = ++latestBidRequest.current;
        const params = { auctionId: newId, productId: id };

        const [bidResult, historyResult] = await Promise.allSettled([
            axiosInstance.get("/current-bid", { params }),
            isLoggedIn ? axiosInstance.get("/history", { params }) : null,
        ]);
        // A newer request (or another product) has replaced this one
        if (requestId !== latestBidRequest.current) return;

        if (bidResult.status === 'fulfilled') {
            setCurrentBid(Number(bidResult.value.data?.data?.currentBid) || 0);
        } else {
            console.error("Bid fetch error:", bidResult.reason);
        }

        if (!isLoggedIn) return;
        const history = historyResult.value?.data?.data;
        if (Array.isArray(history)) setBidHistory(history);
        setHistoryFailed(!Array.isArray(history));
    }, [id, newId, isLoggedIn]);

    useEffect(() => {
        const start = async () => { await loadBids(); };
        start();
    }, [loadBids]);

    // 2. Room Join & Listeners (Socket dependency issue fixed)
    useEffect(() => {
        if (!id || !newId) return;

        const joinAuctionRoom = () => {
            socket.emit('joinBidRoom', { auctionId: newId, productId: id });
            console.log(`[Socket] Joining room`);
        };

        // Bids may have been missed while the connection was down
        const handleConnect = () => {
            joinAuctionRoom();
            loadBids();
        };

        if (socket.connected) {
            joinAuctionRoom();
        }

        socket.on('connect', handleConnect);

        // The message does not say which product it is for, so ask the server
        const handleNewBid = () => loadBids();

        // Optional listener if backend updates auction status via socket
        const handleStatusUpdate = (payload) => {
            if (payload?.auctionStatus && auctionDetails) {
                setAuctionDetails(prev => ({ ...prev, auctionStatus: payload.auctionStatus }));
            }
        };

        socket.on('newBid', handleNewBid);
        socket.on('auctionStatusUpdate', handleStatusUpdate);

        return () => {
            socket.off('connect', handleConnect);
            socket.off('newBid', handleNewBid);
            socket.off('auctionStatusUpdate', handleStatusUpdate);
        };
    }, [id, newId, auctionDetails, loadBids]);

    // 3. Profile details call 
    useEffect(() => {
        const fetchGlobalProfile = async () => {
            try {
                const response = await axiosInstance.get('/profile-details');
                const result = response.data;

                if (result.code === 200 && result.data?.formattedProfile) {
                    setDepositstatus(result.data.formattedProfile.depositPaid);
                }
            } catch (err) {
                console.error("profile deposit status fetch error:", err);
            }
        };

        fetchGlobalProfile();
    }, []);

    // 4. Dynamic Live/Upcoming Countdown Timer
    useEffect(() => {
        if (!auctionDetails?.startDate || !auctionDetails?.endDate) return;

        const calculateTimeLeft = () => {
            const now = Date.now();

            // Count down to startDate if upcoming, otherwise count down to endDate
            const targetTime = auctionDetails.auctionStatus?.toLowerCase() === 'upcoming'
                ? new Date(auctionDetails.startDate).getTime()
                : new Date(auctionDetails.endDate).getTime();

            const difference = targetTime - now;

            if (difference <= 0) {
                return { days: '00', hours: '00', minutes: '00', seconds: '00' };
            }

            const days = Math.floor(difference / (1000 * 60 * 60 * 24));
            const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((difference % (1000 * 60)) / 1000);

            return {
                days: String(days).padStart(2, '0'),
                hours: String(hours).padStart(2, '0'),
                minutes: String(minutes).padStart(2, '0'),
                seconds: String(seconds).padStart(2, '0')
            };
        };

        // Set initial value immediately
        setTimeLeft(calculateTimeLeft());

        const interval = setInterval(() => {
            const updatedTime = calculateTimeLeft();
            setTimeLeft(updatedTime);

            if (updatedTime.days === '00' && updatedTime.hours === '00' && updatedTime.minutes === '00' && updatedTime.seconds === '00') {
                clearInterval(interval);
            }
        }, 1000);

        return () => clearInterval(interval);
    }, [auctionDetails?.startDate, auctionDetails?.endDate, auctionDetails?.auctionStatus]);

    useEffect(() => {
        const fetchdetails = async () => {
            try {
                setLoading(true);
                const response = await axiosInstance.get("/deposit-details");
                setDepositeAmount(response.data.data.depositAmount);
            } catch (err) {
                setError(err.message || 'Failed to fetch details');
            }
        };

        fetchdetails();
    }, []);

    const handleDepositToggle = () => {
        if (user) {
            setDipositeToggle((prevStatus) => !prevStatus);
        } else {
            navigate('/login', { state: { from: location } });
        }
    };

    const step = Number(productDetails?.stepBid) || 1000;
    const reservePrice = Number(productDetails?.reservePrice) || 0;
    // Same rule as the server: current bid + step, or the reserve price if there are no bids
    const nextBid = currentBid > 0 ? currentBid + step : reservePrice;
    const bidAmount = chosenAmount ?? nextBid;
    const quickAmounts = currentBid !== null && nextBid > 0
        ? [nextBid, nextBid + step, nextBid + step * 2]
        : [];

    const handlePlacedbid = async () => {
        if (user) {
            // The next amount fills in right after a bid, so a double click must not place a second bid
            if (placingBid || Date.now() - lastBidAt.current < 2000) return;
            if (currentBid !== null && bidAmount < nextBid) {
                MessageToast('error', `Bid must be at least ₹${nextBid.toLocaleString('en-IN')}`);
                return;
            }
            setPlacingBid(true);
            try {
                const payload = {
                    auctionId: newId,
                    sellerId: productDetails?.sellerId?._id,
                    productId: id,
                    bidAmount: String(bidAmount)
                };

                const res = await axiosInstance.post('/place-bid', payload);
                // alert("Biding successfull");

                lastBidAt.current = Date.now();
                setChosenAmount(null);
                MessageToast('success', 'Biding successfull')
                console.log('Bid placed successfully:', res.data);
            } catch (error) {
                const errorMessage = error.response?.data?.message || '';
                console.error('Error placing bid:', errorMessage);
                // alert(`Failed to place bid: ${errorMessage}`);
                MessageToast('error', `${errorMessage}`)
            } finally {
                setPlacingBid(false);
                loadBids();
            }
        } else {
            navigate('/login', { state: { from: location } });
        }
    };

    const handlefollow = async () => {
        if (user) {
            try {
                const payload = { productId: id, auctionId: newId };
                const res = await axiosInstance.post('/follow', payload);

                if (res.data.code == 200) {
                    setFollow((prev) => !prev);
                    // alert('Product followed successfully!'); // Success alert
                    MessageToast('success','Product followed successfully!');
                } else {
                    //alert(res.data.message || 'Failed to follow product.'); // Handle unexpected server responses
                     
                    MessageToast('error',res.data.message || 'Failed to follow product.')
                }

                console.log('product Followed successfully:', res.data.data);
            } catch (error) {
                console.error('Error product Followed:', error);
               // alert('An error occurred while trying to follow the product. Please try again.'); // Error alert
                MessageToast('error','An error occurred while trying to follow the product. Please try again.')
            }
        } else {
            navigate('/login', { state: { from: location } });
        }
    };




    // 3. Profile details call 
    useEffect(() => {
        const fetchdescription = async () => {
            try {
                const response = await axiosInstance.get('/list-detail');
                const result = response.data.data;
                setDescriptionData(result);
            } catch (err) {
                console.error("description  fetch error:", err);
            }
        };

        fetchdescription();
    }, []);


    const handleIncrement = () => setChosenAmount(bidAmount + step);
    const handleDecrement = () => setChosenAmount(Math.max(0, bidAmount - step));

    if (loading) return <Preloader />;
    if (error) return <div className="p-10 text-center text-red-500">Error: {error}</div>;
    if (!productDetails) return <div className="p-10 text-center">No product details found.</div>;

    const productData = {
        title: productDetails.productName,
        caseNo: `ID: ${productDetails._id}`,
        estimate: productDetails.estimatePrice,
        reserve: productDetails.reservePrice,
        current: currentBid ?? 0,
        productDescription: productDetails.productDescription,
        endingOn: auctionDetails?.endDate ? new Date(auctionDetails.endDate).toLocaleString() : 'N/A',
        productPhotos: productDetails.productPhotos || [],
        auctionStatus: auctionDetails?.auctionStatus || '',
        isfollow: auctionDetails?.isfollow,
        seller: {
            name: productDetails.sellerId?.sellerName?.trim() || 'N/A',
            phone: productDetails.sellerId?.sellerMobile || 'N/A',
            email: productDetails.sellerId?.sellerEmail || 'N/A',
            sellerPhoto: productDetails.sellerId?.sellerPhoto || ''
        }
    };

    const tabs = ['Description', 'What Will The Transport Cost?', 'Purchasing Info', 'Contact Info'];

    return (
        <>
            <div className="max-w-7xl mx-auto px-6 py-12 text-gray-900">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-16">
                    <div>
                        <div className="relative rounded-lg overflow-hidden mb-6 bg-[#F9F9F9] border border-gray-100">
                            <img
                                src={selectedImage || productData.productPhotos[0]}
                                alt="Main Product"
                                className="w-full h-auto object-cover max-h-[400px]"
                            />

                            {productData.auctionStatus.toLowerCase() !== "past" ? (
                                <div className="absolute top-5 left-5 flex gap-1.5 rounded-3xl bg-white/95">
                                    {[
                                        { val: timeLeft.days, label: 'Days' },
                                        { val: timeLeft.hours, label: 'Hours' },
                                        { val: timeLeft.minutes, label: 'Mint' },
                                        { val: timeLeft.seconds, label: 'Sec' }
                                    ].map((item, idx) => (
                                        <div key={idx} className="backdrop-blur-sm px-3 py-1.5 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center min-w-[50px]">
                                            <span className="text-[13px] font-bold leading-tight">{item.val}</span>
                                            <span className="text-[9px] text-gray-400 font-medium uppercase tracking-tighter">{item.label}</span>
                                        </div>
                                    ))}
                                </div>
                            ) : ''}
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

                    <div className="w-full flex flex-col justify-start pt-2">
                        <h1 className="text-3xl font-bold mb-5 tracking-tight text-[#111]">{productData.title}</h1>

                        {(() => {
                            const status = productData.auctionStatus.toLowerCase();

                            if (status === "upcoming") {
                                return (
                                    <>
                                        <div className="flex gap-12">
                                            <div className="mb-8">
                                                <span className="text-[13px] text-gray-400 font-medium block mb-1">Estimate Bid</span>
                                                <span className="text-3xl font-bold text-[#111]">₹{productData.estimate}</span>
                                            </div>
                                        </div>

                                        <div className="mb-10">
                                            <p className="text-[15px] text-[#111]">
                                                <span className="font-bold">Starts On:</span> {auctionDetails?.startDate ? new Date(auctionDetails.startDate).toLocaleString() : 'N/A'}
                                            </p>
                                        </div>
                                        <div>
                                            <button
                                                onClick={handlefollow}
                                                className="w-[70%] bg-[#070707] text-white py-4 rounded-md font-bold hover:bg-black transition-all mb-8 text-sm tracking-widest">
                                                {!follow ? 'Follow' : 'UnFollow'}
                                            </button>
                                        </div>
                                    </>
                                );
                            }

                            if (status === "live") {
                                return (
                                    <>
                                        <div className="flex flex-wrap gap-x-8 sm:gap-x-24">
                                            <div className="mb-8">
                                                <span className="text-[13px] text-gray-400 font-medium block mb-1">Reserve Bid</span>
                                                <span className="text-3xl font-bold text-[#111]">₹{productData.reserve}</span>
                                            </div>
                                            <div className="mb-8">
                                                <span className="text-[13px] text-gray-400 font-medium block mb-1">Current Bid</span>
                                                <span className="text-3xl font-bold text-red-600">₹{productData.current}</span>
                                            </div>
                                            <div className="mb-8">
                                                <span className="text-[13px] text-gray-400 font-medium block mb-1">Estimate Bid</span>
                                                <span className="text-3xl font-bold text-[#111]">₹{productData.estimate}</span>
                                            </div>
                                        </div>

                                        <div className="mb-10">
                                            <p className="text-[15px] text-[#111]">
                                                <span className="font-bold">Ending On:</span> {productData.endingOn}
                                            </p>
                                        </div>

                                        <div className="w-full max-w-md sm:max-w-xl mb-8">
                                            <label className="block text-sm font-semibold underline decoration-1 underline-offset-4 text-black mb-3 cursor-pointer">
                                                Your Max Bid:
                                            </label>

                                            <div className="flex flex-wrap sm:flex-nowrap items-center gap-2">
                                                <button
                                                    onClick={handleDecrement}
                                                    className="w-12 h-12 flex items-center justify-center bg-[#F5F5F5] text-black text-xl font-medium rounded hover:bg-[#EAEAEA] transition-colors shrink-0"
                                                >
                                                    &minus;
                                                </button>

                                                <input
                                                    type="number"
                                                    value={bidAmount}
                                                    onChange={(e) => setChosenAmount(Math.max(0, Number(e.target.value)))}
                                                    className="w-24 sm:w-36 h-12 text-center border border-[#EAEAEA] text-black text-lg font-extrabold focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none shrink-0"
                                                />

                                                <button
                                                    onClick={handleIncrement}
                                                    className="w-12 h-12 flex items-center justify-center bg-[#F5F5F5] text-black text-xl font-medium rounded hover:bg-[#EAEAEA] transition-colors shrink-0"
                                                >
                                                    +
                                                </button>

                                                {depositstatus ? (
                                                    <button
                                                        onClick={handlePlacedbid}
                                                        disabled={placingBid}
                                                        className="disabled:opacity-60 flex-1 min-w-[100px] h-12 bg-black text-white font-semibold rounded text-sm tracking-wide hover:bg-[#1a1a1a] transition-colors sm:ml-1"
                                                    >
                                                        Bid Now
                                                    </button>
                                                ) : (
                                                    <>
                                                        <button
                                                            onClick={handleDepositToggle}
                                                            className="flex-1 min-w-[100px] h-12 bg-black text-white font-semibold rounded text-sm tracking-wide hover:bg-[#1a1a1a] transition-colors sm:ml-1"
                                                        >
                                                            Pay Deposit
                                                        </button>

                                                        <DepositPopup
                                                            DepositeAmount={DepositeAmount}
                                                            setDepositstatus={setDepositstatus}
                                                            isOpen={DipositeToggle}
                                                            onClose={handleDepositToggle}
                                                        />
                                                    </>
                                                )}
                                            </div>

                                            {quickAmounts.length > 0 && (
                                                <div className="mt-3 grid grid-cols-3 gap-2">
                                                    {quickAmounts.map((amount) => (
                                                        <button
                                                            key={amount}
                                                            type="button"
                                                            onClick={() => setChosenAmount(amount)}
                                                            className={`h-10 rounded-lg text-sm font-bold transition-colors ${amount === bidAmount ? 'bg-black text-white' : 'bg-[#FFDDD7] text-black hover:bg-[#FFCDC4]'}`}
                                                        >
                                                            ₹{amount.toLocaleString('en-IN')}
                                                        </button>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    </>
                                );
                            }

                            if (status === "past") {
                                return (
                                    <>
                                        <div className="flex gap-12">
                                            <div className="mb-8">
                                                <span className="text-[13px] text-gray-400 font-medium block mb-1">Starting Bid</span>
                                                <span className="text-3xl font-bold text-[#111]">₹{productData.reserve}</span>
                                            </div>
                                            <div className="mb-8">
                                                <span className="text-[13px] text-gray-400 font-medium block mb-1">Sold For</span>
                                                <span className="text-3xl font-bold text-[#111]">₹{productData.current}</span>
                                            </div>
                                        </div>

                                        <div className="mb-10">
                                            <p className="text-[15px] text-[#111]">
                                                <span className="font-bold">Auction Closed:</span> {productData.endingOn}
                                            </p>
                                        </div>
                                        <div>
                                            <button
                                                disabled
                                                className="w-[70%] bg-gray-200 text-gray-500 py-4 rounded-md font-bold text-sm tracking-widest cursor-not-allowed mb-8"
                                            >
                                                Auction Ended
                                            </button>
                                        </div>
                                    </>
                                );
                            }

                            return null;
                        })()}

                        {/* Seller Info */}
                        <div className="border-t border-gray-100 pt-6">
                            <h3 className="font-bold text-[15px] mb-5 pl-8 text-[#111]">Seller Info</h3>
                            <div className="flex items-center gap-5">
                                <div className="h-20 w-[4px] bg-gray-300 mx-0 shrink-0"></div>
                                <div className="w-20 h-20 rounded-lg overflow-hidden bg-gray-100 border border-gray-100 shrink-0">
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

                        {productData.auctionStatus && productData.auctionStatus.toLowerCase() !== 'upcoming' && (
                            <BidHistory
                                key={id}
                                history={bidHistory}
                                failed={historyFailed}
                                isLoggedIn={isLoggedIn}
                                onLogin={() => navigate('/login', { state: { from: location } })}
                                onRetry={loadBids}
                            />
                        )}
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
                                    className={`pb-4 text-[15px] font-bold transition-all relative whitespace-nowrap flex-shrink-0 ${activeTab === tab ? 'text-red-600' : 'text-gray-400 hover:text-gray-600'}`}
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
                            <div
                                className="text-[#666] text-[15px] leading-[1.7] max-w-5xl prose"

                            >
                                {parser(productData.productDescription || '')}
                            </div>
                        )}
                        {activeTab === 'What Will The Transport Cost?' && (
                            <div className="text-[#666] text-[15px]"> {parser(descriptionData.transportCost || '')}</div>
                        )}

                        {activeTab === 'Purchasing Info' && (
                            <div className="text-[#666] text-[15px]">{parser(descriptionData.purchaseInfo || '')}</div>
                        )}

                        {activeTab === 'Contact Info' && (
                            <div className="text-[#666] text-[15px]"> {parser(descriptionData.contactInfo || '')}</div>
                        )}
                    </div>
                </div>
            </div>

            <RelatedAuction auctionId={newId} productId={id} />
        </>
    );
};

export default AuctionDetailPage;