import React, { useState } from 'react';
import { Navigation, MapPin, Car, Bike, Footprints, Bus, Compass, Clock, ArrowRight, ExternalLink, ShieldCheck } from 'lucide-react';
import { useLocationContext } from '../context/LocationContext';

export default function RouteDirectionsMap({ restaurant }) {
  const { userCoords, calculateDistanceKm } = useLocationContext();
  const [sourceAddress, setSourceAddress] = useState(userCoords.address);
  const [travelMode, setTravelMode] = useState('driving'); // driving | biking | walking | transit

  const destinationAddress = restaurant?.address || 'Church Street, Bengaluru';
  const destinationName = restaurant?.name || 'Restaurant';
  
  const calculatedDistance = calculateDistanceKm(
    userCoords.lat,
    userCoords.lng,
    restaurant?.latitude || 12.9716,
    restaurant?.longitude || 77.5946
  );
  const baseDistance = calculatedDistance > 0 ? calculatedDistance : (restaurant?.distance_km || 2.4);

  // Compute ETA based on travel mode
  const travelModeConfigs = {
    driving: { speedKmh: 25, label: 'Car / Driving', icon: Car, color: 'text-blue-500' },
    biking: { speedKmh: 30, label: 'Bike / Scooter', icon: Bike, color: 'text-amber-500' },
    walking: { speedKmh: 5, label: 'Walking', icon: Footprints, color: 'text-emerald-500' },
    transit: { speedKmh: 18, label: 'Bus / Metro', icon: Bus, color: 'text-purple-500' }
  };

  const currentConfig = travelModeConfigs[travelMode];
  const calculatedMins = Math.max(3, Math.round((baseDistance / currentConfig.speedKmh) * 60));

  const turnByTurnSteps = [
    `Start from Live GPS Location (${userCoords.address.split('(')[0].trim()})`,
    `Head North towards Main Arterial Road (${(baseDistance * 0.4).toFixed(1)} km)`,
    `Turn Right onto Commercial Boulevard (${(baseDistance * 0.4).toFixed(1)} km)`,
    `Turn Left onto Dining Street (${(baseDistance * 0.2).toFixed(1)} km)`,
    `Arrive at ${destinationName} (${destinationAddress})`
  ];

  const handleOpenGoogleMaps = () => {
    const originParam = userCoords.lat && userCoords.lng 
      ? `${userCoords.lat},${userCoords.lng}` 
      : encodeURIComponent(sourceAddress);
    const destParam = encodeURIComponent(`${destinationName}, ${destinationAddress}`);
    window.open(`https://www.google.com/maps/dir/?api=1&origin=${originParam}&destination=${destParam}`, '_blank');
  };

  return (
    <div className="glass-panel p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-xl space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 pb-4 border-b border-zinc-200 dark:border-zinc-800">
        <div>
          <div className="flex items-center space-x-2 text-xs font-black uppercase tracking-wider text-orange-600 dark:text-orange-400">
            <Compass className="w-4 h-4 animate-spin-slow" />
            <span>Navigation Route & Directions</span>
          </div>
          <h3 className="text-xl font-black text-zinc-900 dark:text-white mt-0.5">
            Source to Destination Route
          </h3>
        </div>

        <button
          onClick={handleOpenGoogleMaps}
          className="px-4 py-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs flex items-center space-x-1.5 shadow-md transition"
        >
          <span>Open in Google Maps</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Source & Destination Selector */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-zinc-50 dark:bg-zinc-800/60 p-4 rounded-2xl border border-zinc-200 dark:border-zinc-700">
        <div>
          <label className="block text-[10px] font-black uppercase text-zinc-400 mb-1">
            📍 Source (Starting Point)
          </label>
          <input
            type="text"
            value={sourceAddress}
            onChange={(e) => setSourceAddress(e.target.value)}
            className="w-full px-3.5 py-2 rounded-xl bg-white dark:bg-zinc-900 text-xs font-bold border border-zinc-300 dark:border-zinc-700 focus:outline-none focus:border-orange-500"
          />
        </div>

        <div>
          <label className="block text-[10px] font-black uppercase text-zinc-400 mb-1">
            🏁 Destination (Restaurant)
          </label>
          <div className="px-3.5 py-2 rounded-xl bg-white dark:bg-zinc-900 text-xs font-bold border border-zinc-300 dark:border-zinc-700 text-orange-600 dark:text-orange-400 truncate">
            {destinationName} — {destinationAddress}
          </div>
        </div>
      </div>

      {/* Travel Modes */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-1">
        {Object.entries(travelModeConfigs).map(([key, mode]) => {
          const IconComp = mode.icon;
          const isActive = travelMode === key;
          return (
            <button
              key={key}
              onClick={() => setTravelMode(key)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center space-x-2 border shrink-0 ${
                isActive
                  ? 'bg-orange-500 text-white border-orange-600 shadow-md'
                  : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-700 hover:border-orange-400'
              }`}
            >
              <IconComp className="w-4 h-4" />
              <span>{mode.label}</span>
            </button>
          );
        })}
      </div>

      {/* Route Summary Metrics */}
      <div className="grid grid-cols-3 gap-3">
        <div className="p-3.5 rounded-2xl bg-blue-500/10 border border-blue-500/20 text-center">
          <span className="text-[10px] font-black text-blue-600 dark:text-blue-400 uppercase">Distance</span>
          <h4 className="text-lg font-black text-zinc-900 dark:text-white">{baseDistance} km</h4>
        </div>
        <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-center">
          <span className="text-[10px] font-black text-amber-600 dark:text-amber-400 uppercase">Estimated Time</span>
          <h4 className="text-lg font-black text-zinc-900 dark:text-white">{calculatedMins} mins</h4>
        </div>
        <div className="p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-center">
          <span className="text-[10px] font-black text-emerald-600 dark:text-emerald-400 uppercase">Traffic Flow</span>
          <h4 className="text-lg font-black text-emerald-600 dark:text-emerald-400">Smooth</h4>
        </div>
      </div>

      {/* Interactive Visual Map Canvas Simulation */}
      <div className="relative w-full h-56 rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-zinc-950 p-4 flex flex-col justify-between shadow-inner">
        {/* Grid pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(#f97316_1.5px,transparent_1.5px)] [background-size:20px_20px] opacity-20 pointer-events-none" />

        {/* Animated Route Line */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none stroke-orange-500" strokeWidth="4" strokeDasharray="8 6">
          <path d="M 60 160 C 180 160, 220 50, 420 70" fill="none" className="animate-pulse" />
        </svg>

        {/* Source Pin */}
        <div className="absolute left-8 bottom-8 flex items-center space-x-2 bg-blue-600 text-white px-3 py-1.5 rounded-xl shadow-lg font-bold text-xs border border-blue-400 z-10 animate-bounce">
          <MapPin className="w-4 h-4" />
          <span>Source: {sourceAddress.split('(')[0].trim()}</span>
        </div>

        {/* Destination Pin */}
        <div className="absolute right-8 top-8 flex items-center space-x-2 bg-rose-600 text-white px-3 py-1.5 rounded-xl shadow-lg font-bold text-xs border border-rose-400 z-10 animate-bounce">
          <Navigation className="w-4 h-4" />
          <span>Destination: {destinationName}</span>
        </div>
      </div>

      {/* Turn-by-Turn Directions List */}
      <div className="space-y-2">
        <h4 className="text-xs font-black uppercase text-zinc-500 dark:text-zinc-400 tracking-wider">
          Turn-by-Turn Directions
        </h4>
        <div className="space-y-2">
          {turnByTurnSteps.map((stepText, idx) => (
            <div key={idx} className="flex items-center space-x-3 p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700 text-xs font-bold text-zinc-800 dark:text-zinc-200">
              <span className="w-6 h-6 rounded-full bg-orange-500 text-white font-black text-[10px] flex items-center justify-center shrink-0">
                {idx + 1}
              </span>
              <span>{stepText}</span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
