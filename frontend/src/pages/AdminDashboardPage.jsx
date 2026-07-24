import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { 
  Users, 
  Activity, 
  ShieldAlert, 
  Droplets, 
  CheckCircle, 
  MapPin, 
  Clock, 
  UserCheck, 
  AlertTriangle,
  Award,
  IndianRupee,
  TrendingUp,
  Map,
  Compass,
  AlertCircle,
  ThumbsDown,
  XCircle,
  Check
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function AdminDashboardPage() {
  const {
    doctors,
    caretakers,
    bloodBanks,
    bloodRequests,
    emergencyAlerts,
    appointments,
    approveDoctor,
    approveCaretaker,
    resolveSOS,
    fulfillBloodRequest,
    setMockUserLocation
  } = useContext(AppContext);

  const [activeTab, setActiveTab] = useState('overview'); // 'overview', 'approvals', 'sos', 'blood'

  // Filter pending approvals
  const pendingDoctors = doctors.filter(d => !d.isApproved);
  const pendingCaretakers = caretakers.filter(c => !c.isApproved);
  const activeSOS = emergencyAlerts.filter(a => a.status === 'dispatched');
  const pendingBloodRequests = bloodRequests.filter(r => r.status !== 'fulfilled');

  // Stats calculation
  const totalRevenue = appointments.length * 1200; // Dummy calculation: average ₹1200 per booking
  const approvedDoctors = doctors.filter(d => d.isApproved).length;
  const approvedCaretakers = caretakers.filter(c => c.isApproved).length;

  const stats = [
    {
      label: 'Active SOS Alerts',
      value: activeSOS.length,
      icon: ShieldAlert,
      color: activeSOS.length > 0 ? 'text-red-600' : 'text-slate-400',
      bg: activeSOS.length > 0 ? 'bg-red-50' : 'bg-slate-50',
      border: activeSOS.length > 0 ? 'border-red-200' : 'border-slate-200',
      desc: activeSOS.length > 0 ? 'Requires immediate response' : 'System secure'
    },
    {
      label: 'Provider Approvals',
      value: pendingDoctors.length + pendingCaretakers.length,
      icon: UserCheck,
      color: 'text-amber-600',
      bg: 'bg-amber-50',
      border: 'border-amber-200',
      desc: `${pendingDoctors.length} doctors, ${pendingCaretakers.length} caretakers pending`
    },
    {
      label: 'Emergency Blood Requests',
      value: pendingBloodRequests.length,
      icon: Droplets,
      color: 'text-rose-600',
      bg: 'bg-rose-50',
      border: 'border-rose-200',
      desc: `${bloodRequests.filter(r => r.urgencyLevel === 'High').length} marked critical`
    },
    {
      label: 'Total Platform Revenue',
      value: `₹${totalRevenue.toLocaleString()}`,
      icon: IndianRupee,
      color: 'text-emerald-600',
      bg: 'bg-emerald-50',
      border: 'border-emerald-200',
      desc: 'Based on home doctor + caretaker bookings'
    }
  ];

  return (
    <div className="min-h-screen bg-light-gray">
      {/* Top Banner */}
      <div className="bg-white border-b border-slate-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 bg-red-50 text-red-600 text-[10px] font-bold px-2.5 py-1 rounded-full border border-red-200 mb-2">
                <span className="w-1.5 h-1.5 bg-red-600 rounded-full animate-ping" />
                CareStep Operations Center
              </span>
              <h1 className="font-sans font-extrabold text-2xl text-dark">Clinical Admin Command</h1>
              <p className="text-xs text-dark-muted mt-1">Manage system verification pipelines, active SOS broadcasts, and blood registry matching.</p>
            </div>
            
            <div className="flex gap-2">
              {[
                { id: 'overview', label: 'System Overview', icon: Activity },
                { id: 'approvals', label: 'Pending Approvals', icon: UserCheck, count: pendingDoctors.length + pendingCaretakers.length },
                { id: 'sos', label: 'Active SOS Center', icon: ShieldAlert, count: activeSOS.length, alert: true },
                { id: 'blood', label: 'Blood Registry', icon: Droplets }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all relative ${
                    activeTab === tab.id
                      ? 'bg-primary text-white shadow-md shadow-primary/20'
                      : 'bg-white border border-slate-200 text-dark-muted hover:border-primary/30 hover:text-primary'
                  }`}
                >
                  <tab.icon className="h-3.5 w-3.5" />
                  {tab.label}
                  {tab.count > 0 && (
                    <span className={`absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-extrabold text-white border-2 border-white ${
                      tab.alert ? 'bg-red-500 animate-pulse' : 'bg-amber-500'
                    }`}>
                      {tab.count}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <AnimatePresence mode="wait">
          
          {/* ===================== OVERVIEW TAB ===================== */}
          {activeTab === 'overview' && (
            <motion.div
              key="overview"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="space-y-8"
            >
              {/* Alert Banner if Active SOS exists */}
              {activeSOS.length > 0 && (
                <motion.div
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="bg-gradient-to-r from-red-500 to-rose-600 rounded-3xl p-5 text-white flex items-center justify-between gap-6 shadow-xl border border-red-600"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center animate-bounce">
                      <AlertTriangle className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-sans font-extrabold text-lg">CRITICAL: Active SOS Detected</h4>
                      <p className="text-xs text-red-100 mt-0.5">There are {activeSOS.length} active emergency broadcasts currently dispatched. Immediate tracking required.</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setActiveTab('sos')}
                    className="bg-white text-red-600 hover:bg-slate-50 font-bold text-xs px-5 py-3 rounded-xl shadow-lg transition-transform hover:scale-105"
                  >
                    Open Emergency Monitor
                  </button>
                </motion.div>
              )}

              {/* Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
                {stats.map((stat, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className={`${stat.bg} ${stat.border} border rounded-3xl p-5 shadow-premium`}
                  >
                    <div className="flex items-center justify-between">
                      <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">{stat.label}</p>
                      <stat.icon className={`h-5 w-5 ${stat.color}`} />
                    </div>
                    <p className={`text-3xl font-extrabold ${stat.color} mt-2.5`}>{stat.value}</p>
                    <p className="text-[10px] text-slate-500 font-medium mt-1">{stat.desc}</p>
                  </motion.div>
                ))}
              </div>

              {/* Two Column Layout: Provider Roster Status & Geolocation Sim */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                
                {/* Provider Approval Status Card */}
                <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-premium">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="font-sans font-bold text-base text-dark">Platform Provider Roster</h3>
                      <p className="text-[11px] text-dark-muted mt-0.5">Summary of medical and caregiving professionals registered.</p>
                    </div>
                    <div className="bg-accent-soft p-2 rounded-xl text-primary">
                      <Users className="h-4 w-4" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100">
                      <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Home Doctors</p>
                      <div className="flex items-baseline gap-2 mt-2">
                        <span className="text-2xl font-extrabold text-dark">{approvedDoctors}</span>
                        <span className="text-[10px] font-bold text-slate-400">Approved</span>
                      </div>
                      {pendingDoctors.length > 0 ? (
                        <p className="text-[10px] text-amber-600 font-bold mt-1">⚠️ {pendingDoctors.length} pending check</p>
                      ) : (
                        <p className="text-[10px] text-emerald-600 font-bold mt-1">✓ All fully verified</p>
                      )}
                    </div>

                    <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100">
                      <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Elderly Caregivers</p>
                      <div className="flex items-baseline gap-2 mt-2">
                        <span className="text-2xl font-extrabold text-dark">{approvedCaretakers}</span>
                        <span className="text-[10px] font-bold text-slate-400">Approved</span>
                      </div>
                      {pendingCaretakers.length > 0 ? (
                        <p className="text-[10px] text-amber-600 font-bold mt-1">⚠️ {pendingCaretakers.length} pending check</p>
                      ) : (
                        <p className="text-[10px] text-emerald-600 font-bold mt-1">✓ All fully verified</p>
                      )}
                    </div>
                  </div>

                  <div className="mt-5 pt-5 border-t border-slate-50 flex justify-between items-center">
                    <span className="text-[11px] text-dark-muted font-medium">Verify credentials to add providers to searches.</span>
                    <button
                      onClick={() => setActiveTab('approvals')}
                      className="text-xs font-bold text-primary hover:text-primary-hover flex items-center gap-1"
                    >
                      Process Approvals
                      <TrendingUp className="h-3 w-3" />
                    </button>
                  </div>
                </div>

                {/* Geolocation Simulation Control */}
                <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-premium">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="font-sans font-bold text-base text-dark">Mock Geolocation Simulator</h3>
                      <p className="text-[11px] text-dark-muted mt-0.5">Dynamically shift mock user location to test spatial filtering.</p>
                    </div>
                    <div className="bg-emerald-50 p-2 rounded-xl text-emerald-600">
                      <Map className="h-4 w-4" />
                    </div>
                  </div>

                  <p className="text-xs text-dark-muted leading-relaxed mb-4">
                    CareStep uses coordinate geofencing (modeled on PostgreSQL PostGIS structures) to sort all doctors, caretakers, and blood banks based on live distance. Select a city center to reposition the client.
                  </p>

                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { name: 'Ashok Nagar, BLR', lat: 12.9755, lng: 77.6020, desc: 'Central Bengaluru' },
                      { name: 'Indiranagar, BLR', lat: 12.9782, lng: 77.6412, desc: 'East Bengaluru Hub' },
                      { name: 'Koramangala, BLR', lat: 12.9352, lng: 77.6244, desc: 'South-East Hub' },
                      { name: 'Jayanagar, BLR', lat: 12.9307, lng: 77.5824, desc: 'South Bengaluru Hub' }
                    ].map(loc => (
                      <button
                        key={loc.name}
                        onClick={() => setMockUserLocation(loc.lat, loc.lng)}
                        className="bg-slate-50 hover:bg-accent-soft/30 border border-slate-200 hover:border-primary/20 text-left p-3 rounded-2xl transition-all group"
                      >
                        <p className="text-xs font-bold text-dark group-hover:text-primary">{loc.name}</p>
                        <p className="text-[9px] text-slate-400 font-medium mt-0.5">{loc.desc}</p>
                      </button>
                    ))}
                  </div>
                </div>

              </div>

              {/* Recent Bookings List */}
              <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-premium">
                <h3 className="font-sans font-bold text-base text-dark mb-4">Recent Bookings Log</h3>
                {appointments.length === 0 ? (
                  <p className="text-xs text-slate-400 italic text-center py-6">No bookings logged yet.</p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="border-b border-slate-100 text-slate-400 font-bold">
                          <th className="pb-3 pr-4">Patient Name</th>
                          <th className="pb-3 px-4">Service Type</th>
                          <th className="pb-3 px-4">Appointment Date</th>
                          <th className="pb-3 px-4">Time</th>
                          <th className="pb-3 pl-4 text-right">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-50">
                        {appointments.slice(0, 5).map(appt => (
                          <tr key={appt.id} className="text-dark">
                            <td className="py-3 pr-4 font-bold">{appt.patientName}</td>
                            <td className="py-3 px-4 uppercase tracking-wider text-[10px] font-bold">
                              <span className={`px-2 py-0.5 rounded-full ${
                                appt.serviceType === 'doctor' 
                                  ? 'bg-blue-50 text-primary border border-blue-100'
                                  : appt.serviceType === 'caretaker'
                                    ? 'bg-purple-50 text-purple-600 border border-purple-100'
                                    : 'bg-red-50 text-red-600 border border-red-100'
                              }`}>
                                {appt.serviceType}
                              </span>
                            </td>
                            <td className="py-3 px-4 text-slate-500 font-medium">{appt.date}</td>
                            <td className="py-3 px-4 text-slate-400">{appt.time}</td>
                            <td className="py-3 pl-4 text-right">
                              <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                                appt.status === 'confirmed'
                                  ? 'bg-emerald-50 text-emerald-600 border border-emerald-100'
                                  : 'bg-slate-100 text-slate-500'
                              }`}>
                                {appt.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {/* ===================== PENDING APPROVALS TAB ===================== */}
          {activeTab === 'approvals' && (
            <motion.div
              key="approvals"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="space-y-8"
            >
              {/* Doctor Approvals */}
              <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-premium">
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <h3 className="font-sans font-bold text-base text-dark">Medical Board Verification</h3>
                    <p className="text-[11px] text-dark-muted mt-0.5">Verify doctor licenses and experience portfolios for listing approval.</p>
                  </div>
                  <span className="bg-blue-50 text-primary border border-blue-100 font-bold text-[10px] px-3 py-1 rounded-full">
                    {pendingDoctors.length} Pending Verifications
                  </span>
                </div>

                {pendingDoctors.length === 0 ? (
                  <div className="text-center py-10 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                    <UserCheck className="h-10 w-10 text-emerald-500 mx-auto mb-2" />
                    <p className="text-xs font-bold text-dark">All Registered Doctors Approved</p>
                    <p className="text-[10px] text-slate-400 mt-0.5">New registration requests will populate here automatically.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {pendingDoctors.map(doc => (
                      <div key={doc.id} className="border border-slate-100 hover:border-slate-200 rounded-2xl p-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 transition-all">
                        <div className="flex items-center gap-4">
                          {doc.photo ? (
                            <img src={doc.photo} alt={doc.name} className="w-12 h-12 rounded-full object-cover border border-slate-100" />
                          ) : (
                            <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center border border-slate-100 text-xs font-extrabold shrink-0 select-none">
                              {doc.name.replace('Dr. ', '').split(' ').map(n => n[0]).join('')}
                            </div>
                          )}
                          <div>
                            <h4 className="font-bold text-dark text-sm">{doc.name}</h4>
                            <p className="text-xs text-primary font-semibold">{doc.specialization}</p>
                            <div className="flex items-center gap-3 mt-1 text-[10px] text-slate-400 font-semibold">
                              <span>Exp: {doc.experience}</span>
                              <span>•</span>
                              <span>Fee: ₹{doc.charges}</span>
                              <span>•</span>
                              <span>Lang: {doc.languages.join(', ')}</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => approveDoctor(doc.id)}
                            className="bg-primary hover:bg-primary-hover text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-sm transition-all hover:scale-105 active:scale-95 flex items-center gap-1"
                          >
                            <Check className="h-3.5 w-3.5" />
                            Approve Credentials
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Caretaker Approvals */}
              <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-premium">
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <h3 className="font-sans font-bold text-base text-dark">Caregiver Screening Board</h3>
                    <p className="text-[11px] text-dark-muted mt-0.5">Verify caregiver certifications, backgrounds, and reference letters.</p>
                  </div>
                  <span className="bg-purple-50 text-purple-600 border border-purple-100 font-bold text-[10px] px-3 py-1 rounded-full">
                    {pendingCaretakers.length} Pending Verifications
                  </span>
                </div>

                {pendingCaretakers.length === 0 ? (
                  <div className="text-center py-10 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                    <UserCheck className="h-10 w-10 text-emerald-500 mx-auto mb-2" />
                    <p className="text-xs font-bold text-dark">All Registered Caretakers Screened</p>
                    <p className="text-[10px] text-slate-400 mt-0.5">Completed reviews are added to the active hiring registry.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {pendingCaretakers.map(care => (
                      <div key={care.id} className="border border-slate-100 hover:border-slate-200 rounded-2xl p-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 transition-all">
                        <div className="flex items-center gap-4">
                          <img src={care.photo} alt={care.name} className="w-12 h-12 rounded-full object-cover border border-slate-100" />
                          <div>
                            <h4 className="font-bold text-dark text-sm">{care.name}</h4>
                            <p className="text-xs text-purple-600 font-semibold">{care.specialization || 'Elderly Care Specialist'}</p>
                            <div className="flex flex-wrap gap-1 mt-1.5">
                              {care.skills.map(s => (
                                <span key={s} className="bg-slate-50 border border-slate-100 text-[9px] font-bold text-slate-500 px-2 py-0.5 rounded">
                                  {s}
                                </span>
                              ))}
                            </div>
                            <div className="flex items-center gap-3 mt-2 text-[10px] text-slate-400 font-semibold">
                              <span>Exp: {care.experience_years || care.experience}</span>
                              <span>•</span>
                              <span>Pricing: ₹{care.pricing?.daily}/day</span>
                              <span>•</span>
                              <span>Certifications: {care.certifications.join(', ')}</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => approveCaretaker(care.id)}
                            className="bg-primary hover:bg-primary-hover text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-sm transition-all hover:scale-105 active:scale-95 flex items-center gap-1"
                          >
                            <Check className="h-3.5 w-3.5" />
                            Approve Caretaker
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {/* ===================== ACTIVE SOS CENTER TAB ===================== */}
          {activeTab === 'sos' && (
            <motion.div
              key="sos"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-premium">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="font-sans font-bold text-base text-dark">🚨 Emergency Dispatch Board</h3>
                    <p className="text-[11px] text-dark-muted mt-0.5">Real-time GPS coordinate receiver for triggered SOS medical alarms.</p>
                  </div>
                  <span className={`font-bold text-[10px] px-3 py-1 rounded-full border ${
                    activeSOS.length > 0 
                      ? 'bg-red-50 text-red-600 border-red-200 animate-pulse' 
                      : 'bg-emerald-50 text-emerald-600 border-emerald-200'
                  }`}>
                    {activeSOS.length} Active Dispatch Alert{activeSOS.length !== 1 ? 's' : ''}
                  </span>
                </div>

                {emergencyAlerts.length === 0 ? (
                  <div className="text-center py-16 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                    <ShieldAlert className="h-12 w-12 text-slate-200 mx-auto mb-2" />
                    <p className="text-xs font-semibold text-slate-400">No emergency alarms logged.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {emergencyAlerts.map(alert => {
                      const isDispatched = alert.status === 'dispatched';
                      return (
                        <div
                          key={alert.id}
                          className={`border rounded-2xl p-5 transition-all ${
                            isDispatched
                              ? 'bg-red-50/50 border-red-100 shadow-sm'
                              : 'bg-white border-slate-100'
                          }`}
                        >
                          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                            <div className="flex items-start gap-4">
                              <div className={`p-3 rounded-2xl shrink-0 ${
                                isDispatched ? 'bg-red-500 text-white animate-pulse' : 'bg-slate-100 text-slate-400'
                              }`}>
                                <ShieldAlert className="h-6 w-6" />
                              </div>
                              <div>
                                <div className="flex items-center gap-2">
                                  <span className="text-xs font-extrabold uppercase text-slate-500 tracking-wider">
                                    Alert Type: {alert.type}
                                  </span>
                                  <span className={`text-[9px] font-extrabold uppercase px-2 py-0.5 rounded-full border ${
                                    isDispatched
                                      ? 'bg-red-100 text-red-600 border-red-200'
                                      : 'bg-emerald-50 text-emerald-600 border-emerald-200'
                                  }`}>
                                    {alert.status}
                                  </span>
                                </div>
                                <div className="flex items-center gap-1.5 text-xs font-extrabold text-dark mt-1">
                                  <MapPin className="h-3.5 w-3.5 text-red-500" />
                                  GPS Coordinates: {alert.lat.toFixed(5)}, {alert.lng.toFixed(5)}
                                </div>
                                  <div className="flex items-center gap-4 mt-2 text-[10px] text-slate-400 font-semibold">
                                    <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {new Date(alert.timestamp).toLocaleTimeString()}</span>
                                    <span>•</span>
                                    <span>Caller Contact: Verified (Emergency Line)</span>
                                  </div>
                              </div>
                            </div>

                            <div>
                              {isDispatched ? (
                                <button
                                  onClick={() => resolveSOS(alert.id)}
                                  className="w-full md:w-auto bg-red-600 hover:bg-red-700 text-white font-extrabold text-xs px-5 py-3 rounded-xl shadow-md transition-all hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-1"
                                >
                                  <CheckCircle className="h-4 w-4" />
                                  Resolve Emergency
                                </button>
                              ) : (
                                <div className="flex items-center gap-1.5 text-emerald-600 font-extrabold text-xs px-3 py-2 bg-emerald-50 rounded-xl border border-emerald-100">
                                  <CheckCircle className="h-3.5 w-3.5" />
                                  Resolved & Closed
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {/* ===================== BLOOD REGISTRY TAB ===================== */}
          {activeTab === 'blood' && (
            <motion.div
              key="blood"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              {/* Inventory overview across local banks */}
              <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-premium">
                <h3 className="font-sans font-bold text-base text-dark mb-4">Real-Time Blood Bank Inventory</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {bloodBanks.map(bank => (
                    <div key={bank.id} className="border border-slate-100 rounded-2xl p-4 bg-slate-50/50">
                      <p className="text-xs font-bold text-dark">{bank.name}</p>
                      <p className="text-[10px] text-slate-400 mt-0.5">{bank.address}</p>
                      
                      <div className="grid grid-cols-4 gap-1.5 mt-3">
                        {Object.entries(bank.stock).map(([group, qty]) => {
                          const isLow = qty <= 1.0;
                          return (
                            <div
                              key={group}
                              className={`p-1.5 rounded-lg border text-center transition-all ${
                                isLow
                                  ? 'bg-rose-50 border-rose-200 text-rose-600 font-extrabold animate-pulse'
                                  : 'bg-white border-slate-100 text-dark font-bold'
                              }`}
                            >
                              <p className="text-[9px] uppercase tracking-wider">{group}</p>
                              <p className="text-xs mt-0.5">{qty}L</p>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Active Blood Requests */}
              <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-premium">
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <h3 className="font-sans font-bold text-base text-dark">Donor Dispatch Pipeline</h3>
                    <p className="text-[11px] text-dark-muted mt-0.5">Emergency blood bag request queue and fulfillment tracker.</p>
                  </div>
                  <span className="bg-rose-50 text-rose-600 border border-rose-100 font-bold text-[10px] px-3 py-1 rounded-full">
                    {bloodRequests.filter(r => r.status !== 'fulfilled').length} Active Requests
                  </span>
                </div>

                {bloodRequests.length === 0 ? (
                  <div className="text-center py-10 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                    <Droplets className="h-10 w-10 text-rose-500 mx-auto mb-2 animate-bounce" />
                    <p className="text-xs font-bold text-dark">No blood requests filed.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {bloodRequests.map(req => {
                      const isPending = req.status === 'pending' || req.status === 'matched';
                      const isCritical = req.urgencyLevel === 'High';
                      return (
                        <div
                          key={req.id}
                          className={`border rounded-2xl p-4 transition-all ${
                            isPending
                              ? isCritical
                                ? 'bg-rose-50/50 border-rose-100 shadow-sm'
                                : 'bg-amber-50/20 border-amber-100'
                              : 'bg-white border-slate-100'
                          }`}
                        >
                          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                            <div className="flex items-start gap-4">
                              <div className={`w-10 h-10 rounded-2xl shrink-0 flex items-center justify-center font-extrabold text-sm ${
                                isPending
                                  ? 'bg-rose-600 text-white animate-pulse'
                                  : 'bg-slate-100 text-slate-400'
                              }`}>
                                {req.bloodGroup}
                              </div>
                              <div>
                                <div className="flex items-center gap-2">
                                  <span className="font-bold text-dark text-sm">
                                    Patient: {req.patientName}
                                  </span>
                                  <span className={`text-[9px] font-extrabold uppercase px-2 py-0.5 rounded-full border ${
                                    isCritical
                                      ? 'bg-red-100 text-red-600 border-red-200'
                                      : 'bg-slate-50 text-slate-500 border-slate-200'
                                  }`}>
                                    {req.urgencyLevel} Urgency
                                  </span>
                                </div>
                                <div className="flex items-center gap-4 mt-2 text-[10px] text-slate-400 font-semibold">
                                  <span>Contact Status: Verified & Logged</span>
                                  <span>•</span>
                                  <span>Status: <strong className="uppercase text-slate-500">{req.status}</strong></span>
                                  {req.requestedAt && (
                                    <>
                                      <span>•</span>
                                      <span>Filed: {new Date(req.requestedAt).toLocaleTimeString()}</span>
                                    </>
                                  )}
                                </div>
                              </div>
                            </div>

                            <div>
                              {isPending ? (
                                <button
                                  onClick={() => fulfillBloodRequest(req.id)}
                                  className="w-full md:w-auto bg-rose-600 hover:bg-rose-700 text-white font-extrabold text-xs px-5 py-3 rounded-xl shadow-md transition-all hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-1.5"
                                >
                                  <Droplets className="h-4 w-4" />
                                  Fulfill & Dispatch Bag
                                </button>
                              ) : (
                                <div className="flex items-center gap-1.5 text-emerald-600 font-extrabold text-xs px-3 py-2 bg-emerald-50 rounded-xl border border-emerald-100">
                                  <Check className="h-3.5 w-3.5" />
                                  Bag Dispatched & Complete
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </div>
  );
}
