import React from 'react';
import { Calendar, MapPin, Sparkles, Utensils, Users, Ticket } from 'lucide-react';

export default function FoodEventsPage() {
  const events = [
    {
      id: '1',
      title: 'Salem Gourmet Biryani & Spice Masterclass',
      category: 'Masterclass',
      date: 'This Saturday, 5:00 PM',
      location: 'Grand Spice House, Salem Central',
      price: '₹299',
      image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80',
      description: 'Learn authentic Dum Biryani layering techniques from 5-star Master Chefs with tasting sessions.'
    },
    {
      id: '2',
      title: 'Artisanal Woodfired Pizza & Cheese Festival',
      category: 'Food Festival',
      date: 'Next Sunday, 6:30 PM',
      location: 'Bella Italia Bistro, Fairlands',
      price: '₹499',
      image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80',
      description: 'Taste over 12 varieties of handmade sourdough pizzas and imported mozzarella pairing.'
    },
    {
      id: '3',
      title: 'Organic Vegan & Superfood Tasting Evening',
      category: 'Tasting Workshop',
      date: 'Sep 28, 4:00 PM',
      location: 'Green Leaf Cafe, Yercaud Foothills',
      price: 'Free Entry',
      image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80',
      description: 'Discover plant-based cold pressed juices, vegan Buddha bowls, and raw sugar-free desserts.'
    }
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 animate-fadeIn text-slate-800 dark:text-white">
      
      {/* Header */}
      <div className="p-8 rounded-3xl bg-gradient-to-r from-orange-600 via-amber-500 to-rose-500 text-white shadow-2xl space-y-3">
        <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider">
          <Calendar className="w-4 h-4 text-amber-200" />
          <span>Local Culinary Experiences</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
          AI Food Events & Festivals 🎟️
        </h1>
        <p className="text-sm sm:text-base font-semibold text-orange-100 max-w-xl">
          Curated culinary workshops, tasting festivals, and chef masterclasses recommended based on your personal flavor profile.
        </p>
      </div>

      {/* Events List */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {events.map((event) => (
          <div key={event.id} className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-lg flex flex-col justify-between group hover:shadow-2xl transition">
            <div>
              <div className="relative h-48 overflow-hidden">
                <img src={event.image} alt={event.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-orange-500 text-white font-black text-[10px] uppercase shadow">
                  {event.category}
                </span>
                <span className="absolute bottom-3 right-3 px-3 py-1 rounded-xl bg-black/70 backdrop-blur-md text-white font-black text-xs">
                  {event.price}
                </span>
              </div>

              <div className="p-5 space-y-2">
                <h3 className="font-black text-lg group-hover:text-orange-500 transition">{event.title}</h3>
                <p className="text-xs text-slate-500 line-clamp-2">{event.description}</p>

                <div className="pt-2 space-y-1 text-xs font-bold text-slate-400">
                  <p className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5 text-orange-500" /> {event.date}</p>
                  <p className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-orange-500" /> {event.location}</p>
                </div>
              </div>
            </div>

            <div className="p-5 pt-0">
              <button
                onClick={() => alert(`RSVP confirmed for ${event.title}! Event details sent to your registered email.`)}
                className="w-full py-2.5 bg-orange-500/10 hover:bg-orange-500 text-orange-600 hover:text-white font-bold text-xs rounded-2xl flex items-center justify-center gap-1.5 transition"
              >
                <Ticket className="w-4 h-4" /> Reserve Free Pass
              </button>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
