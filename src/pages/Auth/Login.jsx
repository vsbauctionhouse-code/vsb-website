import React, { useState, useEffect, useContext } from 'react'; 
import { useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext'; 

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { loginUser, token } = useContext(AuthContext);

  const [formData, setFormData] = useState({
    email: ''
  });
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const activeToken = token || localStorage.getItem('token');

    if (activeToken) {
      navigate('/', { replace: true });
    }

    const savedEmail = sessionStorage.getItem('pendingEmail');
    if (savedEmail) {
      setFormData({ email: savedEmail });
    }
  }, [token, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      await loginUser(formData);
      
      // FIX: Pass the 'from' state safely to the OTP route so query params aren't lost
      navigate('/otp', { 
        state: { 
          from: location.state?.from || { pathname: '/', search: '' } 
        } 
      });
    } catch (error) {
      console.error("Login failed:", error);
      alert("Login failed: " + (error.response?.data?.message || "Something went wrong"));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-white ">
      {/* Left Side: Form Section */}
      <section className="w-full lg:w-1/2 flex flex-col justify-center items-center px-8 md:px-24">
        <div className="w-full max-w-md">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Welcome back!</h1>
          <p className="text-gray-500 mb-10">Enter your Credentials to access your account</p>

          <form onSubmit={handleLogin} className="space-y-8">
            {/* Email Field */}
            <div>
              <label className="block text-sm font-bold text-gray-900 mb-3">Email Address</label>
              <input
                type="email"
                name="email"
                value={formData.email} 
                onChange={handleChange} 
                placeholder="johndoe@gmail.com"
                className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-100 transition-all"
                required
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className={`w-full py-4 rounded-lg font-bold text-lg transition-all shadow-lg flex justify-center items-center ${
                isLoading ? 'bg-gray-400 cursor-not-allowed' : 'bg-[#0a0a0a] hover:bg-gray-800 text-white'
              }`}
            >
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Sending...
                </span>
              ) : (
                "Send Otp"
              )}
            </button>
          </form>

          <p className="text-center mt-32 text-sm text-gray-600">
            Don't have an account?{' '}
            <a href="/register" className="text-red-600 font-bold hover:underline">
              Sign Up
            </a>
          </p>
        </div>
      </section>

      {/* Right Side Image (Hidden on mobile) */}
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

export default Login;