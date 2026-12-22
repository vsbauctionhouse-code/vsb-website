import React, { useState, useEffect, useContext } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';

const Otp = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { verifyOtp } = useContext(AuthContext);

  const [otp, setOtp] = useState('');
  const [timer, setTimer] = useState(30);
  const [loading, setLoading] = useState(false);

  // Timer logic for Resend functionality
  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [timer]);

  // FIX: Include both pathname AND search (query parameters like ?categoryId=...)
  const fromPath = location.state?.from;
  const redirectPath = fromPath 
    ? `${fromPath.pathname}${fromPath.search || ''}` 
    : "/";

  const handleVerify = async (e) => {
    e.preventDefault();

    if (otp.length < 6) {
      alert("Please enter a valid 6-digit OTP");
      return;
    }

    setLoading(true);
    try {
      await verifyOtp(otp);
      // Success: Navigate back to original page with query params intact
      navigate(redirectPath, { replace: true });
    } catch (err) {
      console.error(err);
      alert("Verification Failed: " + (err.response?.data?.message || "Invalid OTP"));
    } finally {
      setLoading(false);
    }
  };

  const handleResend = () => {
    setTimer(30);
    console.log("Resending OTP...");
  };

  return (
    <div className="flex min-h-screen bg-white ">
      {/* Left Side: Verification Form */}
      <section className="w-full lg:w-1/2 flex flex-col justify-center items-center px-8 md:px-24">
        <div className="w-full max-w-md">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Verify Your Account</h1>
          <p className="text-gray-500 mb-10 leading-relaxed">
            Enter the 6-digit verification code sent to your registered email to continue securely.
          </p>

          <form onSubmit={handleVerify} className="space-y-8">
            {/* OTP Input Field */}
            <div>
              <div className="flex justify-between items-end mb-3">
                <label className="text-lg font-bold text-gray-900">Verify Otp</label>
                <div className="text-[10px] text-gray-500">
                  Didn't receive the code?{' '}
                  <button 
                    type="button"
                    onClick={handleResend}
                    disabled={timer > 0}
                    className={`font-bold ${timer > 0 ? 'text-gray-400' : 'text-red-600 hover:underline'}`}
                  >
                    Resend {timer > 0 && `in ${timer} seconds.`}
                  </button>
                </div>
              </div>
              <input
                type="text"
                maxLength="6"
                value={otp}
                onChange={(e) => {
                  const val = e.target.value;
                  if (!isNaN(val) && !val.includes(' ')) {
                    setOtp(val);
                  }
                }}
                placeholder="******"
                className="w-full px-4 py-4 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-100 transition-all text-center tracking-[1em] font-bold placeholder:tracking-normal placeholder:font-normal"
                required
              />
            </div>

            {/* Login Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#0a0a0a] text-white py-4 rounded-lg font-bold text-lg hover:bg-gray-800 transition-colors shadow-xl disabled:bg-gray-400"
            >
              {loading ? "Verifying..." : "Login"}
            </button>
          </form>

          {/* Footer Link */}
          <p className="text-center mt-32 text-sm text-gray-600">
            Don't have an account?{' '}
            <a href="/register" className="text-red-600 font-bold hover:underline">
              Sign Up
            </a>
          </p>
        </div>
      </section>

      {/* Right Side: Image Section */}
      <section className="hidden lg:block lg:w-1/2 relative">
        <img
          src="/heroimg.jpg"
          alt="Decorative Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40"></div>
      </section>
    </div>
  );
};

export default Otp;