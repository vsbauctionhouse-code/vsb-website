import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Home, Briefcase, MapPin, Plus, MoreVertical, Edit2, Trash2 } from 'lucide-react';
import { useJsApiLoader } from '@react-google-maps/api';
import axiosInstance from '../../api/axiosInstance';
import Preloader from '../../others/Preloader';
import AddAddressModal from '../../components/AddAddressModal ';

// IMPORTANT: define outside the component so the reference never changes between renders
const GOOGLE_MAP_LIBRARIES = ['places'];

const getAddressIcon = (type) => {
  switch (type?.toLowerCase()) {
    case 'home':
      return <Home size={20} className="text-gray-700" />;
    case 'work':
    case 'office':
      return <Briefcase size={20} className="text-gray-700" />;
    default:
      return <MapPin size={20} className="text-gray-700" />;
  }
};

// API may return a single object or an array – always work with an array
const toArray = (value) => {
  if (!value) return [];
  return Array.isArray(value) ? value : [value];
};

const SectionHeading = ({ title, count }) => (
  <div className="flex items-center gap-2 mb-3 pl-1">
    <h2 className="text-sm font-bold text-gray-900 tracking-wide uppercase">{title}</h2>
    {count > 0 && (
      <span className="px-2 py-0.5 bg-gray-100 text-gray-500 font-bold text-[10px] rounded-full">
        {count}
      </span>
    )}
  </div>
);

const AddressCard = ({ addr, isMenuOpen, onToggleMenu, onEdit, onDelete }) => (
  <div className="relative flex items-start justify-between p-5 rounded-2xl border border-gray-100 bg-white shadow-sm hover:shadow-md transition-shadow">
    <div className="flex gap-4 min-w-0">
      <div className="w-11 h-11 rounded-full bg-gray-50 flex items-center justify-center border border-gray-100 shrink-0">
        {getAddressIcon(addr.addressType)}
      </div>
      <div className="min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <h4 className="font-bold text-gray-900 text-sm tracking-wide capitalize">
            {addr.addressType === 'work' ? 'Office' : addr.addressType || 'Address'}
          </h4>
          {addr.isPrimary && (
            <span className="px-2 py-0.5 bg-red-50 text-red-600 font-bold text-[9px] uppercase rounded tracking-wider">
              Default
            </span>
          )}
        </div>
        <p className="text-xs text-gray-400 font-medium leading-relaxed max-w-xl break-words">
          {[addr.addressLine1, addr.addressLine2, addr.locality].filter(Boolean).join(', ')}
          {addr.pincode ? ` - ${addr.pincode}` : ''}
        </p>
      </div>
    </div>

    {/* Three-dot menu */}
    <div className="relative shrink-0" data-address-menu>
      <button
        onClick={() => onToggleMenu(addr._id)}
        className="text-gray-400 hover:text-gray-600 hover:bg-gray-50 p-1 rounded-lg transition-colors"
        aria-label="Address options"
      >
        <MoreVertical size={18} />
      </button>

      {isMenuOpen && (
        <div className="absolute right-0 mt-2 w-32 bg-white border border-gray-100 rounded-xl shadow-lg py-1 z-20">
          <button
            onClick={() => onEdit(addr)}
            className="w-full flex items-center gap-2 px-4 py-2 text-xs font-medium text-gray-700 hover:bg-gray-50 transition-colors"
          >
            <Edit2 size={14} className="text-gray-500" />
            Edit
          </button>
          <button
            onClick={() => onDelete(addr._id)}
            className="w-full flex items-center gap-2 px-4 py-2 text-xs font-medium text-red-600 hover:bg-red-50 transition-colors"
          >
            <Trash2 size={14} className="text-red-500" />
            Delete
          </button>
        </div>
      )}
    </div>
  </div>
);

const AddressCard2 = ({ addr, isMenuOpen, onToggleMenu, onEdit, onDelete }) => (
  <div className="relative flex items-start justify-between p-5 rounded-2xl border border-gray-100 bg-white shadow-sm hover:shadow-md transition-shadow">
    <div className="flex gap-4 min-w-0">
      <div className="w-11 h-11 rounded-full bg-gray-50 flex items-center justify-center border border-gray-100 shrink-0">
        {getAddressIcon(addr.addressType)}
      </div>
      <div className="min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <h4 className="font-bold text-gray-900 text-sm tracking-wide capitalize">
            {addr.addressType === 'work' ? 'Office' : addr.addressType || 'Address'}
          </h4>
          {addr.isPrimary && (
            <span className="px-2 py-0.5 bg-red-50 text-red-600 font-bold text-[9px] uppercase rounded tracking-wider">
              Default
            </span>
          )}
        </div>
        <p className="text-xs text-gray-400 font-medium leading-relaxed max-w-xl break-words">
          {[addr.addressLine1, addr.addressLine2, addr.locality].filter(Boolean).join(', ')}
          {addr.pincode ? ` - ${addr.pincode}` : ''}
        </p>
      </div>
    </div>

    {/* Three-dot menu */}
    <div className="relative shrink-0" data-address-menu>
      <button
        onClick={() => onToggleMenu(addr._id)}
        className="text-gray-400 hover:text-gray-600 hover:bg-gray-50 p-1 rounded-lg transition-colors"
        aria-label="Address options"
      >
        <MoreVertical size={18} />
      </button>

      {isMenuOpen && (
        <div className="absolute right-0 mt-2 w-32 bg-white border border-gray-100 rounded-xl shadow-lg py-1 z-20">
          <button
            onClick={() => onEdit(addr)}
            className="w-full flex items-center gap-2 px-4 py-2 text-xs font-medium text-gray-700 hover:bg-gray-50 transition-colors"
          >
            <Edit2 size={14} className="text-gray-500" />
            Edit
          </button>
          {/* <button
            onClick={() => onDelete(addr._id)}
            className="w-full flex items-center gap-2 px-4 py-2 text-xs font-medium text-red-600 hover:bg-red-50 transition-colors"
          >
            <Trash2 size={14} className="text-red-500" />
            Delete
          </button> */}
        </div>
      )}
    </div>
  </div>
);
const AddressBook = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [savedAddresses, setSavedAddresses] = useState([]);
  const [billingAddresses, setBillingAddresses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState('');

  const [activeDropdownId, setActiveDropdownId] = useState(null);
  const [selectedAddressToEdit, setSelectedAddressToEdit] = useState(null);
  const isMountedRef = useRef(true);

  // Google Maps script is loaded ONCE and shared
  const { isLoaded: isMapsLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_KEY,
    libraries: GOOGLE_MAP_LIBRARIES,
  });

  const fetchAddresses = useCallback(async (isInitial = false, signal) => {
    try {
      setError('');
      if (isInitial) setLoading(true);
      else setIsRefreshing(true);

      const response = await axiosInstance.get('/user-address', {
        signal,
        timeout: 15000,
      });

      if (!isMountedRef.current) return;

      if (response.data && Number(response.data.code) === 200) {
        setSavedAddresses(toArray(response.data.data?.addresses));
        setBillingAddresses(toArray(response.data.data?.billingAddress));
      }
    } catch (err) {
      if (err.name === 'CanceledError' || err.code === 'ERR_CANCELED') return;
      console.error('Addresses array fetch failure:', err);
      if (isMountedRef.current) setError('Could not load addresses. Please try again.');
    } finally {
      if (isMountedRef.current) {
        if (isInitial) setLoading(false);
        else setIsRefreshing(false);
      }
    }
  }, []);

  useEffect(() => {
    isMountedRef.current = true;
    const controller = new AbortController();
    fetchAddresses(true, controller.signal);

    return () => {
      isMountedRef.current = false;
      controller.abort();
    };
  }, [fetchAddresses]);

  // Close dropdown when clicking outside any menu
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest('[data-address-menu]')) {
        setActiveDropdownId(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleToggleMenu = (id) =>
    setActiveDropdownId((prev) => (prev === id ? null : id));

  const handleDelete = async (id) => {
    try {
      setActiveDropdownId(null);
      await axiosInstance.delete('/delete-address', { data: { id }, timeout: 15000 });
      fetchAddresses(false);
    } catch (err) {
      console.error('Failed to delete address:', err);
    }
  };

  const handleEditClick = (addr) => {
    setSelectedAddressToEdit(addr);
    setIsModalOpen(true);
    setActiveDropdownId(null);
  };

  const handleAddNewClick = () => {
    setSelectedAddressToEdit(null);
    setIsModalOpen(true);
  };

  if (loading) return <Preloader />;

  const hasNoAddresses = savedAddresses.length === 0 && billingAddresses.length === 0;

  return (
    <div className="p-6 md:p-10 bg-white w-full min-h-[600px] relative">
      {isRefreshing && (
        <div className="absolute top-4 right-6 text-xs text-gray-500 font-medium animate-pulse">
          Updating addresses...
        </div>
      )}

      <div className="space-y-8 max-w-3xl">
        {error && (
          <div className="flex items-center justify-between p-4 rounded-xl bg-red-50 border border-red-100 text-xs text-red-600 font-medium">
            <span>{error}</span>
            <button onClick={() => fetchAddresses(true)} className="underline font-bold ml-4">
              Retry
            </button>
          </div>
        )}

        {!error && hasNoAddresses && (
          <p className="text-gray-400 text-sm font-medium pl-2">
            No addresses saved yet. Add your first address below.
          </p>
        )}

        {billingAddresses.length > 0 && (
          <section>
            <SectionHeading title="Billing Address"  />
            <div className="space-y-4">
              {billingAddresses.map((addr) => (
                <AddressCard2
                  key={addr._id}
                  addr={addr}
                  isMenuOpen={activeDropdownId === addr._id}
                  onToggleMenu={handleToggleMenu}
                  onEdit={handleEditClick}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          </section>
        )}

        {savedAddresses.length > 0 && (
          <section>
            <SectionHeading title="Delivery Address" count={savedAddresses.length} />
            <div className="space-y-4">
              {savedAddresses.map((addr) => (
                <AddressCard
                  key={addr._id}
                  addr={addr}
                  isMenuOpen={activeDropdownId === addr._id}
                  onToggleMenu={handleToggleMenu}
                  onEdit={handleEditClick}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          </section>
        )}

        <button
          onClick={handleAddNewClick}
          className="w-full flex items-center gap-4 p-5 rounded-2xl border-2 border-dashed border-gray-200 hover:border-red-300 hover:bg-red-50/20 transition-all group text-left"
        >
          <div className="w-11 h-11 rounded-full bg-black text-white flex items-center justify-center shrink-0 group-hover:bg-red-600 transition-colors">
            <Plus size={20} />
          </div>
          <div>
            <h4 className="font-bold text-gray-900 text-sm tracking-wide mb-0.5">Add Address</h4>
            <p className="text-xs text-gray-400 font-medium">Add a new billing or delivery location</p>
          </div>
        </button>
      </div>

      {/* Modal renders only once Google Maps is ready (Places autocomplete stays safe) */}
      {isMapsLoaded && (
        <AddAddressModal
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            setSelectedAddressToEdit(null);
          }}
          onSuccess={() => fetchAddresses(false)}
          addressToEdit={selectedAddressToEdit}
        />
      )}
    </div>
  );
};

export default AddressBook;