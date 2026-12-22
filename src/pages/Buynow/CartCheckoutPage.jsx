import React from 'react';
import { X, Edit2, Phone, Mail } from 'lucide-react';

const CartCheckoutPage = () => {
    const itemData = {
        title: "Waltham, pocket watch, hunter, 56.5 mm.",
        description: "14K gold, lever escapement, circa 1907. Weight 155 g.",
        shippingAddress: "285 CMT8, D.10, HCM city lorem ipsum lorem ipsum",
        billingAddressSame: true,
        image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=600"
    };

    const billingData = {
        houseCleaning: "Rs 1500",
        taxes: "Rs 1300",
        shippingCost: "Rs 98",
        totalAmount: "Rs 2898"
    };

    return (
        <div className="max-w-6xl mx-auto px-6 py-10  text-[#111]">
            <h1 className="text-xl font-bold mb-8">Your Bag</h1>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                
                {/* Left Side: Product & Addresses */}
                <div className="lg:col-span-8">
                    <div className="flex flex-col sm:flex-row gap-6 pb-8 border-b border-gray-200 relative">
                        
                        {/* Remove Item Icon */}
                        <button className="absolute top-0 right-0 text-gray-400 hover:text-gray-600 transition-colors">
                            <X size={18} />
                        </button>

                        {/* Product Image */}
                        <div className="w-full sm:w-48 h-48 rounded-sm overflow-hidden bg-gray-100 flex-shrink-0">
                            <img 
                                src={itemData.image} 
                                alt="Product" 
                                className="w-full h-full object-cover" 
                            />
                        </div>

                        {/* Details */}
                        <div className="flex-1 pr-6 space-y-4">
                            <div>
                                <h2 className="font-bold text-base text-gray-900 mb-1">{itemData.title}</h2>
                                <p className="text-xs text-gray-500 leading-relaxed max-w-md">
                                    {itemData.description}
                                </p>
                            </div>

                            {/* Shipping Address */}
                            <div className="relative pt-1">
                                <div className="flex items-center justify-between mb-1">
                                    <span className="font-bold text-xs text-gray-900">Shipping Address</span>
                                    <button className="text-gray-500 hover:text-gray-800 transition-colors">
                                        <Edit2 size={14} />
                                    </button>
                                </div>
                                <p className="text-xs text-gray-500 max-w-xs leading-tight">
                                    {itemData.shippingAddress}
                                </p>
                            </div>

                            {/* Billing Address */}
                            <div className="pt-1">
                                <span className="font-bold text-xs text-gray-900 block mb-1">Billing Address</span>
                                <div className="flex items-center justify-between">
                                    <span className="text-xs text-gray-500">Same as shipping address</span>
                                    <span className="w-2.5 h-2.5 rounded-full bg-red-600 inline-block"></span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Side: Order Summary & Support */}
                <div className="lg:col-span-4 space-y-8">
                    
                    {/* Billing Details Card */}
                    <div>
                        <h2 className="font-bold text-sm text-gray-900 mb-4">Billing Details</h2>
                        
                        <div className="space-y-3 text-xs text-gray-600 mb-4">
                            <div className="flex justify-between items-center">
                                <span>House Cleaning</span>
                                <span className="font-semibold text-gray-900">{billingData.houseCleaning}</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span>Taxes</span>
                                <span className="font-semibold text-gray-900">{billingData.taxes}</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span>Shipping Cost</span>
                                <span className="font-semibold text-gray-900">{billingData.shippingCost}</span>
                            </div>
                        </div>

                        <div className="border-t border-gray-200 pt-4 mb-6 flex justify-between items-center">
                            <span className="font-bold text-sm text-gray-900">Total Amount</span>
                            <span className="font-bold text-sm text-gray-900">{billingData.totalAmount}</span>
                        </div>

                        <button className="w-full bg-[#b80000] hover:bg-red-700 text-white font-semibold py-3 rounded-sm text-xs transition-colors">
                            Proceed To Payment
                        </button>
                    </div>

                    {/* Support Section */}
                    <div className="space-y-3 pt-2">
                        <h3 className="font-bold text-xs text-gray-900">Have any questions?</h3>
                        <p className="text-[11px] text-gray-400 leading-relaxed">
                            It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged.
                        </p>
                        
                        <div className="space-y-2 pt-1 text-xs text-gray-600">
                            <div className="flex items-center gap-2.5">
                                <Phone size={13} className="text-gray-400" />
                                <span>+44 09876543210</span>
                            </div>
                            <div className="flex items-center gap-2.5">
                                <Phone size={13} className="text-gray-400" />
                                <span>+44 09876543210</span>
                            </div>
                            <div className="flex items-center gap-2.5">
                                <Mail size={13} className="text-gray-400" />
                                <span>example123@gmail.com</span>
                            </div>
                        </div>
                    </div>

                </div>

            </div>
        </div>
    );
};

export default CartCheckoutPage;