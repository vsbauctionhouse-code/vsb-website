import React, { useState, useEffect, useCallback } from "react";
import {
  X,
  Edit2,
  Phone,
  Mail,
  Loader2,
  ChevronDown,
  Plus,
} from "lucide-react";
import axiosInstance from "../api/axiosInstance";
import { useNavigate } from "react-router-dom";
import AddAddressModal from "../components/AddAddressModal ";
import Addaddresspopup from "../components/Addaddresspopup";


const BillingDetails = ({ onDepositSuccess, onClose }) => {
  const navigate = useNavigate();

  const [cartItems, setCartItems] = useState([]);
  const [addressList, setAddressList] = useState([]);
  const [billingAddress, setBillingAddress] = useState(null);
  const [selectedAddressId, setSelectedAddressId] = useState("");
  const [loading, setLoading] = useState(true);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);

  // --------------------------------------------------
  // Razorpay Script
  // --------------------------------------------------
  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      if (window.Razorpay) {
        resolve(true);
        return;
      }

      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";

      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);

      document.body.appendChild(script);
    });
  };

  // --------------------------------------------------
  // Get Cart Items From LocalStorage
  // --------------------------------------------------
  useEffect(() => {
    const storedData = localStorage.getItem("BuyNow");

    if (storedData) {
      try {
        const parsedData = JSON.parse(storedData);

        setCartItems(
          Array.isArray(parsedData) ? parsedData : [parsedData]
        );
      } catch (err) {
        console.error("LocalStorage data parse error:", err);
        setCartItems([]);
      }
    } else {
      setCartItems([]);
    }
  }, []);

  // --------------------------------------------------
  // Check Whether Address Is Required
  //
  // pickup   -> false
  // delivery -> true
  // both     -> true
  // --------------------------------------------------
  const requiresAddress = cartItems.some((item) => {
    const option = item.deliveryOption?.toLowerCase()?.trim();

    return option === "delivery" || option === "both";
  });

  // --------------------------------------------------
  // Fetch Addresses (reusable: initial load + after add)
  // `preferId` lets us auto-select a freshly added address
  // --------------------------------------------------
  const fetchLiveAddress = useCallback(
    async (preferNewest = false) => {
      if (!requiresAddress) {
        setAddressList([]);
        setBillingAddress(null);
        setSelectedAddressId("");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);

        const response = await axiosInstance.get("/user-address");
        const raw = response?.data?.data;

        // API shape: { billingAddress: {...}, addresses: [...] }
        const data = Array.isArray(raw?.addresses) ? raw.addresses : [];

        setAddressList(data);
        setBillingAddress(raw?.billingAddress || null);

        if (data.length > 0) {
          const primary = data.find((addr) => addr.isPrimary);

          if (preferNewest) {
            // newly added address is assumed to be last in the list
            setSelectedAddressId(data[data.length - 1]._id);
          } else {
            setSelectedAddressId(primary ? primary._id : data[0]._id);
          }
        } else if (raw?.billingAddress?._id) {
          // No shipping addresses, but billing address exists -> select it
          setSelectedAddressId(raw.billingAddress._id);
        } else {
          setSelectedAddressId("");
        }
      } catch (err) {
        setAddressList([]);
        setBillingAddress(null);
        setError(
          err.response?.data?.message ||
            err.message ||
            "Address fetch error."
        );
      } finally {
        setLoading(false);
      }
    },
    [requiresAddress]
  );

  useEffect(() => {
    fetchLiveAddress();
  }, [fetchLiveAddress]);

  // --------------------------------------------------
  // All Addresses (shipping list + billing address)
  // Billing address is added only if it is not already in the list
  // --------------------------------------------------
  const allAddresses = (() => {
    const list = Array.isArray(addressList) ? [...addressList] : [];

    if (
      billingAddress &&
      billingAddress._id &&
      !list.some((a) => a._id === billingAddress._id)
    ) {
      list.push({ ...billingAddress, isBilling: true });
    }

    return list;
  })();

  // --------------------------------------------------
  // Selected Address
  // --------------------------------------------------
  const selectedAddress = allAddresses.find(
    (item) => item._id === selectedAddressId
  );

  // --------------------------------------------------
  // Remove Item
  // --------------------------------------------------
  const removeItem = (indexToRemove) => {
    const updatedItems = cartItems.filter(
      (_, index) => index !== indexToRemove
    );

    setCartItems(updatedItems);

    localStorage.setItem("BuyNow", JSON.stringify(updatedItems));
  };

  // --------------------------------------------------
  // Calculate Subtotal
  // --------------------------------------------------
  const calculateSubtotal = () => {
    return cartItems.reduce((acc, item) => {
      const numericPrice =
        Number(String(item.prize || "").replace(/[^0-9]/g, "")) || 0;

      return acc + numericPrice;
    }, 0);
  };

  const subtotal = calculateSubtotal();

  const taxes = subtotal > 0 ? 1300 : 0;

  const totalAmount = subtotal + taxes;

  // --------------------------------------------------
  // Payment
  // --------------------------------------------------
  const handlepayment = async (e) => {
    e.preventDefault();

    setError("");

    // Cart empty
    if (cartItems.length === 0) {
      setError("Your bag is empty.");
      return;
    }

    // Delivery / both but no saved address -> open Add Address popup
    if (requiresAddress && allAddresses.length === 0) {
      setShowAddModal(true);
      return;
    }

    // Address exists but none selected
    if (requiresAddress && !selectedAddressId) {
      alert("Please select a shipping address before proceeding.");
      return;
    }

    setIsProcessing(true);

    try {
      // Load Razorpay
      const isLoaded = await loadRazorpayScript();

      if (!isLoaded) {
        setError(
          "Failed to load Razorpay SDK. Please check your internet connection."
        );

        setIsProcessing(false);
        return;
      }

      // --------------------------------------------------
      // Prepare API Payload
      // --------------------------------------------------
      const payload = {
        productId: cartItems.map((item) => item.id || item._id),

        deliveryType: cartItems[0]?.deliveryOption || "",
      };

      // Send addressId ONLY when delivery/both
      if (requiresAddress) {
        payload.addressId = selectedAddressId;

        // Uncomment if your backend also expects the billing address id:
        // payload.billingAddressId = billingAddress?._id;
      }

      console.log("Purchase Payload:", payload);

      // --------------------------------------------------
      // Create Razorpay Order
      // --------------------------------------------------
      const response = await axiosInstance.post(
        "/purchase-buy-now",
        payload
      );

      const orderId = response.data?.data?.orderId;

      const key = response.data?.data?.key;

      const payAmount = response.data?.data?.amount;

      if (!orderId || !key) {
        setError(
          "Invalid response from server. Missing order ID or API Key."
        );

        setIsProcessing(false);
        return;
      }

      // --------------------------------------------------
      // Razorpay Options
      // --------------------------------------------------
      const options = {
        key: key,

        amount: payAmount,

        currency: "INR",

        name: "Secure Order Payment",

        description: "Purchase Payment",

        order_id: orderId,

        handler: function (paymentResponse) {
          setIsProcessing(false);

          // Clear BuyNow
          localStorage.removeItem("BuyNow");

          // Clear cart state
          setCartItems([]);

          // Success callback
          if (typeof onDepositSuccess === "function") {
            onDepositSuccess({
              ...response.data,

              razorpayPaymentId: paymentResponse.razorpay_payment_id,

              razorpayOrderId: paymentResponse.razorpay_order_id,

              razorpaySignature: paymentResponse.razorpay_signature,
            });
          }

          // Close modal
          if (typeof onClose === "function") {
            onClose();
          }

          // Redirect
          window.location.href = "/";
        },

        modal: {
          ondismiss: function () {
            setIsProcessing(false);
          },
        },

        theme: {
          color: "#B81D1D",
        },
      };

      // --------------------------------------------------
      // Open Razorpay
      // --------------------------------------------------
      const rzp = new window.Razorpay(options);

      rzp.on("payment.failed", function (response) {
        setError(response.error.description || "Payment failed.");

        setIsProcessing(false);
      });

      rzp.open();
    } catch (err) {
      const errorMessage =
        err.response?.data?.message ||
        err.message ||
        "Something went wrong. Please try again.";

      setError(errorMessage);

      setIsProcessing(false);
    }
  };

  // --------------------------------------------------
  // UI
  // --------------------------------------------------
  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-10 text-[#1A1A1A]">
      {/* Page Title */}
      <h1 className="text-xl md:text-2xl font-bold mb-6 md:mb-8">
        Your Bag
      </h1>

      {/* Error */}
      {error && (
        <div className="mb-6 p-3 bg-red-50 border border-red-200 text-red-600 text-xs rounded-sm">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        {/* =====================================================
            LEFT SIDE
        ====================================================== */}
        <div className="lg:col-span-7 xl:col-span-8 space-y-8">
          {/* ---------------------------------------------------
              Product List
          ---------------------------------------------------- */}
          <div className="space-y-6">
            {cartItems.length > 0 ? (
              cartItems.map((item, index) => (
                <div
                  key={index}
                  className="flex flex-col sm:flex-row gap-4 sm:gap-6 pb-6 border-b border-dashed border-gray-300 relative"
                >
                  {/* Remove Button */}
                  <button
                    type="button"
                    onClick={() => removeItem(index)}
                    aria-label="Remove item"
                    className="absolute right-0 top-0 text-gray-400 hover:text-black transition-colors p-1"
                  >
                    <X className="w-5 h-5" />
                  </button>

                  {/* Product Image */}
                  <div className="w-full sm:w-44 md:w-48 h-48 sm:h-44 md:h-48 flex-shrink-0 bg-gray-100 rounded-sm overflow-hidden">
                    <img
                      src={
                        item.productPhotos?.[0] ||
                        "https://via.placeholder.com/150"
                      }
                      alt={item.title || "Product Image"}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Product Details */}
                  <div className="flex-1 pr-6 space-y-2">
                    <h2 className="text-base md:text-lg font-bold leading-snug text-gray-900 uppercase">
                      {item.title || "Untitled Product"}
                    </h2>

                    {/* Specs */}
                    {item.specs && item.specs.trim() !== "" && (
                      <p className="text-xs md:text-sm text-gray-500 max-w-md leading-relaxed">
                        {item.specs}
                      </p>
                    )}

                    {/* Delivery Option */}
                    <div className="text-xs md:text-sm pt-1 space-y-1">
                      <p className="text-gray-600">
                        <span className="font-semibold text-gray-800">
                          Delivery Option:{" "}
                        </span>

                        <span className="capitalize">
                          {item.deliveryOption || "Standard"}
                        </span>
                      </p>

                      {/* Price */}
                      <p className="font-bold text-gray-900 text-sm md:text-base">
                        {item.prize || "Rs 0"}
                      </p>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-gray-500 text-sm italic py-4">
                Your bag is empty.
              </p>
            )}
          </div>

          {/* =====================================================
              ADDRESS SECTION

              pickup   -> HIDDEN
              delivery -> SHOW
              both     -> SHOW
          ====================================================== */}
          {requiresAddress && (
            <>
              {loading ? (
                <div className="flex items-center gap-2 text-xs text-gray-400 pt-1">
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />

                  <span>Loading addresses...</span>
                </div>
              ) : (
                <div className="p-4 bg-gray-50 rounded-sm border border-gray-200 grid grid-cols-1 sm:grid-cols-1 gap-4">
                  {/* ------------------------------------------------
                      Shipping Address
                  ------------------------------------------------- */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xs md:text-sm font-bold text-gray-900">
                        Shipping Address
                      </h3>

                      <div className="flex items-center gap-1">
                        {allAddresses.length > 0 && (
                          <button
                            type="button"
                            onClick={() => setShowAddModal(true)}
                            aria-label="Add new address"
                            className="text-gray-400 hover:text-black transition-colors p-0.5"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                            
                          </button>
                        )}

                        {/* <button
                          type="button"
                          onClick={() => navigate("/dashboard")}
                          aria-label="Edit address"
                          className="text-gray-400 hover:text-black transition-colors p-0.5"
                        >
                          <Plus className="w-4 h-4" />
                        </button> */}
                      </div>
                    </div>

                    {allAddresses.length > 0 ? (
                      <>
                        {/* Address Dropdown */}
                        <div className="relative">
                          <select
                            value={selectedAddressId}
                            onChange={(e) =>
                              setSelectedAddressId(e.target.value)
                            }
                            className="w-full text-xs bg-white border border-gray-300 rounded-sm px-2.5 py-1.5 pr-7 focus:outline-none focus:border-black appearance-none font-medium"
                          >
                            {allAddresses.map((addr) => (
                              <option key={addr._id} value={addr._id}>
                                {addr.addressType?.toUpperCase()} -{" "}
                                {addr.addressLine1} ({addr.pincode})
                                {addr.isBilling ? " " : ""}
                              </option>
                            ))}
                          </select>

                          <ChevronDown className="w-3.5 h-3.5 absolute right-2 top-2.5 text-gray-500 pointer-events-none" />
                        </div>

                        {/* Selected Address Details */}
                        {selectedAddress && (
                          <div className="pt-1 text-xs text-gray-500 space-y-0.5 leading-relaxed">
                            <p className="font-semibold text-gray-800 capitalize">
                              Type: {selectedAddress.addressType}
                            </p>

                            <p>
                              {selectedAddress.addressLine1}
                              {selectedAddress.addressLine2 &&
                                `, ${selectedAddress.addressLine2}`}
                            </p>

                            {selectedAddress.locality && (
                              <p>{selectedAddress.locality}</p>
                            )}

                            <p>Pincode: {selectedAddress.pincode}</p>
                          </div>
                        )}
                      </>
                    ) : (
                      <div className="space-y-2">
                        <p className="text-xs text-gray-500">
                          No saved addresses found.
                        </p>

                        <button
                          type="button"
                          onClick={() => setShowAddModal(true)}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-black px-3 py-1.5 rounded-sm hover:bg-neutral-800 transition-colors"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          Add Address
                        </button>
                      </div>
                    )}
                  </div>

                  {/* ------------------------------------------------
                      Billing Address
                  ------------------------------------------------- */}
                  {/* <div className="space-y-1 border-t sm:border-t-0 sm:border-l border-gray-200 pt-3 sm:pt-0 sm:pl-4">
                    <h3 className="text-xs md:text-sm font-bold text-gray-900">
                      Billing Address
                    </h3>

                    {billingAddress ? (
                      <div className="pt-1 text-xs text-gray-500 space-y-0.5 leading-relaxed">
                        <p className="font-semibold text-gray-800 capitalize">
                          Type: {billingAddress.addressType}
                        </p>

                        <p>
                          {billingAddress.addressLine1}
                          {billingAddress.addressLine2 &&
                            `, ${billingAddress.addressLine2}`}
                        </p>

                        {billingAddress.locality && (
                          <p>{billingAddress.locality}</p>
                        )}

                        <p>Pincode: {billingAddress.pincode}</p>
                      </div>
                    ) : (
                      <div className="flex justify-between items-center pt-1">
                        <p className="text-xs text-gray-500 italic">
                          Same as shipping address
                        </p>

                        <div className="w-2.5 h-2.5 bg-red-600 rounded-full flex-shrink-0" />
                      </div>
                    )}
                  </div> */}
                </div>
              )}
            </>
          )}
        </div>

        {/* =====================================================
            RIGHT SIDE - ORDER SUMMARY
        ====================================================== */}
        <div className="lg:col-span-5 xl:col-span-4 w-full bg-gray-50 p-5 rounded-sm border border-gray-200 h-fit">
          {/* Heading */}
          <h3 className="text-xs md:text-sm font-bold mb-4 text-gray-900 border-b border-gray-200 pb-2">
            Order Summary
          </h3>

          {/* Products */}
          <div className="space-y-3 text-xs md:text-sm font-medium mb-4">
            {cartItems.length > 0 &&
              cartItems.map((item, idx) => (
                <div
                  key={idx}
                  className="flex flex-row justify-between items-center"
                >
                  <span className="text-gray-500 truncate max-w-[180px]">
                    {item.title}
                  </span>

                  <span className="font-semibold text-gray-900">
                    {item.prize}
                  </span>
                </div>
              ))}

            {/* Taxes */}
            <div className="flex justify-between items-center pt-2 border-t border-gray-200">
              <span className="text-gray-500">Taxes & Fees</span>

              <span className="font-semibold text-gray-900">
                Rs {taxes}
              </span>
            </div>
          </div>

          {/* Total */}
          <div className="border-t border-dashed border-gray-300 pt-4 mb-6">
            <div className="flex justify-between items-center mb-5">
              <span className="font-bold text-xs md:text-sm text-gray-900">
                Total Amount
              </span>

              <span className="font-bold text-base md:text-lg text-red-600">
                Rs {totalAmount}
              </span>
            </div>

            {/* Payment Button */}
            <button
              type="button"
              onClick={handlepayment}
              disabled={isProcessing || cartItems.length === 0}
              className="w-full bg-[#B81D1D] text-white py-3 font-semibold text-xs md:text-sm rounded-sm hover:bg-red-800 transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {isProcessing && <Loader2 className="w-4 h-4 animate-spin" />}

              {isProcessing ? "Processing..." : "Proceed To Payment"}
            </button>
          </div>

          {/* =====================================================
              Contact Details
          ====================================================== */}
          <div className="space-y-3 pt-2 border-t border-gray-200">
            <h4 className="text-xs md:text-sm font-bold text-gray-900">
              Have any questions?
            </h4>

            <div className="space-y-2 text-xs text-gray-600 pt-1">
              {/* Phone */}
              <div className="flex items-center gap-2.5">
                <Phone className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />

                <span>+44 09876543210</span>
              </div>

              {/* Email */}
              <div className="flex items-center gap-2.5">
                <Mail className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />

                <span>example123@gmail.com</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* =====================================================
          ADD ADDRESS POPUP
          Opens on "Proceed" when no address exists.
          On success: refetch list (new address gets selected) + close.
      ====================================================== */}
      <Addaddresspopup
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onSuccess={() => fetchLiveAddress(true)}
      />
    </div>
  );
};

export default BillingDetails;