import React, { useState, useContext } from 'react';
import { AppContext } from '../../context/AppContext';
import { AlertCircle, Phone, Navigation, Siren, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function FloatingSOS() {
  const { triggerSOS, userCoords } = useContext(AppContext);
  const [open, setOpen] = useState(false);
  const [lastAction, setLastAction] = useState(null);

  const handleAction = (type, label) => {
    triggerSOS(type);
    setLastAction(label);
    setTimeout(() => {
      setLastAction(null);
      setOpen(false);
    }, 2000);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3 font-sans">
      
      {/* Expanded Menu Options */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 15 }}
            className="flex flex-col gap-2 bg-slate-900 border border-slate-800 p-3 rounded-2xl shadow-2xl w-60"
          >
            <div className="text-center pb-2 border-b border-slate-800">
              <span className="text-[10px] font-bold text-red-500 uppercase tracking-wider">Emergency Actions</span>
            </div>
            
            {lastAction ? (
              <div className="flex flex-col items-center gap-1.5 py-4 text-emerald-400">
                <Check className="h-8 w-8 stroke-[3]" />
                <span className="text-xs font-bold">{lastAction} Dispatched!</span>
              </div>
            ) : (
              <div className="flex flex-col gap-1.5">
                <button
                  onClick={() => handleAction('ambulance', 'Ambulance')}
                  className="flex items-center gap-2.5 w-full text-left px-3 py-2 rounded-xl text-xs font-semibold text-white bg-red-600 hover:bg-red-700 transition-colors"
                >
                  <Siren className="h-4 w-4 shrink-0" />
                  <span>Request Ambulance Visit</span>
                </button>
                
                <button
                  onClick={() => handleAction('doctor', 'Emergency Doctor')}
                  className="flex items-center gap-2.5 w-full text-left px-3 py-2 rounded-xl text-xs font-semibold text-white bg-amber-600 hover:bg-amber-700 transition-colors"
                >
                  <Phone className="h-4 w-4 shrink-0" />
                  <span>Emergency Home Doctor</span>
                </button>
                
                <button
                  onClick={() => handleAction('SOS', 'GPS SOS Alert')}
                  className="flex items-center gap-2.5 w-full text-left px-3 py-2 rounded-xl text-xs font-semibold text-white bg-slate-800 hover:bg-slate-700 transition-colors"
                >
                  <Navigation className="h-4 w-4 shrink-0 text-primary" />
                  <span>Broadcast GPS Location</span>
                </button>
                <div className="text-[9px] text-slate-500 text-center mt-1">
                  GPS: {userCoords.lat.toFixed(4)}, {userCoords.lng.toFixed(4)}
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Floating SOS Trigger */}
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 px-4 py-3 rounded-full bg-red-500 text-white font-bold text-sm shadow-xl hover:bg-red-600 transition-all hover:scale-105 active:scale-95 sos-glow"
      >
        <AlertCircle className="h-5 w-5 fill-white text-red-500 animate-pulse" />
        <span>SOS EMERGENCY</span>
      </button>

    </div>
  );
}
