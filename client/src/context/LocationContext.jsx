import React, { createContext, useContext, useState, useEffect } from 'react';
import ReactDOM from 'react-dom';
import { MapPin, Navigation, AlertTriangle, ShieldCheck, RefreshCw } from 'lucide-react';

const LocationContext = createContext();

export function LocationProvider({ children }) {
  const [locationStatus, setLocationStatus] = useState('prompt'); // 'prompt' | 'granted' | 'denied' | 'loading'
  const [userCoords, setUserCoords] = useState({
    lat: 12.9716, // Default Bengaluru center Coords
    lng: 77.5946,
    address: 'Indiranagar, Bengaluru'
  });

  const requestLocationPermission = () => {
    setLocationStatus('loading');
    if (!navigator.geolocation) {
      setLocationStatus('denied');
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setUserCoords({
          lat: latitude,
          lng: longitude,
          address: `Your Live Location (${latitude.toFixed(3)}, ${longitude.toFixed(3)})`
        });
        setLocationStatus('granted');
      },
      (error) => {
        console.warn('Geolocation access error:', error);
        // Fallback default coordinates with warning
        setUserCoords({
          lat: 12.9716,
          lng: 77.5946,
          address: 'CBD, Bengaluru (Default Location)'
        });
        setLocationStatus('denied');
      },
      { enableHighAccuracy: true, timeout: 8000, maximumAge: 0 }
    );
  };

  useEffect(() => {
    requestLocationPermission();
  }, []);

  // Haversine formula to compute distance in Km between two lat/lng points
  const calculateDistanceKm = (lat1, lon1, lat2, lon2) => {
    if (!lat1 || !lon1 || !lat2 || !lon2) return 1.5;
    const R = 6371; // Radius of the Earth in km
    const dLat = (lat2 - lat1) * (Math.PI / 180);
    const dLon = (lon2 - lon1) * (Math.PI / 180);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * (Math.PI / 180)) *
        Math.cos(lat2 * (Math.PI / 180)) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const distance = R * c;
    return parseFloat(distance.toFixed(1));
  };

  return (
    <LocationContext.Provider
      value={{
        locationStatus,
        userCoords,
        requestLocationPermission,
        calculateDistanceKm
      }}
    >
      {children}
      {locationStatus === 'denied' && (
        <LocationGuardBanner onRequestLocation={requestLocationPermission} />
      )}
    </LocationContext.Provider>
  );
}

export function useLocationContext() {
  return useContext(LocationContext);
}

// Persistent Mandatory Location Access Banner
function LocationGuardBanner({ onRequestLocation }) {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 md:left-auto md:right-6 md:w-[420px] z-[120] p-4 rounded-3xl glass-card bg-gradient-to-r from-amber-600 via-orange-600 to-rose-600 text-white shadow-2xl border border-white/30 animate-fadeIn">
      <div className="flex items-start justify-between space-x-3">
        <div className="p-2.5 rounded-2xl bg-white/20 backdrop-blur-md shrink-0">
          <MapPin className="w-6 h-6 text-amber-300 animate-bounce" />
        </div>
        <div className="flex-1">
          <div className="flex items-center space-x-2">
            <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/20">
              GPS Access Mandatory
            </span>
          </div>
          <h4 className="text-sm font-black mt-1">Enable Location for Nearby Restaurants</h4>
          <p className="text-[11px] font-semibold opacity-90 leading-tight mt-0.5">
            To recommend the closest restaurants first and generate turn-by-turn route maps, please enable location services.
          </p>

          <div className="flex items-center space-x-2 mt-3">
            <button
              onClick={onRequestLocation}
              className="px-3.5 py-1.5 rounded-xl bg-white text-orange-600 hover:bg-orange-50 font-black text-xs shadow-md flex items-center space-x-1"
            >
              <Navigation className="w-3.5 h-3.5" />
              <span>Enable Live GPS</span>
            </button>
            <button
              onClick={() => setDismissed(true)}
              className="px-2.5 py-1.5 text-xs text-white/80 hover:text-white font-bold"
            >
              Dismiss
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
