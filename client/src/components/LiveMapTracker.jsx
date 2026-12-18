import React, { useState, useEffect } from 'react';
import { 
  Navigation, MapPin, Bike, Phone, MessageSquare, ShieldCheck, 
  BatteryCharging, Thermometer, Gauge, Clock, Play, Pause, FastForward, CheckCircle2, Sparkles, RefreshCw
} from 'lucide-react';

export default function LiveMapTracker({ orderId, restaurantName, deliveryAddress }) {
  const [driverProgress, setDriverProgress] = useState(35); // 0% to 100%
  const [isDriving, setIsDriving] = useState(true);
  const [simulationSpeed, setSimulationSpeed] = useState(1); // 1x | 2x | 4x
  const [telemetry, setTelemetry] = useState({
    speedKmh: 28,
    batteryPercent: 92,
    bagTempC: 64,
    distanceRemainingKm: 2.1,
    estimatedMins: 11
  });

  const driverInfo = {
    name: 'David Speed',
    rating: 4.9,
    trips: 1420,
    vehicle: 'TVS iQube Electric Scooter',
    plateNumber: 'KA 05 M 9988',
    phone: '+91 98765 43210',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200'
  };

  // Driver movement simulation loop
  useEffect(() => {
    let timer = null;
    if (isDriving && driverProgress < 100) {
      timer = setInterval(() => {
        setDriverProgress((prev) => {
          const next = Math.min(100, prev + 1 * simulationSpeed);
          const remDist = Math.max(0, (1 - next / 100) * 3.8).toFixed(1);
          const remMins = Math.max(0, Math.round((remDist / 25) * 60));
          const speed = next >= 100 ? 0 : Math.floor(22 + Math.random() * 12);
          
          setTelemetry((t) => ({
            ...t,
            speedKmh: speed,
            distanceRemainingKm: parseFloat(remDist),
            estimatedMins: remMins
          }));

          return next;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isDriving, driverProgress, simulationSpeed]);

  const handleToggleDrive = () => {
    setIsDriving(!isDriving);
  };

  const handleSimulateArrival = () => {
    setDriverProgress(100);
    setTelemetry((t) => ({
      ...t,
      speedKmh: 0,
      distanceRemainingKm: 0,
      estimatedMins: 0
    }));
  };

  const handleResetSimulation = () => {
    setDriverProgress(10);
    setIsDriving(true);
    setTelemetry({
      speedKmh: 28,
      batteryPercent: 92,
      bagTempC: 64,
      distanceRemainingKm: 3.4,
      estimatedMins: 14
    });
  };

  // Calculate SVG path coordinates based on progress
  const pathX = 60 + (driverProgress / 100) * 480;
  const pathY = 220 - Math.sin((driverProgress / 100) * Math.PI) * 120;

  const currentStepText = 
    driverProgress < 20 ? 'Order Being Prepared at Kitchen' :
    driverProgress < 40 ? 'Driver Pickup Confirmed & En Route' :
    driverProgress < 85 ? 'On the Expressway towards your Home' :
    driverProgress < 100 ? 'Arriving at your Apartment Complex' :
    '🎉 Order Delivered Hot & Fresh!';

  return (
    <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-2xl space-y-6 bg-white dark:bg-zinc-950">
      
      {/* Top Telemetry Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-zinc-200 dark:border-zinc-800">
        <div>
          <div className="flex items-center space-x-2 text-xs font-black uppercase tracking-wider text-orange-600 dark:text-orange-400">
            <Navigation className="w-4 h-4 animate-spin-slow" />
            <span>Real-Time GPS Telemetry Tracker</span>
          </div>
          <h2 className="text-2xl font-black text-zinc-900 dark:text-white mt-0.5">
            Order #{orderId || 'ORD-98421'} Status
          </h2>
        </div>

        <div className="flex items-center space-x-2">
          <span className="px-3.5 py-1.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-black text-xs border border-emerald-500/20 flex items-center space-x-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
            <span>{currentStepText}</span>
          </span>
        </div>
      </div>

      {/* Telemetry Dashboard Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-3.5 rounded-2xl bg-blue-500/10 border border-blue-500/20 text-center">
          <span className="text-[10px] font-black uppercase text-blue-600 dark:text-blue-400 flex items-center justify-center space-x-1">
            <Gauge className="w-3.5 h-3.5" />
            <span>Driver Speed</span>
          </span>
          <h4 className="text-xl font-black text-zinc-900 dark:text-white mt-1">{telemetry.speedKmh} km/h</h4>
        </div>

        <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-center">
          <span className="text-[10px] font-black uppercase text-amber-600 dark:text-amber-400 flex items-center justify-center space-x-1">
            <Clock className="w-3.5 h-3.5" />
            <span>ETA Countdown</span>
          </span>
          <h4 className="text-xl font-black text-zinc-900 dark:text-white mt-1">
            {driverProgress >= 100 ? 'ARRIVED' : `${telemetry.estimatedMins} mins`}
          </h4>
        </div>

        <div className="p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-center">
          <span className="text-[10px] font-black uppercase text-emerald-600 dark:text-emerald-400 flex items-center justify-center space-x-1">
            <Thermometer className="w-3.5 h-3.5" />
            <span>Thermal Bag Temp</span>
          </span>
          <h4 className="text-xl font-black text-emerald-600 dark:text-emerald-400 mt-1">{telemetry.bagTempC}°C Hot</h4>
        </div>

        <div className="p-3.5 rounded-2xl bg-purple-500/10 border border-purple-500/20 text-center">
          <span className="text-[10px] font-black uppercase text-purple-600 dark:text-purple-400 flex items-center justify-center space-x-1">
            <BatteryCharging className="w-3.5 h-3.5" />
            <span>EV Scooter Battery</span>
          </span>
          <h4 className="text-xl font-black text-zinc-900 dark:text-white mt-1">{telemetry.batteryPercent}%</h4>
        </div>
      </div>

      {/* High-Tech Radar Vector GPS Map Canvas */}
      <div className="relative w-full h-72 rounded-3xl overflow-hidden border-2 border-orange-500/30 bg-zinc-950 p-6 flex flex-col justify-between shadow-2xl">
        
        {/* Glowing Grid Background Pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(#f97316_1.5px,transparent_1.5px)] [background-size:24px_24px] opacity-25 pointer-events-none" />

        {/* Vector Route Curve */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none stroke-orange-500" strokeWidth="5" strokeDasharray="10 6">
          <path d="M 60 220 C 200 40, 360 40, 540 220" fill="none" className="animate-pulse" />
        </svg>

        {/* Origin Restaurant Pin */}
        <div className="absolute left-8 bottom-8 flex items-center space-x-2 bg-blue-600 text-white px-3.5 py-1.5 rounded-xl shadow-2xl font-bold text-xs border border-blue-400 z-10">
          <MapPin className="w-4 h-4 text-blue-200" />
          <span>Kitchen: {restaurantName || 'Spicy Truffle Bistro'}</span>
        </div>

        {/* Live Animated Driver Pulse Marker */}
        <div
          className="absolute z-20 transition-all duration-700 ease-out flex items-center space-x-2 bg-gradient-to-r from-orange-500 to-amber-500 text-white px-3.5 py-1.5 rounded-2xl shadow-2xl font-black text-xs border-2 border-white dark:border-zinc-900 animate-bounce"
          style={{ left: `${Math.min(80, Math.max(10, (driverProgress / 100) * 80))}%`, top: `${driverProgress >= 100 ? 70 : 35}%` }}
        >
          <Bike className="w-4 h-4 text-white animate-pulse" />
          <span>David ({driverProgress}%)</span>
        </div>

        {/* Destination Customer Home Pin */}
        <div className="absolute right-8 bottom-8 flex items-center space-x-2 bg-rose-600 text-white px-3.5 py-1.5 rounded-xl shadow-2xl font-bold text-xs border border-rose-400 z-10">
          <Navigation className="w-4 h-4 text-rose-200" />
          <span>Delivery: {deliveryAddress || 'Your Address'}</span>
        </div>
      </div>

      {/* Driver Simulation Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
        <div className="flex items-center space-x-2">
          <button
            onClick={handleToggleDrive}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold text-white shadow-md flex items-center space-x-1.5 ${isDriving ? 'bg-amber-500 hover:bg-amber-600' : 'bg-emerald-500 hover:bg-emerald-600'}`}
          >
            {isDriving ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            <span>{isDriving ? 'Pause Simulation' : 'Resume Driver'}</span>
          </button>

          <button
            onClick={() => setSimulationSpeed(simulationSpeed === 1 ? 2 : simulationSpeed === 2 ? 4 : 1)}
            className="px-3.5 py-2 rounded-xl bg-zinc-200 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 font-bold text-xs flex items-center space-x-1.5 hover:bg-orange-500 hover:text-white transition"
          >
            <FastForward className="w-4 h-4" />
            <span>Speed: {simulationSpeed}x</span>
          </button>

          <button
            onClick={handleResetSimulation}
            className="p-2 rounded-xl bg-zinc-200 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 hover:bg-orange-500 hover:text-white transition"
            title="Reset Simulation"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>

        <button
          onClick={handleSimulateArrival}
          className="px-4 py-2 rounded-xl bg-gradient-to-r from-orange-500 to-rose-500 text-white font-black text-xs uppercase tracking-wider shadow-md hover:opacity-95 transition"
        >
          Simulate Instant Arrival
        </button>
      </div>

      {/* Driver Info Card */}
      <div className="p-6 rounded-3xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
        
        <div className="flex items-center space-x-4">
          <img
            src={driverInfo.avatar}
            alt={driverInfo.name}
            className="w-16 h-16 rounded-2xl object-cover border-2 border-orange-500 shadow-md shrink-0"
          />
          <div>
            <div className="flex items-center space-x-2">
              <h4 className="text-lg font-black text-zinc-900 dark:text-white">{driverInfo.name}</h4>
              <span className="px-2 py-0.5 rounded-md bg-amber-500/20 text-amber-600 dark:text-amber-400 font-black text-[10px]">
                ⭐ {driverInfo.rating} ({driverInfo.trips} Deliveries)
              </span>
            </div>
            <p className="text-xs font-bold text-zinc-500 mt-0.5">{driverInfo.vehicle} • <span className="font-mono">{driverInfo.plateNumber}</span></p>
          </div>
        </div>

        <div className="flex items-center space-x-2 w-full sm:w-auto">
          <button
            onClick={() => window.open(`tel:${driverInfo.phone}`)}
            className="flex-1 sm:flex-initial px-5 py-3 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-black text-xs uppercase tracking-wider shadow-lg flex items-center justify-center space-x-2"
          >
            <Phone className="w-4 h-4" />
            <span>Call Driver</span>
          </button>

          <button
            onClick={() => alert(`Opening chat window with driver ${driverInfo.name}`)}
            className="flex-1 sm:flex-initial px-5 py-3 rounded-2xl bg-zinc-200 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 hover:bg-zinc-300 dark:hover:bg-zinc-700 font-bold text-xs flex items-center justify-center space-x-2"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Send Message</span>
          </button>
        </div>

      </div>

    </div>
  );
}
