import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import MapComponent from "../components/MapComponent";
import {
  Search,
  MapPin,
  Clock,
  Star,
  Shield,
  CreditCard,
  ChevronRight,
  Car,
  Navigation,
  Calendar,
  Zap,
  Info,
} from "lucide-react";
import { mockDrivers } from "../utils/mockData";

const HomePage = () => {
  const [selectedDriver, setSelectedDriver] = useState(null);
  const [pickup, setPickup] = useState("");
  const [destination, setDestination] = useState("");
  const [activeTab, setActiveTab] = useState("daily");

  const rideTypes = [
    {
      id: 1,
      name: "Mini",
      desc: "Reliable hatchbacks",
      price: 1.2,
      icon: "🚗",
    },
    {
      id: 2,
      name: "Prime Sedan",
      desc: "Top rated sedans",
      price: 1.5,
      icon: "🚕",
    },
    {
      id: 3,
      name: "Prime SUV",
      desc: "6 seater top rated",
      price: 2.2,
      icon: "🚐",
    },
    { id: 4, name: "Luxury", desc: "High-end comfort", price: 3.5, icon: "🏎️" },
  ];

  return (
    <div className="pt-20 min-h-screen bg-white">
      {/* Booking Form Overlay Section (Ola Style) */}
      <div className="relative z-[1000] max-w-7xl mx-auto px-6 lg:px-12 -mb-12">
        <div className="lg:w-[450px] bg-white rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-gray-100 p-8">
          <div className="flex gap-8 border-b border-gray-100 mb-8">
            {["daily", "rentals", "outstation"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-4 text-sm font-bold capitalize relative transition-colors ${
                  activeTab === tab ? "text-black" : "text-gray-400"
                }`}
              >
                {tab}
                {activeTab === tab && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute bottom-0 left-0 right-0 h-1 bg-yellow-400 rounded-full"
                  />
                )}
              </button>
            ))}
          </div>

          <div className="space-y-4">
            <div className="relative">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full border-2 border-green-500 bg-white z-10"></div>
              <input
                type="text"
                placeholder="Current location"
                value={pickup}
                onChange={(e) => setPickup(e.target.value)}
                className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-5 pl-12 pr-4 text-sm font-semibold focus:bg-white focus:ring-2 focus:ring-yellow-400 transition-all outline-none"
              />
            </div>

            <div className="relative">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full border-2 border-yellow-500 bg-white z-10"></div>
              <input
                type="text"
                placeholder="Enter destination"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-5 pl-12 pr-4 text-sm font-semibold focus:bg-white focus:ring-2 focus:ring-yellow-400 transition-all outline-none"
              />
            </div>

            <button className="w-full bg-black text-white py-5 rounded-2xl font-black text-lg hover:scale-[1.02] transition-transform active:scale-95 shadow-xl shadow-black/10">
              SEARCH SKYCAB
            </button>
          </div>

          <div className="mt-8 pt-8 border-t border-gray-100">
            <div className="flex items-center justify-between mb-4 px-2">
              <h3 className="font-bold text-gray-400 uppercase text-[10px] tracking-widest">
                Recommended
              </h3>
              <Info size={14} className="text-gray-300" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              {rideTypes.slice(0, 2).map((ride) => (
                <button
                  key={ride.id}
                  onClick={() =>
                    setSelectedDriver(mockDrivers.find((d) => d.id === ride.id))
                  }
                  className="flex flex-col items-center gap-4 p-5 rounded-[32px] bg-gray-50 border border-transparent hover:border-yellow-400 hover:bg-white hover:shadow-xl transition-all text-center group"
                >
                  <span className="text-4xl group-hover:scale-110 transition-transform mb-1">
                    {ride.icon}
                  </span>
                  <div className="flex flex-col gap-0.5">
                    <p className="text-[13px] font-black leading-tight">
                      {ride.name}
                    </p>
                    <p className="text-[9px] font-bold text-gray-400 uppercase tracking-tight">
                      Low cost
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Map Section */}
      <div className="h-[750px] w-full relative">
        <MapComponent onDriverSelect={setSelectedDriver} />

        {/* Floating Driver Info / List Overlay */}
        <AnimatePresence>
          {selectedDriver && (
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 50 }}
              className="absolute right-12 top-12 z-[1000] w-[400px] bg-white rounded-3xl shadow-2xl border border-gray-100 p-8"
            >
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-2xl font-black">{selectedDriver.name}</h3>
                  <div className="flex items-center gap-2 text-gray-400 mt-1">
                    <Star
                      size={14}
                      className="text-yellow-400 fill-yellow-400"
                    />
                    <span className="text-sm font-bold text-gray-600">
                      {selectedDriver.rating}
                    </span>
                    <span>•</span>
                    <span className="text-sm">{selectedDriver.car}</span>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedDriver(null)}
                  className="bg-gray-100 p-2 rounded-full hover:bg-gray-200"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="bg-green-50 p-4 rounded-2xl flex flex-col items-center text-center">
                  <Clock size={20} className="text-green-600 mb-1" />
                  <p className="text-xs font-bold text-gray-400 uppercase">
                    Arriving In
                  </p>
                  <p className="text-xl font-black text-green-700">
                    {selectedDriver.eta} min
                  </p>
                </div>
                <div className="bg-blue-50 p-4 rounded-2xl flex flex-col items-center text-center">
                  <span className="text-xl text-blue-700 font-black">
                    ${selectedDriver.price}
                  </span>
                  <p className="text-xs font-bold text-gray-400 uppercase">
                    Est. Price
                  </p>
                  <p className="text-[10px] font-bold text-blue-400">
                    Cash/Card
                  </p>
                </div>
              </div>

              <button className="w-full bg-black text-white py-5 rounded-2xl font-black text-lg hover:bg-gray-900 transition-all flex items-center justify-center gap-3">
                CONFIRM BOOKING
                <ChevronRight size={24} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Live Tracking Status Bar */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-[1000] bg-white/90 backdrop-blur-md px-8 py-4 rounded-full shadow-2xl border border-white/20 flex items-center gap-8">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
            <span className="text-xs font-bold uppercase tracking-tighter">
              {mockDrivers.length} Cabs available near you
            </span>
          </div>
          <div className="h-4 w-[1px] bg-gray-200"></div>
          <div className="flex items-center gap-2">
            <Zap size={14} className="text-yellow-500" />
            <span className="text-xs font-bold">Fastest pickup 3 min</span>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="max-w-7xl mx-auto px-6 py-24 grid grid-cols-1 md:grid-cols-3 gap-12">
        <div className="space-y-4">
          <div className="bg-yellow-100 w-16 h-16 rounded-2xl flex items-center justify-center">
            <Shield size={32} className="text-yellow-600" />
          </div>
          <h3 className="text-2xl font-black">SkyCab Insure</h3>
          <p className="text-gray-500">
            Ride with complete peace of mind. Every SkyCab ride is insured for
            your safety and comfort.
          </p>
        </div>
        <div className="space-y-4">
          <div className="bg-green-100 w-16 h-16 rounded-2xl flex items-center justify-center">
            <Zap size={32} className="text-green-600" />
          </div>
          <h3 className="text-2xl font-black">SkyCab Electric</h3>
          <p className="text-gray-500">
            Go green with our new fleet of premium electric vehicles. Zero
            emissions, zero noise, pure comfort.
          </p>
        </div>
        <div className="space-y-4">
          <div className="bg-blue-100 w-16 h-16 rounded-2xl flex items-center justify-center">
            <Car size={32} className="text-blue-600" />
          </div>
          <h3 className="text-2xl font-black">SkyCab Prime</h3>
          <p className="text-gray-500">
            Professional drivers and top-rated vehicles for your daily commute
            and important meetings.
          </p>
        </div>
      </div>
    </div>
  );
};

// Simple X icon for close button
const X = ({ size }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="3"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M18 6 6 18M6 6l12 12" />
  </svg>
);

export default HomePage;
