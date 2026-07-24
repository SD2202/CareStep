import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { 
  Droplets, 
  Plus, 
  Minus, 
  MapPin, 
  Clock, 
  Phone, 
  Check, 
  User, 
  CheckCircle2, 
  AlertCircle,
  Truck,
  Sparkles
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function BloodBankDashboardPage() {
  const { 
    currentUser, 
    bloodRequests, 
    appointments, 
    fulfillBloodRequest, 
    updateBloodStock 
  } = useContext(AppContext);

  // Fallback if not loaded
  const bank = currentUser || { id: 1, name: "Bengaluru Central Blood Bank", address: "St. Mark's Road, Ashok Nagar, Bengaluru, KA 560001", contact: "+91 80 5550 0190", stock: { "A+": 12.5, "O-": 0.8 } };

  // Filter home donations scheduled (serviceType === 'donation')
  const homeDonations = appointments.filter(appt => appt.serviceType === 'donation');

  // Filter blood requests matching this bank's capabilities (typically all pending blood requests in session)
  const pendingRequests = bloodRequests.filter(r => r.status !== 'fulfilled');
  const completedRequests = bloodRequests.filter(r => r.status === 'fulfilled');

  const handleStockChange = (group, change) => {
    const currentQty = bank.stock[group] || 0;
    const nextQty = Math.max(0, parseFloat((currentQty + change).toFixed(1)));
    updateBloodStock(bank.id, group, nextQty);
  };

  return (
    <div className="min-h-screen bg-light-gray pb-16">
      
      {/* Header Profile Dashboard */}
      <div className="bg-white border-b border-slate-100 shadow-sm font-sans">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4.5">
              <div className="w-16 h-16 rounded-3xl bg-red-100 flex items-center justify-center text-red-600 shadow-sm shrink-0">
                <Droplets className="h-9 w-9 shrink-0" />
              </div>
              <div>
                <span className="inline-flex items-center gap-1.5 bg-red-50 text-red-600 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full border border-red-100">
                  <Sparkles className="h-3 w-3 animate-pulse" /> Active Blood Repository Portal
                </span>
                <h1 className="font-sans font-extrabold text-2xl text-dark mt-1">{bank.name}</h1>
                <p className="text-xs text-dark-muted font-bold flex items-center gap-1 mt-0.5">
                  <MapPin className="h-3.5 w-3.5 text-red-500 shrink-0" /> {bank.address}
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="bg-slate-50 border border-slate-100 px-4 py-2.5 rounded-2xl text-center">
                <span className="text-[9px] uppercase font-bold text-slate-400">Contact Hotline</span>
                <p className="text-xs font-extrabold text-dark mt-1.5 flex items-center gap-1 justify-center"><Phone className="h-3 w-3 text-red-500" /> Hotline Connected</p>
              </div>
              <div className="bg-slate-50 border border-slate-100 px-4 py-2.5 rounded-2xl text-center">
                <span className="text-[9px] uppercase font-bold text-slate-400">Home Collections</span>
                <p className="text-sm font-extrabold text-dark mt-0.5">{homeDonations.length}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 font-sans">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* ===================== LEFT COLUMN: INVENTORY CONTROLLER ===================== */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <h2 className="font-sans font-extrabold text-lg text-dark">Live Blood Supply Inventory Controller</h2>
              <p className="text-xs text-dark-muted mt-0.5">Directly manage and allocate liters of blood bags in storage.</p>
            </div>

            <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-premium">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {Object.entries(bank.stock).map(([group, qty]) => {
                  const isLow = qty <= 1.0;
                  return (
                    <div 
                      key={group} 
                      className={`border rounded-2xl p-4 text-center transition-all flex flex-col justify-between ${
                        isLow ? 'bg-rose-50 border-rose-200 shadow-sm' : 'bg-slate-50 border-slate-100 hover:border-slate-200'
                      }`}
                    >
                      <div>
                        <span className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full ${
                          isLow ? 'bg-red-500 text-white animate-pulse' : 'bg-slate-200 text-slate-600'
                        }`}>
                          {isLow ? 'Low Stock' : 'Stable'}
                        </span>
                        <p className="text-2xl font-extrabold text-dark mt-2.5">{group}</p>
                        <p className={`text-sm font-bold mt-1 ${isLow ? 'text-red-600' : 'text-slate-500'}`}>{qty} Liters</p>
                      </div>

                      {/* Controls */}
                      <div className="flex items-center justify-center gap-2 mt-4 pt-3 border-t border-slate-100">
                        <button
                          onClick={() => handleStockChange(group, -0.5)}
                          className="w-7 h-7 bg-white hover:bg-slate-100 border border-slate-200 text-slate-500 rounded-lg flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-sm"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <button
                          onClick={() => handleStockChange(group, 0.5)}
                          className="w-7 h-7 bg-white hover:bg-slate-100 border border-slate-200 text-slate-500 rounded-lg flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-sm"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Home Collection Donations List */}
            <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-premium">
              <h3 className="font-sans font-bold text-base text-dark mb-4">Scheduled Home Collection Visits</h3>
              {homeDonations.length === 0 ? (
                <p className="text-xs text-slate-400 italic text-center py-6">No home blood collections scheduled.</p>
              ) : (
                <div className="space-y-3">
                  {homeDonations.map(donation => (
                    <div key={donation.id} className="border border-slate-100 hover:border-slate-200 rounded-2xl p-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 transition-all">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-red-100 text-red-600 font-extrabold flex items-center justify-center text-sm shrink-0">
                          {donation.symptoms.replace("Blood Group: ", "").split(" | ")[0] || 'O-'}
                        </div>
                        <div>
                          <p className="text-xs font-bold text-dark">Donor: {donation.patientName}</p>
                          <p className="text-[10px] text-slate-400 font-semibold mt-0.5">Age: {donation.patientAge} · Address: Scheduled at home coordinates</p>
                          <div className="flex items-center gap-3 mt-1.5 text-[9px] text-slate-400 font-bold">
                            <span className="flex items-center gap-1"><Calendar className="h-3 w-3 text-red-500" /> {donation.date}</span>
                            <span className="flex items-center gap-1"><Clock className="h-3 w-3 text-red-500" /> {donation.time}</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-1 text-emerald-600 font-bold bg-emerald-50 border border-emerald-100 px-3 py-1.5 rounded-xl text-xs shrink-0">
                        <Truck className="h-4 w-4 animate-bounce" />
                        <span>Technician Scheduled</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>

          {/* ===================== RIGHT COLUMN: ACTIVE BLOOD REQUESTS ===================== */}
          <div className="space-y-6">
            
            {/* Urgent Dispatches */}
            <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-premium">
              <h3 className="font-sans font-bold text-base text-dark mb-4">Emergency Dispatch Requests</h3>
              {pendingRequests.length === 0 ? (
                <p className="text-xs text-slate-400 italic text-center py-6">No emergency requests active.</p>
              ) : (
                <div className="space-y-3">
                  {pendingRequests.map(req => {
                    const isCritical = req.urgencyLevel === 'High' || req.urgencyLevel === 'emergency';
                    return (
                      <div 
                        key={req.id} 
                        className={`border rounded-2xl p-4 space-y-3.5 transition-all ${
                          isCritical ? 'bg-rose-50/50 border-rose-100 shadow-sm' : 'bg-white border-slate-100'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-center gap-2.5">
                            <div className="w-8 h-8 rounded-lg bg-red-600 text-white font-extrabold text-xs flex items-center justify-center shrink-0">
                              {req.bloodGroup}
                            </div>
                            <div>
                              <p className="text-xs font-bold text-dark truncate max-w-[130px]">{req.patientName}</p>
                              <span className={`text-[8px] font-extrabold uppercase px-1.5 py-0.5 rounded border mt-0.5 inline-block ${
                                isCritical ? 'bg-red-100 text-red-600 border-red-200' : 'bg-slate-100 text-slate-500'
                              }`}>
                                {req.urgencyLevel}
                              </span>
                            </div>
                          </div>
                          <span className="text-[9px] text-slate-400 font-bold shrink-0">{req.requestedAt ? new Date(req.requestedAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) : 'Just now'}</span>
                        </div>

                        <div className="flex items-center justify-between pt-2 border-t border-slate-50">
                          <button
                            onClick={() => fulfillBloodRequest(req.id)}
                            className="w-full bg-red-600 hover:bg-red-700 text-white font-extrabold text-[10px] py-2 rounded-xl shadow-sm transition-all hover:scale-102 flex items-center justify-center gap-1"
                          >
                            <Truck className="h-3.5 w-3.5" />
                            Dispatch Blood Bag
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Fulfilled logs */}
            <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-premium">
              <h3 className="font-sans font-bold text-base text-dark mb-4">Completed Dispatches</h3>
              {completedRequests.length === 0 ? (
                <p className="text-xs text-slate-400 italic text-center py-6">No completed dispatches logged.</p>
              ) : (
                <div className="space-y-2">
                  {completedRequests.map(req => (
                    <div key={req.id} className="border border-slate-100 rounded-xl p-3 flex items-center justify-between text-xs">
                      <div>
                        <p className="font-bold text-dark">{req.patientName} ({req.bloodGroup})</p>
                        <p className="text-[9px] text-slate-400 mt-0.5">Contact Shared with Donors</p>
                      </div>
                      <div className="flex items-center gap-1 text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded-lg text-[10px]">
                        <CheckCircle2 className="h-3.5 w-3.5 animate-pulse" />
                        <span>Dispatched</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>

        </div>
      </div>

    </div>
  );
}
