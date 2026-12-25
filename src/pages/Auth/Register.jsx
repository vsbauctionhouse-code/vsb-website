import React, { useState, useContext, useEffect } from 'react'; // Added useContext and useEffect
import { AuthContext } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Register = () => {
  const navigate = useNavigate();
  const { registerUser } = useContext(AuthContext);
  const [formData, setFormData] = useState({
    email: '',
    fullName: '',
  });
  

  useEffect(() => {
    const activeToken = localStorage.getItem('token');
    if (activeToken) {
      // User ko wapas bhejo agar wo already authenticated hai
      navigate('/', { replace: true });
    }
  }, [navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handlesubmit = async (e) => {
    e.preventDefault();
    try {
      await registerUser(formData);
      navigate('/otp');
    } catch (error) {
      if (error.response) {
        console.log("Server Error Response:", error.response.data);
        alert("Error: " + (error.response.data.message || "Invalid data sent"));
      }
    }
  };

  return (
    <div className="flex min-h-screen bg-white ">
      {/* Left Side: Form Section */}
      <section className="w-full lg:w-1/2 flex flex-col justify-center items-center px-8 md:px-24">
        <div className="w-full max-w-md">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Welcome !</h1>
          <p className="text-gray-500 mb-10">Enter your Credentials to access your account</p>

          {/* Added onSubmit handler here */}
          <form onSubmit={handlesubmit} className="space-y-6">
            {/* Email Field */}
            <div>
              <label className="block text-sm font-bold text-gray-900 mb-2">Email Address</label>
              <input
                type="email"
                name="email" // Added name attribute
                value={formData.email} // Connected to state
                onChange={handleChange} // Added onChange handler
                placeholder="Johndoe@gmail.com"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-200 transition-all"
                required
              />
            </div>

            {/* Name Field */}
            <div>
              <label className="block text-sm font-bold text-gray-900 mb-2">Full Name</label>
              <input
                type="text"
                name="fullName" // Added name attribute matching state key
                value={formData.fullName} // Connected to state
                onChange={handleChange} // Added onChange handler
                placeholder="John Doe"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-200 transition-all"
                required
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-[#0a0a0a] text-white py-4 rounded-lg font-bold text-lg hover:bg-gray-800 transition-colors mt-4"
            >
              Continue
            </button>
          </form>

          {/* Login Redirect */}
          <p className="text-center mt-10 text-sm text-gray-600">
            Already have an account?{' '}
            <a href="/login" className="text-red-600 font-bold hover:underline">
              Login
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
        {/* Dark Overlay to match your screenshot */}
        <div className="absolute inset-0 bg-black/50"></div>
      </section>
    </div>
  );
};

export default Register;