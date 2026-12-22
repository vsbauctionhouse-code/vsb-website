import React, { useState, useRef, useCallback, useEffect } from 'react';
import { X } from 'lucide-react';
import {
  GoogleMap,
  Autocomplete,
  MarkerF
} from '@react-google-maps/api';
import axiosInstance from '../api/axiosInstance';

const mapContainerStyle = {
  width: '100%',
  height: '100%',
  borderRadius: '1rem'
};

const defaultCenter = {
  lat: 28.6139,
  lng: 77.2090
};

const AddAddressModal = ({ isOpen, onClose, onSuccess, addressToEdit = null }) => {
  const [addressType, setAddressType] = useState('home');
  const [submitting, setSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    addressLine1: '',
    addressLine2: '',
    locality: '',
    pincode: ''
  });

  const [mapCenter, setMapCenter] = useState(defaultCenter);

  const autocompleteRef = useRef(null);
  const mapRef = useRef(null);

  const editId = addressToEdit?._id || addressToEdit?.id;
  const isEditing = Boolean(addressToEdit && editId);

  // Pre-fill form & coordinates when editing an address or reset when creating new
  useEffect(() => {
    if (addressToEdit) {
      setAddressType(addressToEdit.addressType || 'home');
      setFormData({
        addressLine1: addressToEdit.addressLine1 || '',
        addressLine2: addressToEdit.addressLine2 || '',
        locality: addressToEdit.locality || '',
        pincode: addressToEdit.pincode || ''
      });

      if (addressToEdit.coordinates && addressToEdit.coordinates.length === 2) {
        const lat = addressToEdit.coordinates[0];
        const lng = addressToEdit.coordinates[1];
        const newPos = { lat, lng };
        setMapCenter(newPos);
        if (mapRef.current) {
          mapRef.current.panTo(newPos);
        }
      }
    } else {
      setAddressType('home');
      setFormData({
        addressLine1: '',
        addressLine2: '',
        locality: '',
        pincode: ''
      });
      setMapCenter(defaultCenter);
    }
  }, [addressToEdit, isOpen]);

  // -------------------------------
  // MAP LOAD
  // -------------------------------
  const handleMapLoad = useCallback((map) => {
    mapRef.current = map;
    if (addressToEdit && addressToEdit.coordinates) {
      map.panTo({
        lat: addressToEdit.coordinates[0],
        lng: addressToEdit.coordinates[1]
      });
    }
  }, [addressToEdit]);

  const handleMapUnmount = useCallback(() => {
    mapRef.current = null;
  }, []);

  // -------------------------------
  // AUTOCOMPLETE LOAD
  // -------------------------------
  const handleAutocompleteLoad = useCallback((autocomplete) => {
    autocompleteRef.current = autocomplete;
  }, []);

  const handleAutocompleteUnmount = useCallback(() => {
    autocompleteRef.current = null;
  }, []);

  // -------------------------------
  // PLACE SELECTED
  // -------------------------------
  const onPlaceChanged = useCallback(() => {
    if (!autocompleteRef.current) return;

    const place = autocompleteRef.current.getPlace();

    if (
      !place ||
      !place.geometry ||
      !place.geometry.location
    ) {
      return;
    }

    const newLat = place.geometry.location.lat();
    const newLng = place.geometry.location.lng();

    const newPosition = {
      lat: newLat,
      lng: newLng
    };

    setMapCenter(newPosition);

    if (mapRef.current) {
      mapRef.current.panTo(newPosition);
      if (mapRef.current.getZoom() < 15) {
        mapRef.current.setZoom(15);
      }
    }

    let extractedLine1 = place.name || '';
    let extractedLocality = '';
    let extractedPincode = '';

    if (place.address_components) {
      place.address_components.forEach((component) => {
        const types = component.types;

        if (
          types.includes('sublocality') ||
          types.includes('sublocality_level_1') ||
          types.includes('neighborhood')
        ) {
          extractedLocality = component.long_name;
        }

        if (types.includes('postal_code')) {
          extractedPincode = component.long_name;
        }

        if (
          types.includes('route') &&
          !extractedLine1.includes(component.long_name)
        ) {
          extractedLine1 = extractedLine1
            ? `${extractedLine1}, ${component.long_name}`
            : component.long_name;
        }
      });
    }

    setFormData({
      addressLine1: extractedLine1,
      addressLine2: place.formatted_address || '',
      locality:
        extractedLocality ||
        place.vicinity ||
        '',
      pincode: extractedPincode || ''
    });
  }, []);

  // -------------------------------
  // INPUT CHANGE
  // -------------------------------
  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  // -------------------------------
  // SUBMIT (CREATE OR EDIT)
  // -------------------------------
  const handleFormSubmit = async (e) => {
    e.preventDefault();

    if (submitting) return;

    setSubmitting(true);

    try {
      let response;

      if (isEditing) {
        const editPayload = {
          id: editId,
          addressLine1: formData.addressLine1,
          addressLine2: formData.addressLine2,
          locality: formData.locality,
          pincode: formData.pincode,
          addressType: addressType.toLowerCase(),
          coordinates: [mapCenter.lat, mapCenter.lng]
        };
        // Fixed: Use PUT endpoint with edit payload
        response = await axiosInstance.put(`/edit-address`, editPayload);
      } else {
        const addPayload = {
          addressLine1: formData.addressLine1,
          addressLine2: formData.addressLine2,
          locality: formData.locality,
          pincode: formData.pincode,
          addressType: addressType.toLowerCase(),
          coordinates: [mapCenter.lat, mapCenter.lng]
        };
        // Fixed: Use POST endpoint with add payload
        response = await axiosInstance.post('/add-address', addPayload);
      }

      if (
        response.status === 200 ||
        response.status === 201 ||
        response.data?.code === 200 ||
        response.data?.code === 201
      ) {
        alert(
          response.data?.message ||
          (isEditing ? 'Address updated successfully.' : 'Address added successfully.')
        );

        if (onSuccess) {
          onSuccess();
        }

        onClose();
      } else {
        throw new Error(
          response.data?.message ||
          (isEditing ? 'Failed to update address.' : 'Failed to add address.')
        );
      }
    } catch (err) {
      const errorMsg =
        err.response?.data?.message ||
        err.message ||
        'Failed to submit address.';

      alert(errorMsg);
    } finally {
      setSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">

      {/* BACKDROP */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* MODAL */}
      <div className="bg-white rounded-[2rem] shadow-2xl border border-gray-100 max-w-5xl w-full p-6 md:p-8 relative z-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-start max-h-[90vh] overflow-y-auto md:overflow-visible">

        {/* CLOSE */}
        <button
          type="button"
          onClick={onClose}
          className="absolute right-6 top-6 text-gray-400 hover:text-gray-600 p-1.5 hover:bg-gray-50 rounded-xl transition-colors z-20"
        >
          <X size={20} />
        </button>

        {/* FORM */}
        <form
          onSubmit={handleFormSubmit}
          className="space-y-1"
        >

          <h2 className="text-xl font-black text-gray-900 tracking-tight mb-2">
            {isEditing ? 'Edit Address' : 'Add Address'}
          </h2>

          {/* SEARCH */}
          <div className="flex flex-col gap-1.5 relative">
            <label className="text-gray-900 font-bold text-xs tracking-wide">
              Search Address Location
            </label>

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
                  if (e.key === 'Enter') e.preventDefault(); // Prevents accidental form submission when selecting from dropdown
                }}
              />
            </Autocomplete>
          </div>

          <div className="border-t border-gray-100 my-3" />

          {/* ADDRESS LINE 1 */}
          <div className="flex flex-col gap-1.5">
            <label className="text-gray-900 font-bold text-xs tracking-wide">
              Address Line 1
            </label>

            <input
              type="text"
              name="addressLine1"
              value={formData.addressLine1}
              onChange={handleInputChange}
              required
              placeholder="Flat No., Corporate Tower"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 text-xs font-medium bg-gray-50/30 focus:outline-none text-gray-700"
            />
          </div>

          {/* ADDRESS LINE 2 */}
          <div className="flex flex-col gap-1.5">
            <label className="text-gray-900 font-bold text-xs tracking-wide">
              Address Line 2
            </label>

            <input
              type="text"
              name="addressLine2"
              value={formData.addressLine2}
              onChange={handleInputChange}
              placeholder="Street Location, Block Info"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 text-xs font-medium bg-gray-50/30 focus:outline-none text-gray-700"
            />
          </div>

          {/* LOCALITY + PINCODE */}
          <div className="grid grid-cols-2 gap-4">

            <div className="flex flex-col gap-1.5">
              <label className="text-gray-900 font-bold text-xs tracking-wide">
                Locality
              </label>

              <input
                type="text"
                name="locality"
                value={formData.locality}
                onChange={handleInputChange}
                required
                placeholder="Sector / Area"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 text-xs font-medium bg-gray-50/30 focus:outline-none text-gray-700"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-gray-900 font-bold text-xs tracking-wide">
                Pincode
              </label>

              <input
                type="text"
                name="pincode"
                value={formData.pincode}
                onChange={handleInputChange}
                required
                placeholder="Pincode"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 text-xs font-medium bg-gray-50/30 focus:outline-none text-gray-700"
              />
            </div>

          </div>

          {/* ADDRESS TYPE */}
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

          {/* SUBMIT */}
          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3.5 mt-3 bg-black text-white text-xs font-bold tracking-widest uppercase rounded-xl hover:bg-neutral-900 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {submitting ? 'Saving...' : (isEditing ? 'Update Address' : 'Save Address')}
          </button>

        </form>

        {/* MAP */}
        <div className="w-full h-[300px] md:h-[450px] rounded-2xl overflow-hidden border border-gray-100 shadow-md">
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
        </div>

      </div>
    </div>
  );
};

export default AddAddressModal;