import React, { useState, useEffect } from 'react';
import { Camera } from 'lucide-react';
import axiosInstance from '../../api/axiosInstance';
import Preloader from '../../others/Preloader';

const EMPTY_FORM = {
  fullName: '',
  mobile: '',
  email: '',
  dob: '',
  profilePhoto: '', // preview URL
};

const inputClass =
  'w-full px-4 py-3 rounded-xl border border-gray-200 text-sm font-medium focus:outline-none focus:border-gray-400 transition-all';

const Profile = () => {
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [backupData, setBackupData] = useState(EMPTY_FORM);

  // Actual file object (backend ko bhejne ke liye)
  const [imageFile, setImageFile] = useState(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  const formatIncomingDate = (dateString) => {
    if (!dateString) return '';
    return dateString.split('T')[0];
  };

  // 1. GET API - Fetch Profile Details
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        const response = await axiosInstance.get('/profile-details');
        const result = response.data;

        if (result.code === 200 && result.data?.formattedProfile) {
          const profile = result.data.formattedProfile;

          const initialData = {
            fullName: profile.fullName || '',
            mobile: profile.mobile || '',
            email: profile.email || '',
            dob: formatIncomingDate(profile.dob),
            profilePhoto: profile.profilePhoto || '',
          };
          setFormData(initialData);
          setBackupData(initialData);
        } else {
          throw new Error(result.message || 'Failed to fetch profile details');
        }
      } catch (err) {
        const errorMsg =
          err.response?.data?.message || err.message || 'Something went wrong while fetching data.';
        setMessage({ type: 'error', text: errorMsg });
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      const localUrl = URL.createObjectURL(file);
      setFormData((prev) => ({ ...prev, profilePhoto: localUrl }));
    }
  };

  const handleGlobalCancel = () => {
    setFormData({ ...backupData });
    setImageFile(null);
    setMessage({ type: '', text: '' });
  };

  // 2. PATCH API - Save Changes (FormData)
  const handleUpdateProfile = async (e) => {
    if (e) e.preventDefault();
    setSaving(true);
    setMessage({ type: '', text: '' });

    try {
      const data = new FormData();
      data.append('fullName', formData.fullName);
      data.append('mobile', formData.mobile);
      data.append('email', formData.email);
      data.append('dob', formData.dob);

      // Nayi image select ki ho tabhi bhejein
      if (imageFile) {
        data.append('profilePhoto', imageFile);
      }

      const response = await axiosInstance.patch('/update-profile', data, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      const result = response.data;

      if (response.status === 200 || result.code === 200) {
        setMessage({ type: 'success', text: 'Profile changes saved successfully!' });
        setBackupData({ ...formData });
        setImageFile(null);
      } else {
        throw new Error(result?.message || 'Failed to update profile.');
      }
    } catch (err) {
      const errorMsg =
        err.response?.data?.data?.[0]?.message ||
        err.response?.data?.message ||
        err.message ||
        'Failed to update profile.';
      setMessage({ type: 'error', text: errorMsg });
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Preloader />;

  return (
    <div className="min-h-screen bg-[#FFF5F5] antialiased">
      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="flex flex-col md:flex-row bg-white rounded-[2rem] shadow-sm border border-gray-100 overflow-hidden min-h-[550px]">
          <div className="flex-1 p-8 md:p-12 flex flex-col justify-between">
            <form onSubmit={handleUpdateProfile} className="h-full flex flex-col justify-between w-full">
              <div>
                {message.text && (
                  <div
                    className={`mb-6 p-4 rounded-xl text-sm border ${
                      message.type === 'success'
                        ? 'bg-green-50 text-green-600 border-green-100'
                        : 'bg-red-50 text-red-600 border-red-100'
                    }`}
                  >
                    {message.text}
                  </div>
                )}

                {/* Avatar */}
                <div className="relative w-32 h-32 mb-10">
                  <img
                    src={formData.profilePhoto}
                    alt="Avatar"
                    className="w-full h-full rounded-full object-cover border border-gray-100 shadow-sm"
                  />
                  <input
                    type="file"
                    id="avatar-picker"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="hidden"
                  />
                  <label
                    htmlFor="avatar-picker"
                    className="absolute bottom-0 right-1/4 translate-x-1/2 translate-y-1/4 bg-black text-white p-2 rounded-full border-2 border-white hover:bg-gray-800 transition-colors shadow-md cursor-pointer flex items-center justify-center"
                  >
                    <Camera size={14} />
                  </label>
                </div>

                {/* Personal details */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-gray-900 font-bold text-sm tracking-wide">Full Name</label>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      className={inputClass}
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-gray-900 font-bold text-sm tracking-wide">Mobile Number</label>
                    <input
                      type="text"
                      name="mobile"
                      value={formData.mobile}
                      onChange={handleChange}
                      maxLength={10}
                      className={inputClass}
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-gray-900 font-bold text-sm tracking-wide">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      readOnly
                      className={`${inputClass} bg-gray-50 text-gray-500`}
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-gray-900 font-bold text-sm tracking-wide">D.O.B</label>
                    <input
                      type="date"
                      name="dob"
                      value={formData.dob}
                      onChange={handleChange}
                      className={inputClass}
                    />
                  </div>
                </div>
              </div>

              <div className="flex justify-center md:justify-end gap-4 mt-12 md:mt-8">
                <button
                  type="button"
                  onClick={handleGlobalCancel}
                  disabled={saving}
                  className="px-10 py-3 bg-black text-white text-sm font-semibold rounded-xl hover:bg-gray-900 transition-colors min-w-[140px] disabled:opacity-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-10 py-3 bg-white border-2 border-gray-200 text-[#C1272D] text-sm font-bold rounded-xl hover:bg-red-50 hover:border-red-200 transition-colors min-w-[140px] disabled:opacity-50"
                >
                  {saving ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;