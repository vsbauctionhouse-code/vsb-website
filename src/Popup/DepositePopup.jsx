import React, { useEffect, useState } from 'react';
import {
  ShieldCheck,
  Lock,
  CheckCircle2,
  X,
  RefreshCw,
  Info
} from 'lucide-react';
import axiosInstance from '../api/axiosInstance';

// Helper function to load Razorpay script
const loadRazorpayScript = () => {
  return new Promise((resolve) => {
    if (window.Razorpay) {
      resolve(true);
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

const DepositPopup = ({ isOpen, onClose, onDepositSuccess, DepositeAmount, setDepositstatus }) => {
  const [amount, setAmount] = useState(DepositeAmount);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleDeposit = async (e) => {
    e.preventDefault();
    setError('');

    const numericAmount = parseFloat(amount);
    if (!numericAmount || numericAmount <= 0) {
      setError('Please enter a valid deposit amount.');
      return;
    }

    setIsProcessing(true);

    try {
      // 1. Load Razorpay SDK Script
      const isLoaded = await loadRazorpayScript();
      if (!isLoaded) {
        setError('Failed to load Razorpay SDK. Please check your internet connection.');
        setIsProcessing(false);
        return;
      }

      // 2. Call backend to create Razorpay Order
      const response = await axiosInstance.post('/create-order-deposit', {
        amount: numericAmount,
        paymentType: 'DEPOSIT',
      });

      const orderId = response.data?.data?.paymentOrderId;
      const key = response.data?.data?.key;
      const payAmount = response.data?.data?.amount;

      if (!orderId || !key) {
        setError('Invalid response from server. Missing order ID or API Key.');
        setIsProcessing(false);
        return;
      }

      // 3. Configure Razorpay Popup Options
      const options = {
        key: key,
        amount: payAmount, // Amount in paise/subunits from backend
        currency: 'INR',
        name: 'Deposit Payment',
        description: 'Security Deposit',
        order_id: orderId,
        handler: function (paymentResponse) {
          // Payment Success Callback
          setIsProcessing(false);

          // Set deposit status to true on successful payment
          if (setDepositstatus) {
            setDepositstatus(true);
          }

          if (onDepositSuccess) {
            onDepositSuccess({
              ...response.data,
              razorpayPaymentId: paymentResponse.razorpay_payment_id,
              razorpayOrderId: paymentResponse.razorpay_order_id,
              razorpaySignature: paymentResponse.razorpay_signature,
            });
          }
          onClose();
        },
        modal: {
          ondismiss: function () {
            setIsProcessing(false);
          },
        },
        theme: {
          color: '#4F46E5', // Indigo color matching your theme
        },
      };

      // 4. Open Razorpay Modal
      const rzp = new window.Razorpay(options);
      rzp.on('payment.failed', function (response) {
        setError(response.error.description || 'Payment failed.');
        setIsProcessing(false);
      });
      rzp.open();

    } catch (err) {
      const errorMessage =
        err.response?.data?.message || err.message || 'Something went wrong. Please try again.';
      setError(errorMessage);
      setIsProcessing(false);
    }
  };

  const handleClose = () => {
    setError('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-md p-3 sm:p-4 overflow-y-auto animate-fadeIn">
      {/* Modal Container: Height controlled for desktop via md:max-h-[80vh] */}
      <div className="relative w-full max-w-lg md:max-w-xl rounded-2xl md:rounded-3xl mt-24 bg-white shadow-2xl border border-slate-100 transition-all my-auto overflow-hidden flex flex-col max-h-[90vh] md:max-h-[80vh]">

        {/* Top Header */}
        <div className="flex items-center justify-between px-5 sm:px-6 py-3.5 sm:py-4 border-b border-slate-100 bg-white sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-indigo-50 rounded-xl">
              <ShieldCheck className="w-5 h-5 text-indigo-600" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900 leading-tight">
                Security Deposit Required
              </h3>
              <p className="text-xs text-slate-500 font-medium">100% Secure & Refundable</p>
            </div>
          </div>
          <button
            onClick={handleClose}
            className="rounded-full p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors focus:outline-none focus:ring-2 focus:ring-slate-200"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content Body */}
        <div className="p-4 sm:p-5 md:p-6 space-y-3.5 md:space-y-4 overflow-y-auto scrollbar-none">

          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Please complete the security deposit process to proceed with your request.
          </p>

          {/* Deposit Highlight Box */}
          <div className="bg-rose-600 text-white p-3.5 sm:p-4 rounded-2xl relative overflow-hidden">
            <div className="flex items-center justify-between border-b border-white/20 pb-2 mb-2">
              <span className="text-[11px] sm:text-xs uppercase tracking-wider font-semibold text-rose-100">
                Deposit Amount
              </span>
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold bg-white/20 text-white backdrop-blur-sm">
                Refundable
              </span>
            </div>

            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight mb-2">
              ₹ {amount || '0'} <span className="text-xs font-normal text-rose-100">(INR)</span>
            </h2>

            <ul className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-rose-50">
              <li className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0 text-rose-200" />
                <span>Instant verification</span>
              </li>
              <li className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0 text-rose-200" />
                <span>Zero hidden charges</span>
              </li>
              <li className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0 text-rose-200" />
                <span>Automatic reversal</span>
              </li>
            </ul>
          </div>

          {/* Form Section */}
          <form id="deposit-form" onSubmit={handleDeposit} className="space-y-3 pt-1">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Deposit Amount
              </label>
              <div className="relative rounded-xl shadow-sm">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 font-bold text-slate-500 text-sm">
                  ₹
                </span>
                <input
                  type="number"
                  min="1"
                  step="any"
                  placeholder="0.00"
                  value={amount}
                  readOnly
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 pl-8 pr-4 py-2.5 text-slate-900 font-semibold placeholder:text-slate-400 text-sm focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 transition-all bg-slate-50/50 hover:bg-white"
                />
              </div>
              {error && (
                <p className="mt-1.5 text-xs text-rose-500 font-medium flex items-center gap-1">
                  <Info className="w-3.5 h-3.5" />
                  {error}
                </p>
              )}
            </div>
          </form>
        </div>

        {/* Footer Actions */}
        <div className="px-5 sm:px-6 py-3 md:py-3.5 bg-slate-50 border-t border-slate-100 flex flex-col-reverse sm:flex-row items-center justify-end gap-2.5 sticky bottom-0 z-10">
          <button
            type="submit"
            form="deposit-form"
            disabled={isProcessing}
            className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-2 text-xs sm:text-sm font-semibold text-white shadow-md shadow-indigo-600/25 hover:bg-indigo-700 active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isProcessing ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Processing...</span>
              </>
            ) : (
              <>
                <Lock className="w-4 h-4" />
                <span>Confirm Deposit</span>
              </>
            )}
          </button>
        </div>

      </div>
    </div>
  );
};

export default DepositPopup;