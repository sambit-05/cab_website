import React from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import { mockDrivers } from "../utils/mockData";
import {
  Navigation,
  Clock,
  Star,
  DollarSign,
  ChevronRight,
} from "lucide-react";

// Fix for default marker icon in Leaflet + React
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

let DefaultIcon = L.icon({
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

L.Marker.prototype.options.icon = DefaultIcon;

// Custom Driver Icon - Clean Ola Style
const createDriverIcon = () =>
  L.divIcon({
    className: "custom-div-icon",
    html: `<div style="background-color: #000; color: #fcd34d; padding: 6px; border-radius: 12px; border: 2px solid white; display: flex; align-items: center; justify-content: center; width: 34px; height: 34px; box-shadow: 0 4px 10px rgba(0,0,0,0.2);">🚕</div>`,
    iconSize: [34, 34],
    iconAnchor: [17, 34],
  });

const MapComponent = ({ onDriverSelect }) => {
  const center = [51.505, -0.09];

  return (
    <div className="w-full h-full relative overflow-hidden">
      <MapContainer
        center={center}
        zoom={13}
        scrollWheelZoom={true}
        style={{ height: "100%", width: "100%" }}
        zoomControl={false}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {mockDrivers.map((driver) => (
          <Marker
            key={driver.id}
            position={[driver.lat, driver.lng]}
            icon={createDriverIcon()}
            eventHandlers={{
              click: () => onDriverSelect(driver),
            }}
          >
            <Popup className="premium-popup">
              <div className="p-3 min-w-[180px]">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-extrabold text-lg text-black">
                    {driver.name}
                  </h3>
                  <div className="bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded-full text-[10px] font-black uppercase">
                    Near You
                  </div>
                </div>

                <div className="flex items-center gap-1 text-xs text-gray-500 mb-4">
                  <Star size={12} className="text-yellow-400 fill-yellow-400" />
                  <span className="font-bold">{driver.rating}</span>
                  <span>•</span>
                  <span>{driver.car}</span>
                </div>

                <div className="flex justify-between items-center bg-gray-50 p-3 rounded-xl mb-4">
                  <div className="flex items-center gap-2">
                    <Clock size={14} className="text-gray-400" />
                    <span className="text-sm font-bold">{driver.eta} min</span>
                  </div>
                  <div className="text-sm font-black text-black">
                    ${driver.price}
                  </div>
                </div>

                <button
                  onClick={() => onDriverSelect(driver)}
                  className="w-full bg-black text-white py-3 rounded-xl text-xs font-black flex items-center justify-center gap-2 hover:bg-gray-800 transition-colors"
                >
                  SELECT RIDE
                  <ChevronRight size={14} />
                </button>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>

      {/* Ola-style Floating Controls */}
      <div className="absolute top-6 right-6 z-[1000] flex flex-col gap-3">
        <button className="bg-white p-4 rounded-2xl shadow-xl border border-gray-100 hover:bg-gray-50 transition-all text-black">
          <Navigation size={20} />
        </button>
        <div className="bg-white p-1 rounded-2xl shadow-xl border border-gray-100 flex flex-col">
          <button className="p-4 hover:bg-gray-50 rounded-xl transition-all text-xl font-bold">
            +
          </button>
          <div className="mx-3 border-t border-gray-100"></div>
          <button className="p-4 hover:bg-gray-50 rounded-xl transition-all text-xl font-bold">
            -
          </button>
        </div>
      </div>
    </div>
  );
};

export default MapComponent;
