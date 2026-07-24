import React, { useEffect, useRef, useState } from 'react';
import { MapPin, Navigation, User, Landmark } from 'lucide-react';

export default function MapContainer({ center, markers = [], scanRadius = 150 }) {
  const canvasRef = useRef(null);
  const [pulseScale, setPulseScale] = useState(0);

  // Radar sweep animation helper
  useEffect(() => {
    let animationId;
    const animate = () => {
      setPulseScale((prev) => (prev >= 1 ? 0 : prev + 0.005));
      animationId = requestAnimationFrame(animate);
    };
    animate();
    return () => cancelAnimationFrame(animationId);
  }, []);

  return (
    <div className="relative w-full h-[320px] bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 shadow-inner group">
      
      {/* High-tech Blueprint background grid */}
      <div 
        className="absolute inset-0 opacity-15"
        style={{
          backgroundImage: 'radial-gradient(#3B82F6 1px, transparent 1px), linear-gradient(rgba(59, 130, 246, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(59, 130, 246, 0.05) 1px, transparent 1px)',
          backgroundSize: '20px 20px, 40px 40px, 40px 40px'
        }}
      />

      {/* Radar sweep light effect */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
        <div 
          className="absolute w-[280px] h-[280px] rounded-full border border-primary/20 bg-primary/5 relative overflow-hidden"
          style={{ transform: 'scale(1)' }}
        >
          {/* Radar Sweep Line */}
          <div className="absolute inset-0 origin-center radar-sweep pointer-events-none"
               style={{
                 background: 'conic-gradient(from 0deg, rgba(37, 99, 235, 0.15) 0deg, rgba(37, 99, 235, 0) 90deg)'
               }}
          />
          {/* Radial Pulse */}
          <div 
            className="absolute inset-0 rounded-full border border-primary/40 pointer-events-none"
            style={{
              transform: `scale(${pulseScale})`,
              opacity: 1 - pulseScale
            }}
          />
          <div 
            className="absolute inset-0 rounded-full border border-primary/20 pointer-events-none"
            style={{
              transform: `scale(${Math.max(0, pulseScale - 0.5)})`,
              opacity: 1 - Math.max(0, pulseScale - 0.5)
            }}
          />
        </div>
      </div>

      {/* Map coordinates visual HUD */}
      <div className="absolute top-3 left-3 bg-slate-900/80 border border-slate-700/50 backdrop-blur-md px-2.5 py-1 rounded-lg text-[9px] text-slate-400 font-mono">
        LOC: {center.lat.toFixed(4)}°N , {center.lng.toFixed(4)}°W
      </div>

      {/* Center user location marker */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center">
        <div className="relative">
          <div className="absolute -inset-2 bg-primary/30 rounded-full animate-ping" />
          <div className="bg-primary text-white p-2 rounded-full shadow-lg border-2 border-white relative">
            <User className="h-4 w-4" />
          </div>
        </div>
        <span className="bg-slate-900 text-white text-[9px] font-bold px-2 py-0.5 rounded-full mt-1.5 shadow-md border border-slate-700">
          You (Patient)
        </span>
      </div>

      {/* Plotted nearby markers */}
      {markers.map((marker, index) => {
        // Calculate standard visual offsets based on coordinate differences
        // Multiplying by scaling factors to display nicely within the 320px frame
        const latDiff = marker.lat - center.lat;
        const lngDiff = marker.lng - center.lng;
        
        // 0.01 coordinate diff maps to roughly 80 pixels
        const topOffset = 50 - (latDiff * 6000); // Inverse since latitude decreases downwards visually
        const leftOffset = 50 + (lngDiff * 6000);

        // Clamp offsets within 10% to 90% boundary of container to prevent clipping
        const clampedTop = Math.max(15, Math.min(85, topOffset));
        const clampedLeft = Math.max(15, Math.min(85, leftOffset));

        return (
          <div 
            key={index} 
            className="absolute z-10 flex flex-col items-center -translate-x-1/2 -translate-y-1/2 transition-all duration-700 ease-out hover:z-20"
            style={{ top: `${clampedTop}%`, left: `${clampedLeft}%` }}
          >
            <div className="relative group">
              <div className={`absolute -inset-1.5 rounded-full animate-pulse opacity-50 ${
                marker.type === 'donor' ? 'bg-red-500' : marker.type === 'bloodbank' ? 'bg-primary' : 'bg-amber-500'
              }`} />
              
              <div className={`p-1.5 rounded-full border-2 border-slate-900 shadow-md ${
                marker.type === 'donor' 
                  ? 'bg-red-500 text-white' 
                  : marker.type === 'bloodbank' 
                    ? 'bg-primary text-white' 
                    : 'bg-amber-500 text-white'
              }`}>
                {marker.type === 'bloodbank' ? (
                  <Landmark className="h-3.5 w-3.5" />
                ) : marker.type === 'donor' ? (
                  <span className="text-[9px] font-extrabold leading-none">{marker.label || "O-"}</span>
                ) : (
                  <MapPin className="h-3.5 w-3.5" />
                )}
              </div>

              {/* Hover distance tooltips */}
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 hidden group-hover:flex flex-col items-center pointer-events-none">
                <div className="bg-slate-950 text-white border border-slate-800 text-[10px] py-1 px-2.5 rounded-lg shadow-xl whitespace-nowrap">
                  <span className="font-semibold text-[11px] block text-center">{marker.name}</span>
                  <span className="text-slate-400 block text-center">{marker.distance} km away</span>
                </div>
                <div className="w-1.5 h-1.5 bg-slate-950 rotate-45 -mt-1 border-r border-b border-slate-800" />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
