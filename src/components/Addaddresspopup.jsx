import React, { useState, useRef, useCallback, useEffect } from 'react';
import { X } from 'lucide-react';
import { GoogleMap, Autocomplete, MarkerF, useJsApiLoader } from '@react-google-maps/api';
import axiosInstance from '../api/axiosInstance';

// Must stay outside the component, otherwise the script reloads on every render
const GOOGLE_LIBRARIES = ['places'];

const mapContainerStyle = { width: '100%', height: '100%', borderRadius: '1rem' };
const defaultCenter = { lat: 28.6139, lng: 77.2090 };
const emptyForm = { addressLine1: '', addressLine2: '', locality: '', pincode: '' };

const Addaddresspopup = ({ isOpen, onClose, onSuccess, addressToEdit = null }) => {
  // Loads the Google Maps script (fixes "google is not defined")
  const { isLoaded, loadError } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY, 
    libraries: GOOGLE_LIBRARIES
  });

  const [addressType, setAddressType] = useState('home');
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState(emptyForm);
  const [mapCenter, setMapCenter] = useState(defaultCenter);

  const autocompleteRef = useRef(null);
  const mapRef = useRef(null);

  const editId = addressToEdit?._id || addressToEdit?.id;
  const isEditing = Boolean(addressToEdit && editId);

  // Prefill when editing, reset when adding
  useEffect(() => {
    if (!isOpen) return;

    if (addressToEdit) {
      setAddressType(addressToEdit.addressType || 'home');
      setFormData({
        addressLine1: addressToEdit.addressLine1 || '',
        addressLine2: addressToEdit.addressLine2 || '',
        locality: addressToEdit.locality || '',
        pincode: addressToEdit.pincode || ''
      });

      if (addressToEdit.coordinates?.length === 2) {
        const pos = { lat: addressToEdit.coordinates[0], lng: addressToEdit.coordinates[1] };
        setMapCenter(pos);
        mapRef.current?.panTo(pos);
      }
    } else {
      setAddressType('home');
      setFormData(emptyForm);
      setMapCenter(defaultCenter);
    }
  }, [addressToEdit, isOpen]);

  const handleMapLoad = useCallback((map) => {
    mapRef.current = map;
  }, []);

  const handleMapUnmount = useCallback(() => {
    mapRef.current = null;
  }, []);

  const handleAutocompleteLoad = useCallback((autocomplete) => {
    autocompleteRef.current = autocomplete;
  }, []);

  const handleAutocompleteUnmount = useCallback(() => {
    autocompleteRef.current = null;
  }, []);

  const onPlaceChanged = useCallback(() => {
    const place = autocompleteRef.current?.getPlace();
    if (!place?.geometry?.location) return;

    const newPosition = {
      lat: place.geometry.location.lat(),
      lng: place.geometry.location.lng()
    };

    setMapCenter(newPosition);
    if (mapRef.current) {
      mapRef.current.panTo(newPosition);
      if (mapRef.current.getZoom() < 15) mapRef.current.setZoom(15);
    }

    let line1 = place.name || '';
    let locality = '';
    let pincode = '';

    place.address_components?.forEach((c) => {
      const types = c.types;
      if (types.includes('sublocality') || types.includes('sublocality_level_1') || types.includes('neighborhood')) {
        locality = c.long_name;
      }
      if (types.includes('postal_code')) pincode = c.long_name;
      if (types.includes('route') && !line1.includes(c.long_name)) {
        line1 = line1 ? `${line1}, ${c.long_name}` : c.long_name;
      }
    });

    setFormData({
      addressLine1: line1,
      addressLine2: place.formatted_address || '',
      locality: locality || place.vicinity || '',
      pincode
    });
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;

    setSubmitting(true);

    const payload = {
      ...formData,
      addressType: addressType.toLowerCase(),
      coordinates: [mapCenter.lat, mapCenter.lng]
    };

    try {
      if (isEditing) {
        await axiosInstance.put('/edit-address', { id: editId, ...payload });
      } else {
        await axiosInstance.post('/add-address', payload);
      }

      // Success: refresh parent's address list, then close the modal
      await onSuccess?.();
      onClose();
    } catch (err) {
      alert(err.response?.data?.message || err.message || 'Failed to submit address.');
    } finally {
      setSubmitting(false);
    }
  };

  if (!isOpen) return null;

  const inputClass =
    'w-full px-4 py-3 rounded-xl border border-gray-200 text-xs font-medium bg-gray-50/30 focus:outline-none text-gray-700';
  const labelClass = 'text-gray-900 font-bold text-xs tracking-wide';

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />

      <div className="bg-white rounded-[2rem] shadow-2xl border border-gray-100 max-w-5xl w-full p-6 md:p-8 relative z-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-start max-h-[90vh] overflow-y-auto md:overflow-visible">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-6 top-6 text-gray-400 hover:text-gray-600 p-1.5 hover:bg-gray-50 rounded-xl transition-colors z-20"
        >
          <X size={20} />
        </button>

        <form onSubmit={handleFormSubmit} className="space-y-1">
          <h2 className="text-xl font-black text-gray-900 tracking-tight mb-2">
            {isEditing ? 'Edit Address' : 'Add Address'}
          </h2>

          <div className="flex flex-col gap-1.5 relative">
            <label className={labelClass}>Search Address Location</label>
            {isLoaded ? (
              <Autocomplete
                onLoad={handleAutocompleteLoad}
                onUnmount={handleAutocompleteUnmount}
                onPlaceChanged={onPlaceChanged}
              >
                <input
                  type="text"
                  placeholder="Start searching location maps details..."
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-xs font-bold bg-white focus:outline-none focus:ring-2 focus:ring-gray-100 text-gray-800"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') e.preventDefault();
                  }}
                />
              </Autocomplete>
            ) : (
              <input
                type="text"
                disabled
                placeholder={loadError ? 'Map search unavailable - enter address manually' : 'Loading search...'}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 text-xs font-bold bg-gray-50 text-gray-400"
              />
            )}
          </div>

          <div className="border-t border-gray-100 my-3" />

          <div className="flex flex-col gap-1.5">
            <label className={labelClass}>Address Line 1</label>
            <input
              type="text"
              name="addressLine1"
              value={formData.addressLine1}
              onChange={handleInputChange}
              required
              placeholder="Flat No., Corporate Tower"
              className={inputClass}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className={labelClass}>Address Line 2</label>
            <input
              type="text"
              name="addressLine2"
              value={formData.addressLine2}
              onChange={handleInputChange}
              placeholder="Street Location, Block Info"
              className={inputClass}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className={labelClass}>Locality</label>
              <input
                type="text"
                name="locality"
                value={formData.locality}
                onChange={handleInputChange}
                required
                placeholder="Sector / Area"
                className={inputClass}
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className={labelClass}>Pincode</label>
              <input
                type="text"
                name="pincode"
                value={formData.pincode}
                onChange={handleInputChange}
                required
                placeholder="Pincode"
                className={inputClass}
              />
            </div>
          </div>

          <div className="flex items-center gap-2 pt-3">
            {[
              { id: 'home', label: 'Home' },
              { id: 'work', label: 'Office' },
              { id: 'other', label: 'Others' }
            ].map((type) => (
              <button
                key={type.id}
                type="button"
                onClick={() => setAddressType(type.id)}
                className={`px-5 py-2 rounded-lg text-[11px] font-bold tracking-wider uppercase border transition-all ${
                  addressType === type.id
                    ? 'bg-black text-white border-black'
                    : 'bg-white text-gray-500 border-gray-200 hover:border-gray-400'
                }`}
              >
                {type.label}
              </button>
            ))}
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3.5 mt-3 bg-black text-white text-xs font-bold tracking-widest uppercase rounded-xl hover:bg-neutral-900 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {submitting ? 'Saving...' : isEditing ? 'Update Address' : 'Save Address'}
          </button>
        </form>

        <div className="w-full h-[300px] md:h-[450px] rounded-2xl overflow-hidden border border-gray-100 shadow-md">
          {isLoaded ? (
            <GoogleMap
              onLoad={handleMapLoad}
              onUnmount={handleMapUnmount}
              mapContainerStyle={mapContainerStyle}
              center={mapCenter}
              zoom={15}
              options={{
                zoomControl: true,
                streetViewControl: false,
                mapTypeControl: false,
                fullscreenControl: false,
                clickableIcons: true,
                gestureHandling: 'greedy'
              }}
            >
              <MarkerF position={mapCenter} />
            </GoogleMap>
          ) : (
            <div className="w-full h-full flex items-center justify-center text-xs text-gray-400 bg-gray-50">
              {loadError ? 'Failed to load map.' : 'Loading map...'}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Addaddresspopup;