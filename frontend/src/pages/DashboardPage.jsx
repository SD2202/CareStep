import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { Calendar, Clock, User, HeartPulse, Droplets, Users, CheckCircle2, AlertCircle, XCircle, ChevronRight, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import WellnessDashboard from '../components/ElderlyCare/WellnessDashboard';

const statusConfig = {
  pending:   { label: 'Pending',   color: 'text-amber-600',  bg: 'bg-amber-50',  border: 'border-amber-200',  icon: Clock },
  confirmed: { label: 'Confirmed', color: 'text-primary',    bg: 'bg-accent-soft', border: 'border-accent-light', icon: CheckCircle2 },
  completed: { label: 'Completed', color: 'text-emerald-600',bg: 'bg-emerald-50', border: 'border-emerald-200', icon: CheckCircle2 },
  cancelled: { label: 'Cancelled', color: 'text-red-500',    bg: 'bg-red-50',    border: 'border-red-200',    icon: XCircle }
};

const serviceTypeConfig = {
  doctor:    { label: 'Home Doctor Visit', icon: HeartPulse, color: 'bg-blue-100 text-primary' },
  caretaker: { label: 'Elderly Caretaker', icon: Users,      color: 'bg-purple-100 text-purple-600' },
  donation:  { label: 'Blood Donation',    icon: Droplets,   color: 'bg-red-100 text-red-600' }
};

// The 4 tracking steps for a Doctor appointment
const trackingSteps = ['Booked', 'Doctor Assigned', 'En Route', 'Consultation Active'];

export default function DashboardPage() {
  const { appointments, doctors, caretakers, notifications, currentUser } = useContext(AppContext);
  const [activeSection, setActiveSection] = useState('appointments'); // 'appointments', 'caretaker', 'notifications'

  // Filter appointments for the logged-in patient
  const isUserLogged = currentUser && currentUser.id === 501; // Donald Carter
  const userAppointments = isUserLogged 
    ? appointments.filter(a => a.patientName === currentUser.name || a.patientName === 'Margaret Carter')
    : appointments;

  // Find active caretaker appointments
  const activeCaretakerAppts = userAppointments.filter(a => a.serviceType === 'caretaker' && a.status === 'confirmed');

  const sections = [
    { id: 'appointments', label: 'My Appointments', icon: Calendar },
    { id: 'caretaker',    label: 'Caregiver Dashboard', icon: Users },
    { id: 'notifications',label: 'Activity Log',        icon: HeartPulse }
  ];

  return (
    <div className="min-h-screen bg-light-gray font-sans">

      {/* Page Header */}
      <div className="bg-white border-b border-slate-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <h1 className="font-sans font-extrabold text-2xl text-dark">
            {currentUser ? `Welcome back, ${currentUser.name}` : 'My Dashboard'}
          </h1>
          <p className="text-xs text-dark-muted mt-1">Track appointments, caregiver routines, and health service updates.</p>

          <div className="flex gap-2 mt-4 overflow-x-auto pb-1">
            {sections.map(sec => (
              <button
                key={sec.id}
                onClick={() => setActiveSection(sec.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex-shrink-0 ${
                  activeSection === sec.id
                    ? 'bg-primary text-white shadow-sm'
                    : 'bg-white border border-slate-200 text-dark-muted hover:border-primary/30 hover:text-primary'
                }`}
              >
                <sec.icon className="h-3.5 w-3.5" />
                {sec.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <AnimatePresence mode="wait">

          {/* ===== APPOINTMENTS SECTION ===== */}
          {activeSection === 'appointments' && (
            <motion.div key="appointments" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>

              {/* Summary cards */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                {[
                  { label: 'Total Bookings',  value: userAppointments.length, color: 'text-primary',    bg: 'bg-accent-soft' },
                  { label: 'Confirmed',        value: userAppointments.filter(a => a.status === 'confirmed').length, color: 'text-primary', bg: 'bg-accent-soft' },
                  { label: 'Completed',        value: userAppointments.filter(a => a.status === 'completed').length, color: 'text-emerald-600', bg: 'bg-emerald-50' },
                  { label: 'Active Caretakers',value: activeCaretakerAppts.length, color: 'text-purple-600', bg: 'bg-purple-50' }
                ].map((card, i) => (
                  <div key={i} className={`${card.bg} rounded-2xl p-4 border border-white/60`}>
                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">{card.label}</p>
                    <p className={`text-3xl font-extrabold ${card.color} mt-1`}>{card.value}</p>
                  </div>
                ))}
              </div>

              {userAppointments.length === 0 ? (
                <div className="text-center py-20 bg-white rounded-3xl border border-slate-100 shadow-premium">
                  <Calendar className="h-14 w-14 mx-auto text-slate-200 mb-3" />
                  <p className="font-semibold text-dark-muted text-sm">No appointments yet.</p>
                  <p className="text-xs text-slate-400 mt-1">Book a home doctor or hire a caretaker to get started.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {userAppointments.map((appt, idx) => {
                    const svcConfig = serviceTypeConfig[appt.serviceType] || serviceTypeConfig.doctor;
                    const stConfig = statusConfig[appt.status] || statusConfig.pending;
                    const StatusIcon = stConfig.icon;
                    const SvcIcon = svcConfig.icon;

                    // Lookup provider name
                    let providerName = 'Unknown Provider';
                    if (appt.serviceType === 'doctor') {
                      const doc = doctors.find(d => d.id === appt.serviceId);
                      if (doc) providerName = doc.name;
                    } else if (appt.serviceType === 'caretaker') {
                      const ct = caretakers.find(c => c.id === appt.serviceId);
                      if (ct) providerName = ct.name;
                    } else {
                      providerName = 'CareStep Phlebotomist';
                    }

                    // Determine tracking step
                    const trackStep = appt.status === 'confirmed' ? 2 : appt.status === 'completed' ? 4 : 1;

                    return (
                      <motion.div
                        key={appt.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.05 }}
                        className="bg-white border border-slate-100 rounded-2xl p-5 shadow-premium hover:shadow-premium-hover transition-all"
                      >
                        <div className="flex items-start justify-between gap-4 flex-wrap">
                          {/* Left: Service info */}
                          <div className="flex items-start gap-4">
                            <div className={`p-2.5 rounded-xl ${svcConfig.color}`}>
                              <SvcIcon className="h-5 w-5" />
                            </div>
                            <div>
                              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{svcConfig.label}</p>
                              <h4 className="font-bold text-dark text-sm mt-0.5">{providerName}</h4>
                              <div className="flex items-center gap-3 mt-1.5 text-[11px] text-dark-muted">
                                <span className="flex items-center gap-1">
                                  <User className="h-3 w-3" /> {appt.patientName} (Age {appt.patientAge})
                                </span>
                                <span className="flex items-center gap-1">
                                  <Calendar className="h-3 w-3" /> {appt.date}
                                </span>
                                <span className="flex items-center gap-1">
                                  <Clock className="h-3 w-3" /> {appt.time}
                                </span>
                              </div>
                              {appt.address && (
                                <p className="text-[11px] text-slate-500 mt-1.5 flex items-center gap-1.5 font-semibold">
                                  <MapPin className="h-3 w-3 text-primary shrink-0" />
                                  <span>Home Address: {appt.address}</span>
                                </p>
                              )}
                              {appt.isEmergency && (
                                <span className="inline-flex items-center gap-1 mt-1.5 text-[10px] font-bold text-red-600 bg-red-50 px-2 py-0.5 rounded-full border border-red-200">
                                  <AlertCircle className="h-3 w-3" /> Emergency Visit
                                </span>
                              )}
                            </div>
                          </div>

                          {/* Right: Status badge */}
                          <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-[11px] font-bold ${stConfig.color} ${stConfig.bg} ${stConfig.border}`}>
                            <StatusIcon className="h-3.5 w-3.5" />
                            {stConfig.label}
                          </div>
                        </div>

                        {/* Tracking Timeline (for doctor visits only) */}
                        {appt.serviceType === 'doctor' && (
                          <div className="mt-4 pt-4 border-t border-slate-50">
                            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-3">Live Tracking Status</p>
                            <div className="flex items-center gap-0">
                              {trackingSteps.map((step, i) => (
                                <React.Fragment key={step}>
                                  <div className="flex flex-col items-center text-center flex-shrink-0">
                                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center text-[9px] font-extrabold transition-all ${
                                      i < trackStep
                                        ? 'bg-primary border-primary text-white'
                                        : i === trackStep
                                          ? 'border-primary text-primary bg-white animate-pulse'
                                          : 'border-slate-200 text-slate-300 bg-white'
                                    }`}>
                                      {i < trackStep ? '✓' : i + 1}
                                    </div>
                                    <span className={`text-[9px] mt-1 max-w-[56px] leading-tight ${i < trackStep ? 'text-primary font-semibold' : 'text-slate-400'}`}>
                                      {step}
                                    </span>
                                  </div>
                                  {i < trackingSteps.length - 1 && (
                                    <div className={`flex-1 h-0.5 mb-4 mx-1 rounded-full transition-all ${i < trackStep - 1 ? 'bg-primary' : 'bg-slate-100'}`} />
                                  )}
                                </React.Fragment>
                              ))}
                            </div>
                          </div>
                        )}
                      </motion.div>
                    );
                  })}
                </div>
              )}
            </motion.div>
          )}

          {/* ===== CARETAKER WELLNESS SECTION ===== */}
          {activeSection === 'caretaker' && (
            <motion.div key="caretaker" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              {activeCaretakerAppts.length === 0 ? (
                <div className="text-center py-20 bg-white rounded-3xl border border-slate-100 shadow-premium">
                  <Users className="h-14 w-14 mx-auto text-slate-200 mb-3" />
                  <p className="font-semibold text-dark-muted text-sm">No active caretaker hired yet.</p>
                  <p className="text-xs text-slate-400 mt-1">Go to <strong>Find Services → Elderly Care</strong> to hire a verified caregiver.</p>
                </div>
              ) : (
                <div className="space-y-8">
                  {activeCaretakerAppts.map(appt => {
                    const ct = caretakers.find(c => c.id === appt.serviceId);
                    if (!ct) return null;
                    return (
                      <div key={appt.id}>
                        <WellnessDashboard caretaker={ct} />
                      </div>
                    );
                  })}
                </div>
              )}
            </motion.div>
          )}

          {/* ===== NOTIFICATIONS / ACTIVITY LOG ===== */}
          {activeSection === 'notifications' && (
            <motion.div key="notifications" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              {notifications.length === 0 ? (
                <div className="text-center py-20 bg-white rounded-3xl border border-slate-100 shadow-premium">
                  <HeartPulse className="h-14 w-14 mx-auto text-slate-200 mb-3" />
                  <p className="font-semibold text-dark-muted text-sm">No activity yet.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {notifications.map((notif, idx) => (
                    <motion.div
                      key={notif.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.04 }}
                      className={`bg-white border rounded-2xl p-4 shadow-premium flex items-start gap-4 ${
                        notif.type === 'alert' ? 'border-red-100' : 'border-slate-100'
                      }`}
                    >
                      <div className={`p-2.5 rounded-xl shrink-0 ${notif.type === 'alert' ? 'bg-red-50 text-red-500' : 'bg-accent-soft text-primary'}`}>
                        {notif.type === 'alert' ? <AlertCircle className="h-5 w-5" /> : <HeartPulse className="h-5 w-5" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="font-bold text-dark text-sm">{notif.title}</h4>
                          <span className="text-[10px] text-slate-400 shrink-0">{notif.time}</span>
                        </div>
                        <p className="text-xs text-dark-muted mt-1 leading-relaxed">{notif.message}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </div>
  );
}
