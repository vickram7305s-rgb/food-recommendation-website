import React, { useState, useEffect } from 'react';
import { 
  Navigation, MapPin, Car, Bike, Footprints, Bus, Compass, Clock, 
  ArrowRight, ExternalLink, RefreshCw, CheckCircle2, AlertCircle, Plus, Trash2, ArrowLeftRight
} from 'lucide-react';

export default function RoutePlannerPage() {
  const [restaurants, setRestaurants] = useState([]);
  const [sourceAddress, setSourceAddress] = useState('My Current Location (HSR Layout, Bengaluru)');
  const [selectedRestaurantId, setSelectedRestaurantId] = useState('');
  const [customDestination, setCustomDestination] = useState('');
  const [travelMode, setTravelMode] = useState('driving'); // driving | biking | walking | transit
  const [waypoints, setWaypoints] = useState([]);
  const [newWaypoint, setNewWaypoint] = useState('');
  const [isLocating, setIsLocating] = useState(false);

  useEffect(() => {
    fetch('/api/restaurants')
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.data.length > 0) {
          setRestaurants(data.data);
          setSelectedRestaurantId(data.data[0].id.toString());
        }
      })
      .catch((err) => console.error('Error fetching restaurants:', err));
  }, []);

  const activeRestaurant = restaurants.find((r) => r.id.toString() === selectedRestaurantId);
  const destinationName = activeRestaurant ? activeRestaurant.name : (customDestination || 'Selected Destination');
  const destinationAddress = activeRestaurant ? activeRestaurant.address : (customDestination || 'Bengaluru');
  const baseDistance = activeRestaurant ? activeRestaurant.distance_km : 4.5;

  const travelModeConfigs = {
    driving: { speedKmh: 25, label: 'Car / Cab', icon: Car, color: 'text-blue-500' },
    biking: { speedKmh: 30, label: 'Bike / Scooter', icon: Bike, color: 'text-amber-500' },
    walking: { speedKmh: 5, label: 'Walking', icon: Footprints, color: 'text-emerald-500' },
    transit: { speedKmh: 18, label: 'Public Transit', icon: Bus, color: 'text-purple-500' }
  };

  const currentConfig = travelModeConfigs[travelMode];
  const calculatedMins = Math.max(3, Math.round((baseDistance / currentConfig.speedKmh) * 60) + (waypoints.length * 5));

  const handleGetCurrentLocation = () => {
    setIsLocating(true);
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const lat = position.coords.latitude.toFixed(4);
          const lng = position.coords.longitude.toFixed(4);
          setSourceAddress(`My GPS Location (${lat}° N, ${lng}° E)`);
          setIsLocating(false);
        },
        () => {
          setSourceAddress('Indiranagar 100ft Road, Bengaluru');
          setIsLocating(false);
        }
      );
    } else {
      setSourceAddress('MG Road Metro Station, Bengaluru');
      setIsLocating(false);
    }
  };

  const handleSwapSourceAndDestination = () => {
    const temp = sourceAddress;
    setSourceAddress(destinationName);
    setCustomDestination(temp);
    setSelectedRestaurantId('');
  };

  const handleAddWaypoint = () => {
    if (!newWaypoint.trim()) return;
    setWaypoints([...waypoints, newWaypoint.trim()]);
    setNewWaypoint('');
  };

  const handleRemoveWaypoint = (index) => {
    setWaypoints(waypoints.filter((_, idx) => idx !== index));
  };

  const handleLaunchGoogleMaps = () => {
    const originEncoded = encodeURIComponent(sourceAddress);
    const destEncoded = encodeURIComponent(`${destinationName}, ${destinationAddress}`);
    let url = `https://www.google.com/maps/dir/?api=1&origin=${originEncoded}&destination=${destEncoded}`;
    if (waypoints.length > 0) {
      const waypointsStr = waypoints.map(w => encodeURIComponent(w)).join('|');
      url += `&waypoints=${waypointsStr}`;
    }
    window.open(url, '_blank');
  };

  const generatedSteps = [
    `Depart from ${sourceAddress.split('(')[0].trim()}`,
    ...waypoints.map(w => `Stop by Pit-stop: ${w}`),
    `Head East along Ring Road arterial corridor (${(baseDistance * 0.4).toFixed(1)} km)`,
    `Turn Right onto Commercial Food Avenue (${(baseDistance * 0.4).toFixed(1)} km)`,
    `Take 2nd Exit at Roundabout onto Dining Lane (${(baseDistance * 0.2).toFixed(1)} km)`,
    `Arrive at Destination: ${destinationName} (${destinationAddress})`
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 animate-fadeIn">
      
      {/* Header Banner */}
      <div className="p-8 rounded-3xl bg-gradient-to-r from-orange-600 via-amber-600 to-rose-600 text-white shadow-2xl space-y-3 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-15 pointer-events-none">
          <Navigation className="w-56 h-56 text-white" />
        </div>
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-black uppercase tracking-wider">
          <Compass className="w-4 h-4 animate-spin-slow" />
          <span>Interactive GPS Navigation Hub</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight">Source to Destination Map & Directions</h1>
        <p className="text-sm sm:text-base font-semibold text-zinc-100 max-w-2xl">
          Plan your route from your home or current location straight to any restaurant or custom food venue. Customize travel modes, pit-stop waypoints, and launch live turn-by-turn navigation.
        </p>
      </div>

      {/* Main Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Route Inputs & Preferences */}
        <div className="lg:col-span-1 space-y-6">
          <div className="glass-card p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-xl space-y-5">
            
            <div className="flex justify-between items-center pb-2 border-b border-zinc-200 dark:border-zinc-800">
              <h3 className="text-base font-black text-zinc-900 dark:text-white flex items-center space-x-2">
                <MapPin className="w-5 h-5 text-orange-500" />
                <span>Trip Configuration</span>
              </h3>
              <button
                onClick={handleSwapSourceAndDestination}
                title="Swap Source & Destination"
                className="p-2 rounded-xl bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-orange-500 hover:text-white transition"
              >
                <ArrowLeftRight className="w-4 h-4" />
              </button>
            </div>

            {/* Source Input */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <label className="text-[11px] font-black uppercase tracking-wider text-blue-600 dark:text-blue-400">
                  📍 Source (Origin Location)
                </label>
                <button
                  onClick={handleGetCurrentLocation}
                  disabled={isLocating}
                  className="text-[10px] font-bold text-orange-600 dark:text-orange-400 hover:underline flex items-center space-x-1"
                >
                  <RefreshCw className={`w-3 h-3 ${isLocating ? 'animate-spin' : ''}`} />
                  <span>Use GPS Location</span>
                </button>
              </div>
              <input
                type="text"
                value={sourceAddress}
                onChange={(e) => setSourceAddress(e.target.value)}
                placeholder="Enter starting address or landmark"
                className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-xs font-bold text-zinc-900 dark:text-white focus:outline-none focus:border-orange-500 shadow-sm"
              />
            </div>

            {/* Destination Selector */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-black uppercase tracking-wider text-rose-600 dark:text-rose-400">
                🏁 Destination (Restaurant or Address)
              </label>
              
              <select
                value={selectedRestaurantId}
                onChange={(e) => {
                  setSelectedRestaurantId(e.target.value);
                  setCustomDestination('');
                }}
                className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-xs font-bold text-zinc-900 dark:text-white focus:outline-none focus:border-orange-500 shadow-sm"
              >
                {restaurants.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name} — {r.address} ({r.distance_km} km)
                  </option>
                ))}
                <option value="">-- Custom Address / Landmark --</option>
              </select>

              {!selectedRestaurantId && (
                <input
                  type="text"
                  value={customDestination}
                  onChange={(e) => setCustomDestination(e.target.value)}
                  placeholder="Enter custom destination address"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-xs font-bold text-zinc-900 dark:text-white focus:outline-none focus:border-orange-500 shadow-sm mt-2"
                />
              )}
            </div>

            {/* Waypoint Pit-Stops */}
            <div className="space-y-2 pt-2">
              <label className="text-[11px] font-black uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                ☕ Add Pit-Stop Waypoints (Optional)
              </label>
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={newWaypoint}
                  onChange={(e) => setNewWaypoint(e.target.value)}
                  placeholder="e.g. Stop for Coffee / ATM"
                  className="flex-1 px-3 py-2 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-xs font-bold"
                />
                <button
                  onClick={handleAddWaypoint}
                  className="px-3 py-2 rounded-xl bg-orange-500 text-white font-bold text-xs hover:bg-orange-600 transition flex items-center space-x-1"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add</span>
                </button>
              </div>

              {waypoints.length > 0 && (
                <div className="space-y-1.5 pt-2">
                  {waypoints.map((wp, idx) => (
                    <div key={idx} className="flex justify-between items-center p-2 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-xs font-bold text-zinc-800 dark:text-zinc-200">
                      <span>Stop {idx + 1}: {wp}</span>
                      <button onClick={() => handleRemoveWaypoint(idx)} className="text-red-500 hover:text-red-700">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Travel Mode Buttons */}
            <div className="space-y-2 pt-2">
              <label className="text-[11px] font-black uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                🚀 Choose Mode of Transit
              </label>
              <div className="grid grid-cols-2 gap-2">
                {Object.entries(travelModeConfigs).map(([key, mode]) => {
                  const IconComp = mode.icon;
                  const isActive = travelMode === key;
                  return (
                    <button
                      key={key}
                      onClick={() => setTravelMode(key)}
                      className={`p-3 rounded-2xl text-xs font-black flex items-center space-x-2 transition border ${
                        isActive
                          ? 'bg-orange-500 text-white border-orange-600 shadow-lg'
                          : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-700 hover:border-orange-400'
                      }`}
                    >
                      <IconComp className="w-4 h-4" />
                      <span>{mode.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Open Google Maps Button */}
            <button
              onClick={handleLaunchGoogleMaps}
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-orange-500 to-rose-500 text-white font-black text-xs uppercase tracking-wider shadow-xl hover:opacity-95 transition flex items-center justify-center space-x-2"
            >
              <span>Launch Live Google Maps Navigation</span>
              <ExternalLink className="w-4 h-4" />
            </button>

          </div>
        </div>

        {/* Right Column: Visual Map Simulation & Turn-by-Turn Route */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Metrics Overview Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="p-4 rounded-3xl bg-blue-500/10 border border-blue-500/20 text-center">
              <span className="text-[10px] font-black text-blue-600 dark:text-blue-400 uppercase">Total Distance</span>
              <h4 className="text-xl font-black text-zinc-900 dark:text-white mt-1">{baseDistance} km</h4>
            </div>
            <div className="p-4 rounded-3xl bg-amber-500/10 border border-amber-500/20 text-center">
              <span className="text-[10px] font-black text-amber-600 dark:text-amber-400 uppercase">Estimated Duration</span>
              <h4 className="text-xl font-black text-zinc-900 dark:text-white mt-1">{calculatedMins} mins</h4>
            </div>
            <div className="p-4 rounded-3xl bg-emerald-500/10 border border-emerald-500/20 text-center">
              <span className="text-[10px] font-black text-emerald-600 dark:text-emerald-400 uppercase">Traffic Status</span>
              <h4 className="text-xl font-black text-emerald-600 dark:text-emerald-400 mt-1">Light Flow</h4>
            </div>
            <div className="p-4 rounded-3xl bg-purple-500/10 border border-purple-500/20 text-center">
              <span className="text-[10px] font-black text-purple-600 dark:text-purple-400 uppercase">Pit-Stops</span>
              <h4 className="text-xl font-black text-zinc-900 dark:text-white mt-1">{waypoints.length} Stops</h4>
            </div>
          </div>

          {/* Interactive Route Canvas Simulation */}
          <div className="glass-panel p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-xl space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-sm font-black uppercase tracking-wider text-zinc-500 dark:text-zinc-400 flex items-center space-x-2">
                <Compass className="w-4 h-4 text-orange-500 animate-spin-slow" />
                <span>Live Route Visualizer</span>
              </h3>
              <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-extrabold flex items-center space-x-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>GPS Signal Active</span>
              </span>
            </div>

            <div className="relative w-full h-80 rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-zinc-950 p-6 flex flex-col justify-between shadow-2xl">
              {/* Radar Grid Overlay */}
              <div className="absolute inset-0 bg-[radial-gradient(#f97316_1.5px,transparent_1.5px)] [background-size:24px_24px] opacity-25 pointer-events-none" />

              {/* Animated Vector Path */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none stroke-orange-500" strokeWidth="5" strokeDasharray="10 6">
                <path d="M 80 240 C 240 240, 280 60, 580 90" fill="none" className="animate-pulse" />
              </svg>

              {/* Source Pin */}
              <div className="absolute left-10 bottom-10 flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-2xl shadow-2xl font-bold text-xs border border-blue-400 z-10 animate-bounce">
                <MapPin className="w-4 h-4 text-blue-200" />
                <span>Origin: {sourceAddress.split('(')[0].trim()}</span>
              </div>

              {/* Waypoints Pins */}
              {waypoints.map((wp, idx) => (
                <div key={idx} className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center space-x-1.5 bg-amber-500 text-zinc-950 px-3 py-1.5 rounded-xl font-black text-[11px] shadow-lg border border-amber-300 z-10">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Pit-stop {idx + 1}: {wp}</span>
                </div>
              ))}

              {/* Destination Pin */}
              <div className="absolute right-10 top-10 flex items-center space-x-2 bg-rose-600 text-white px-4 py-2 rounded-2xl shadow-2xl font-bold text-xs border border-rose-400 z-10 animate-bounce">
                <Navigation className="w-4 h-4 text-rose-200" />
                <span>Destination: {destinationName}</span>
              </div>
            </div>
          </div>

          {/* Turn-by-Turn Navigation Steps */}
          <div className="glass-card p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-xl space-y-4">
            <h3 className="text-sm font-black uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              Turn-by-Turn Navigation Steps ({generatedSteps.length} Milestones)
            </h3>
            <div className="space-y-2.5">
              {generatedSteps.map((step, idx) => (
                <div key={idx} className="flex items-center space-x-3.5 p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700 text-xs font-bold text-zinc-800 dark:text-zinc-200">
                  <span className="w-7 h-7 rounded-full bg-orange-500 text-white font-black text-xs flex items-center justify-center shrink-0 shadow-md">
                    {idx + 1}
                  </span>
                  <span className="flex-1">{step}</span>
                  <ArrowRight className="w-4 h-4 text-zinc-400 shrink-0" />
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
