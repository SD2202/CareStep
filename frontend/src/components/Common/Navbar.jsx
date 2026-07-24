import React, { useContext, useState } from 'react';
import { AppContext } from '../../context/AppContext';
import { Bell, HeartPulse, MapPin, Menu, X, Trash2, ShieldAlert } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const {
    currentPage,
    setCurrentPage,
    notifications,
    markNotificationsRead,
    clearNotifications,
    userCoords,
    setMockUserLocation,
    currentUser,
    currentRole,
    logout
  } = useContext(AppContext);

  const [notifOpen, setNotifOpen] = useState(false);
  const [locOpen, setLocOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const unreadCount = notifications.filter(n => !n.read).length;

  const mockLocations = [
    { name: "Ashok Nagar (Default)", lat: 12.9755, lng: 77.6020 },
    { name: "Indiranagar 100 Ft Rd", lat: 12.9782, lng: 77.6412 },
    { name: "Koramangala 4th Block", lat: 12.9352, lng: 77.6244 },
    { name: "Jayanagar 4th Block", lat: 12.9307, lng: 77.5824 }
  ];

  const handleLocationSelect = (loc) => {
    setMockUserLocation(loc.lat, loc.lng);
    setLocOpen(false);
  };

  // Dynamic navigation items based on active role
  const getNavItems = () => {
    const baseItems = [{ id: 'landing', label: 'Home' }];
    
    if (!currentRole) {
      return [...baseItems, { id: 'services', label: 'Find Services' }];
    }
    if (currentRole === 'user') {
      return [
        ...baseItems,
        { id: 'services', label: 'Find Services' },
        { id: 'user-dashboard', label: 'My Dashboard' }
      ];
    }
    if (currentRole === 'doctor') {
      return [
        ...baseItems,
        { id: 'user-dashboard', label: 'My Clinical Queue' }
      ];
    }
    if (currentRole === 'nurse') {
      return [
        ...baseItems,
        { id: 'user-dashboard', label: 'My Patient Checklist' }
      ];
    }
    if (currentRole === 'blood_bank') {
      return [
        ...baseItems,
        { id: 'user-dashboard', label: 'My Blood Bank' }
      ];
    }
    if (currentRole === 'admin') {
      return [
        ...baseItems,
        { id: 'admin-dashboard', label: 'Admin Portal' }
      ];
    }
    return baseItems;
  };

  const activeNavItems = getNavItems();

  return (
    <nav className="sticky top-0 z-50 bg-white/85 backdrop-blur-md border-b border-accent-soft/80 shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setCurrentPage('landing')}>
            <div className="bg-primary/10 p-2 rounded-xl text-primary blue-glow">
              <HeartPulse className="h-6 w-6" />
            </div>
            <span className="font-sans font-bold text-xl tracking-tight text-dark">
              Care<span className="text-primary">Step</span>
            </span>
            
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-1">
            {activeNavItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setCurrentPage(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                  currentPage === item.id
                    ? 'bg-accent-soft text-primary font-semibold'
                    : 'text-dark-muted hover:text-primary hover:bg-slate-50'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Location Picker & Notification & SOS */}
          <div className="hidden md:flex items-center gap-4">
            
            {/* Location Selector */}
            <div className="relative">
              <button
                onClick={() => { setLocOpen(!locOpen); setNotifOpen(false); }}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 hover:border-primary/30 hover:bg-accent-soft/30 transition-all text-xs font-medium text-dark-muted"
              >
                <MapPin className="h-3.5 w-3.5 text-primary" />
                <span>
                  {mockLocations.find(l => Math.abs(l.lat - userCoords.lat) < 0.001)?.name || "Custom GPS"}
                </span>
              </button>

              <AnimatePresence>
                {locOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute right-0 mt-2 w-64 bg-white rounded-2xl border border-slate-100 shadow-premium p-2"
                  >
                    <p className="text-[10px] uppercase font-bold text-slate-400 px-3 py-1.5 tracking-wider">Set Search Center</p>
                    {mockLocations.map((loc, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleLocationSelect(loc)}
                        className="w-full text-left px-3 py-2 text-xs rounded-xl hover:bg-accent-soft hover:text-primary transition-all flex items-center justify-between"
                      >
                        <span>{loc.name}</span>
                        {Math.abs(loc.lat - userCoords.lat) < 0.001 && (
                          <div className="h-1.5 w-1.5 bg-primary rounded-full" />
                        )}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Notification Bell */}
            <div className="relative">
              <button
                onClick={() => {
                  setNotifOpen(!notifOpen);
                  setLocOpen(false);
                  if (!notifOpen) markNotificationsRead();
                }}
                className="relative p-2 rounded-xl hover:bg-slate-100 transition-all"
              >
                <Bell className="h-5 w-5 text-dark-muted hover:text-primary transition-colors" />
                {unreadCount > 0 && (
                  <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[9px] font-bold text-white leading-none">
                    {unreadCount}
                  </span>
                )}
              </button>

              <AnimatePresence>
                {notifOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute right-0 mt-2 w-80 bg-white rounded-2xl border border-slate-100 shadow-premium overflow-hidden"
                  >
                    <div className="flex justify-between items-center p-3.5 border-b border-slate-100 bg-slate-50">
                      <span className="font-semibold text-xs text-dark">Notifications</span>
                      <div className="flex gap-2">
                        <button
                          onClick={clearNotifications}
                          className="text-[10px] text-red-500 hover:underline flex items-center gap-0.5"
                        >
                          <Trash2 className="h-3 w-3" /> Clear
                        </button>
                      </div>
                    </div>
                    
                    <div className="max-h-72 overflow-y-auto">
                      {notifications.length === 0 ? (
                        <div className="p-6 text-center text-xs text-slate-400">
                          All caught up! No notifications.
                        </div>
                      ) : (
                        notifications.map((notif) => (
                          <div
                            key={notif.id}
                            className={`p-3.5 border-b border-slate-50 text-left transition-all ${
                              !notif.read ? 'bg-accent-soft/30' : ''
                            }`}
                          >
                            <div className="flex gap-2 items-start">
                              {notif.type === 'alert' ? (
                                <ShieldAlert className="h-4 w-4 text-red-500 shrink-0 mt-0.5" />
                              ) : (
                                <HeartPulse className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                              )}
                              <div>
                                <h4 className="font-semibold text-xs text-dark">{notif.title}</h4>
                                <p className="text-[11px] text-dark-muted mt-0.5 leading-relaxed">{notif.message}</p>
                                <span className="text-[9px] text-slate-400 block mt-1">{notif.time}</span>
                              </div>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            
            {/* Authenticated Profile or Get Started */}
            {currentUser ? (
              <div className="flex items-center gap-3">
                <div className="flex flex-col items-end">
                  <p className="text-[10.5px] font-extrabold text-dark leading-none">{currentUser.name}</p>
                  <span className="text-[8px] font-extrabold bg-accent-soft text-primary px-1.5 py-0.5 rounded uppercase mt-1 border border-accent-light">
                    {currentRole}
                  </span>
                </div>
                <button
                  onClick={logout}
                  className="bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 px-3 py-1.5 rounded-xl text-[10px] font-extrabold shadow-sm transition-all hover:scale-103 active:scale-95 cursor-pointer"
                >
                  Logout
                </button>
              </div>
            ) : (
              <button
                onClick={() => setCurrentPage('login')}
                className="bg-primary hover:bg-primary-hover text-white px-[18px] py-2 rounded-xl text-xs font-bold shadow-md transition-all hover:scale-105 active:scale-95 cursor-pointer"
              >
                Get Started
              </button>
            )}
          </div>

          {/* Mobile menu toggle */}
          <div className="md:hidden flex items-center gap-3">
            {/* Location selector for mobile */}
            <button
              onClick={() => setLocOpen(!locOpen)}
              className="p-2 rounded-xl hover:bg-slate-100 transition-all text-dark-muted"
            >
              <MapPin className="h-4 w-4" />
            </button>

            {/* Notification bell for mobile */}
            <button
              onClick={() => {
                setCurrentPage('user-dashboard');
                markNotificationsRead();
              }}
              className="relative p-2 rounded-xl hover:bg-slate-100 transition-all text-dark-muted"
            >
              <Bell className="h-4 w-4" />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 flex h-3 w-3 items-center justify-center rounded-full bg-red-500 text-[8px] font-bold text-white">
                  {unreadCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl hover:bg-slate-100 text-dark"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Location Selector List */}
      <AnimatePresence>
        {locOpen && (
          <div className="md:hidden border-t border-slate-100 bg-white px-4 py-3 shadow-inner">
            <p className="text-[10px] uppercase font-bold text-slate-400 mb-2">Set Search Center</p>
            <div className="grid grid-cols-2 gap-2">
              {mockLocations.map((loc, idx) => (
                <button
                  key={idx}
                  onClick={() => handleLocationSelect(loc)}
                  className={`px-3 py-2 text-[11px] rounded-xl border text-left flex items-center justify-between ${
                    Math.abs(loc.lat - userCoords.lat) < 0.001
                      ? 'border-primary bg-accent-soft text-primary font-semibold'
                      : 'border-slate-100 bg-slate-50 text-dark-muted'
                  }`}
                >
                  <span>{loc.name.split(" (")[0]}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </AnimatePresence>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-slate-100 shadow-lg overflow-hidden"
          >
            <div className="px-2 pt-2 pb-4 space-y-1">
              {activeNavItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setCurrentPage(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    currentPage === item.id
                      ? 'bg-accent-soft text-primary font-semibold'
                      : 'text-dark-muted hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              {currentUser ? (
                <div className="pt-3 border-t border-slate-100 px-4 flex items-center justify-between">
                  <div className="flex flex-col">
                    <p className="text-xs font-bold text-dark">{currentUser.name}</p>
                    <span className="text-[8px] font-bold text-primary uppercase mt-0.5">{currentRole}</span>
                  </div>
                  <button
                    onClick={() => {
                      logout();
                      setMobileMenuOpen(false);
                    }}
                    className="bg-red-50 text-red-600 border border-red-100 px-3 py-1.5 rounded-xl text-xs font-bold"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <div className="pt-3 border-t border-slate-100 px-4">
                  <button
                    onClick={() => {
                      setCurrentPage('login');
                      setMobileMenuOpen(false);
                    }}
                    className="w-full bg-primary text-white text-center py-2.5 rounded-xl text-xs font-bold shadow-sm"
                  >
                    Get Started
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
