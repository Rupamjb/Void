"use client";

/**
 * Lightweight placeholder that reserves space for a Mapbox map.
 * Replace with your real Mapbox GL component later.
 */
export default function MapCard({ lat, lng, zoom }: { lat: number; lng: number; zoom: number }) {
  return (
    <div className="w-full h-64 rounded-[20px] overflow-hidden relative bg-gradient-to-br from-slate-800 to-slate-900">
      <div className="absolute inset-0 grid place-items-center text-white/70 text-sm">
        Mapbox Preview — lat {lat}, lng {lng}, zoom {zoom}
      </div>
    </div>
  );
}
