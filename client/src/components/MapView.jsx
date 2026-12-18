import React from 'react';
import { MapPin, Navigation, Star, Table } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function MapView({ restaurants = [], onSelectRestaurant }) {
  return (
    <div className="relative w-full rounded-3xl overflow-hidden border border-zinc-200 dark:border-zinc-800 shadow-xl bg-zinc-950 min-h-[450px] p-6 flex flex-col justify-between">
      
      {/* Background Stylized Map Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:24px_24px] opacity-15 pointer-events-none" />

      {/* Header Overlay */}
      <div className="relative z-10 flex flex-wrap justify-between items-center gap-4 bg-zinc-900/90 backdrop-blur-md p-4 rounded-2xl border border-zinc-800">
        <div className="flex items-center space-x-2 text-white">
          <Navigation className="w-5 h-5 text-orange-500 animate-pulse" />
          <h4 className="text-sm font-black tracking-tight">Interactive Restaurant Location Discovery</h4>
        </div>
        <span className="text-xs px-3 py-1 rounded-full bg-orange-500/20 text-orange-400 font-bold border border-orange-500/30">
          Showing {restaurants.length} Nearby Restaurants
        </span>
      </div>

      {/* Map Canvas with Restaurant Pins */}
      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 my-6">
        {restaurants.map((rest, idx) => (
          <div
            key={rest.id || idx}
            onClick={() => onSelectRestaurant && onSelectRestaurant(rest)}
            className="p-4 rounded-2xl bg-zinc-900/90 border border-zinc-800 text-white space-y-3 hover:border-orange-500 transition-all cursor-pointer group shadow-lg"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 rounded-full bg-orange-500 text-white font-black flex items-center justify-center text-xs shadow-md">
                  {idx + 1}
                </div>
                <div>
                  <h5 className="text-sm font-black tracking-tight group-hover:text-orange-400 transition-colors">
                    {rest.name}
                  </h5>
                  <p className="text-[10px] text-zinc-400">{rest.address}</p>
                </div>
              </div>
              <span className="text-xs font-black text-amber-400 flex items-center space-x-0.5">
                <Star className="w-3 h-3 fill-amber-400" />
                <span>{rest.rating}</span>
              </span>
            </div>

            <div className="flex justify-between items-center text-xs text-zinc-300 font-bold pt-2 border-t border-zinc-800">
              <span className="flex items-center space-x-1">
                <MapPin className="w-3.5 h-3.5 text-orange-500" />
                <span>{rest.distance_km || 2.1} km away</span>
              </span>

              <span className="text-emerald-400 font-extrabold flex items-center space-x-1">
                <Table className="w-3.5 h-3.5" />
                <span>{rest.available_tables_count || 5} Free</span>
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Map Navigation Footer */}
      <div className="relative z-10 flex justify-between items-center text-xs text-zinc-400 pt-3 border-t border-zinc-800">
        <span>📍 Center: Indiranagar, Bengaluru</span>
        <button
          onClick={() => window.open('https://maps.google.com', '_blank')}
          className="text-orange-400 hover:underline font-bold"
        >
          Open in Full Google Maps →
        </button>
      </div>

    </div>
  );
}
