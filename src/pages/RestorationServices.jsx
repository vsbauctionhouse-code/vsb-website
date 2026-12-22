import React, { useState, useEffect, useContext } from 'react';
import { Upload, ChevronDown, Plus, Wrench, X } from 'lucide-react';
import axiosInstance from '../api/axiosInstance';
import { getData } from "country-list";
import { useLocation, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { MessageToast } from '../components/Messagetoast';

const RestorationServices = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [formData, setFormData] = useState({
    name: '',
    phoneNumber: '',
    email: '',
    categoryId: '',
    description: '',
    uploadPhotos: [], 
    photoPreviews: [], 
    typeOfService: '',
    itemLocation: '',
    acquiredFrom: ''
  });
  const [loading, setLoading] = useState(false);
  const [savedData, setSavedData] = useState([]);

  const [activeFaq, setActiveFaq] = useState(null);
  const [faqdata, setFaqdata] = useState([]);

  const auth = useContext(AuthContext);
  const user = auth?.user;

  useEffect(() => {
    const fetchFaq = async () => {
      try {
        const response = await axiosInstance.get('/faq');
        const result = response.data.data;
        setFaqdata(result);
      } catch (err) {
        console.log(err);
      }
    };

    fetchFaq();
  }, []);



  const fetchData = async () => {
    try {
      setLoading(true);
      const response = await axiosInstance.get('/category');
      if (response.data && response.data.code === 200) {
        const categories = response.data.data || [];
        setSavedData(categories);


      }
    } catch (err) {
      console.error("category data fetch failure:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);





  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files);
    const newPhotoUrls = files.map(file => URL.createObjectURL(file));

    setFormData(prev => ({
      ...prev,
      uploadPhotos: [...prev.uploadPhotos, ...files],
      photoPreviews: [...prev.photoPreviews, ...newPhotoUrls]
    }));
  };

  const removePhoto = (indexToRemove) => {
    setFormData(prev => ({
      ...prev,
      uploadPhotos: prev.uploadPhotos.filter((_, index) => index !== indexToRemove),
      photoPreviews: prev.photoPreviews.filter((_, index) => index !== indexToRemove)
    }));
  };

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (user) {
      try {
        // Create a FormData instance for multipart/form-data submission
        const data = new FormData();
        data.append('name', formData.name);
        data.append('phoneNumber', formData.phoneNumber);
        data.append('email', formData.email);
        data.append('categoryId', formData.categoryId);
        data.append('description', formData.description);
        data.append('typeOfService', formData.typeOfService);
        data.append('itemLocation', formData.itemLocation);
        data.append('acquiredFrom', formData.acquiredFrom);

        // Append each file under the field name expected by your backend (e.g., 'uploadPhotos')
        formData.uploadPhotos.forEach((file) => {
          data.append('uploadPhotos', file);
        });

        const response = await axiosInstance.post('/add-restoration', data, {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        });

        console.log('Server Response:', response.data);
        // alert('Form submitted successfully!');
        MessageToast('success','Form submitted successfully!')

        setFormData({
          name: '',
          phoneNumber: '',
          email: '',
          categoryId: '',
          description: '',
          uploadPhotos: [],
          photoPreviews: [],
          typeOfService: '',
          itemLocation: '',
          acquiredFrom: ''
        });
      } catch (error) {
        console.error('Error submitting form:', error);
        const errorMessage = error.response?.data?.message || 'Something went wrong. Please try again.';
        // alert(`Submission failed: ${errorMessage}`);
        MessageToast('error',`Submission failed: ${errorMessage}`);
      }
    } else {
      navigate('/login', { state: { from: location } });
    }
  };

  return (
    <div className="min-h-screen bg-white text-gray-800">

      {/* --- HERO SECTION --- */}
      <div
        className="relative h-[400px] bg-cover bg-center flex flex-col justify-center items-center text-center px-4"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url('https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?q=80&w=1200')`
        }}
      >
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
          Our Restoration Services
        </h1>
        {/* <p className="text-gray-300 max-w-2xl text-xs md:text-sm leading-relaxed">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </p> */}
      </div>

      {/* --- MAIN CONTENT SECTION --- */}
      <div className="max-w-6xl mx-auto px-4 py-16">

        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-3">
            Restore With <span className="text-red-500">VSB Auction House</span>
          </h2>
          {/* <p className="text-gray-400 text-xs max-w-xl mx-auto leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p> */}
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

          {/* LEFT: FORM SECTION */}
          <form onSubmit={handleSubmit} className="lg:col-span-6 space-y-5">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1">Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                placeholder="UserName"
                className="w-full px-4 py-2.5 border border-gray-200 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-400 text-sm"
                onChange={handleInputChange}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1">Phone Number</label>
              <input
                type="tel"
                name="phoneNumber"
                value={formData.phoneNumber}
                placeholder="+91 4345 4245"
                className="w-full px-4 py-2.5 border border-gray-200 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-400 text-sm"
                onChange={handleInputChange}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                placeholder="User@gmail.com"
                className="w-full px-4 py-2.5 border border-gray-200 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-400 text-sm"
                onChange={handleInputChange}
              />
            </div>

            <div className="relative">
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1">Category</label>
              <select
                name="categoryId"
                value={formData.categoryId}
                onChange={handleInputChange}
                className="w-full border border-gray-200 rounded-sm px-4 py-3 text-sm text-gray-500 bg-white outline-none focus:border-red-500 transition-colors"
              >
                {savedData.map((item) => (
                  <option key={item._id} value={item._id}>{item.categoryName}</option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 bottom-3 w-4 h-4 text-gray-400 pointer-events-none" />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1">Describe your item</label>
              <textarea
                name="description"
                value={formData.description}
                rows="4"
                placeholder="Write a description"
                className="w-full px-4 py-2.5 border border-gray-200 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-400 text-sm resize-none"
                onChange={handleInputChange}
              ></textarea>
            </div>

            {/* Photo Upload Slots & Previews */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1">Upload Photos</label>
              <div className="grid grid-cols-6 gap-2">
                {formData.photoPreviews.map((photo, i) => (
                  <div key={i} className="relative aspect-square border border-gray-300 rounded-md overflow-hidden bg-gray-50 flex items-center justify-center">
                    <img src={photo} alt={`Upload ${i}`} className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => removePhoto(i)}
                      className="absolute top-1 right-1 bg-black/60 text-white rounded-full p-0.5 hover:bg-black"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
                <label className="aspect-square border border-dashed border-gray-300 rounded-md flex items-center justify-center cursor-pointer hover:bg-gray-50 transition-colors">
                  <input type="file" className="hidden" multiple accept="image/*" onChange={handleFileUpload} />
                  <Upload className="w-4 h-4 text-gray-400" />
                </label>
              </div>
              <p className="text-[10px] text-gray-400 mt-1.5">
                Photos & Documents. Minimum 3 photos. Include front, back and details.
              </p>
            </div>

            <div className="relative">
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1">Type Of Service</label>
              <select
                name="typeOfService"
                value={formData.typeOfService}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-400 text-sm appearance-none bg-white text-gray-800"
                onChange={handleInputChange}
              >
                <option value="">Tap to select Service eg ( Cleaning or Restoration )</option>
                <option value="cleaning">Cleaning</option>
                <option value="restoration">Full Restoration</option>
              </select>
              <ChevronDown className="absolute right-3 bottom-3 w-4 h-4 text-gray-400 pointer-events-none" />
            </div>

            <div className="relative">
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1">Where is the item located?</label>
              <input
                type="text"
                name="itemLocation"
                value={formData.itemLocation}
                placeholder="Enter city or location"
                className="w-full px-4 py-2.5 border border-gray-200 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-400 text-sm"
                onChange={handleInputChange}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1">Where did you acquire it? (Opt)</label>
              <input
                type="text"
                name="acquiredFrom"
                value={formData.acquiredFrom}
                placeholder="Eg. grandfather,.."
                className="w-full px-4 py-2.5 border border-gray-200 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-400 text-sm"
                onChange={handleInputChange}
              />
            </div>

            <button
              type="submit"
              className="w-full bg-black text-white py-3 rounded-md font-medium text-sm tracking-wide hover:bg-gray-900 transition-colors mt-4"
            >
              Submit
            </button>
          </form>

          {/* RIGHT: IMAGES & FAQ SECTION */}
          <div className="lg:col-span-6 space-y-12 lg:pl-6">

            {/* Image Showcase Collage */}
            <div className="relative h-[420px] w-full max-w-[450px] mx-auto">
              <div className="w-[85%] h-[80%] rounded-2xl overflow-hidden shadow-lg border-4 border-white">
                <img
                  src="/image (2).png"
                  alt="Vintage car restoration"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="absolute right-0 bottom-4 w-[50%] h-[45%] rounded-xl overflow-hidden shadow-xl border-4 border-white z-10">
                <img
                  src="https://images.unsplash.com/photo-1605721911519-3dfeb3be25e7?q=80&w=400"
                  alt="Classic sculpture restoration"
                  className="w-full h-full object-cover grayscale"
                />
              </div>

              <div className="absolute top-1/3 right-[-10px] bg-white px-4 py-3 rounded-xl shadow-lg border border-gray-100 flex items-center gap-3 z-20 max-w-[180px]">
                <div className="p-2 bg-gray-50 rounded-lg">
                  <Wrench className="w-5 h-5 text-gray-600" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-gray-900">5.6k+ Restored</h4>
                  <p className="text-[10px] text-gray-400 leading-tight">Number Of Total Restoration</p>
                </div>
              </div>
            </div>

            {/* FAQ Accordion */}
            <div>
              <h3 className="text-2xl font-bold mb-6 tracking-wide">F.A.Q</h3>
              <div className="space-y-3">
                {faqdata && faqdata.length > 0 ? (
                  faqdata.map((faq, index) => (
                    <div key={faq._id || index} className="border border-gray-100 rounded-xl overflow-hidden">
                      <button
                        type="button"
                        onClick={() => toggleFaq(index)}
                        className="w-full flex items-center justify-between p-4 bg-white hover:bg-gray-50 transition-colors text-left"
                      >
                        <span className="text-sm font-medium text-gray-800">{faq.question}</span>
                        <Plus className={`w-4 h-4 text-black transform transition-transform duration-200 ${activeFaq === index ? 'rotate-45' : ''}`} />
                      </button>

                      <div className={`transition-all duration-200 ease-in-out overflow-hidden ${activeFaq === index ? 'max-h-40 border-t border-gray-50' : 'max-h-0'}`}>
                        <p className="p-4 text-xs text-gray-500 leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-gray-400">Loading FAQs...</p>
                )}
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
};

export default RestorationServices;