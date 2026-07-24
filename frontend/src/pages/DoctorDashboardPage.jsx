import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { 
  HeartPulse, 
  Calendar, 
  Clock, 
  User, 
  AlertCircle, 
  CheckCircle2, 
  Navigation,
  Activity,
  Star,
  ChevronRight,
  Stethoscope,
  Smile,
  MapPin
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const trackingSteps = ['Booked', 'Physician Assigned', 'En Route', 'In Consultation', 'Completed'];

export default function DoctorDashboardPage() {
  const { 
    currentUser, 
    appointments, 
    advanceAppointmentStep, 
    calculateDistance, 
    userCoords 
  } = useContext(AppContext);

  // Fallback if not loaded properly
  const doc = currentUser || { id: 1, name: "Dr. Sarah Jenkins", specialization: "General Physician", charges: 1200, rating: 4.9 };

  // Filter appointments specifically for this doctor
  const doctorAppointments = appointments.filter(
    appt => appt.serviceType === 'doctor' && appt.serviceId === doc.id
  );

  const pendingVisits = doctorAppointments.filter(a => a.status === 'confirmed');
  const completedVisits = doctorAppointments.filter(a => a.status === 'completed');

  // Vitals simulation for cases
  const patientVitals = {
    "Donald Carter": { bp: "128/82 mmHg", pulse: "74 bpm", temp: "98.6 °F", bloodSugar: "105 mg/dL" },
    "Margaret Carter": { bp: "135/88 mmHg", pulse: "68 bpm", temp: "98.2 °F", bloodSugar: "120 mg/dL" },
    "Alice Cooper": { bp: "120/80 mmHg", pulse: "82 bpm", temp: "99.1 °F", bloodSugar: "98 mg/dL" }
  };

  return (
    <div className="min-h-screen bg-light-gray pb-16">
      
      {/* Header Profile Dashboard */}
      <div className="bg-white border-b border-slate-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4.5">
              {doc.photo ? (
                <img 
                  src={doc.photo} 
                  alt={doc.name} 
                  className="w-16 h-16 rounded-3xl object-cover border-2 border-primary/10 shadow-sm"
                />
              ) : (
                <div className="w-16 h-16 rounded-3xl bg-primary/10 text-primary flex items-center justify-center border-2 border-primary/10 shadow-sm font-sans font-extrabold text-lg select-none">
                  {doc.name.replace('Dr. ', '').split(' ').map(n => n[0]).join('')}
                </div>
              )}
              <div>
                <span className="inline-flex items-center gap-1 bg-accent-soft text-primary text-[10px] font-extrabold px-2.5 py-0.5 rounded-full border border-accent-light">
                  <Stethoscope className="h-3 w-3" /> Active Practitioner Portal
                </span>
                <h1 className="font-sans font-extrabold text-2xl text-dark mt-1">{doc.name}</h1>
                <p className="text-xs text-primary font-bold">{doc.specialization} · Verified License</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="bg-slate-50 border border-slate-100 px-4 py-2.5 rounded-2xl text-center">
                <span className="text-[9px] uppercase font-bold text-slate-400">Consultation Rating</span>
                <div className="flex items-center gap-1 justify-center mt-0.5 text-amber-500">
                  <Star className="fill-amber-400 text-amber-400 h-3.5 w-3.5" />
                  <span className="text-sm font-extrabold text-dark">{doc.rating || '4.9'}</span>
                </div>
              </div>
              <div className="bg-slate-50 border border-slate-100 px-4 py-2.5 rounded-2xl text-center">
                <span className="text-[9px] uppercase font-bold text-slate-400">Total Consultations</span>
                <p className="text-sm font-extrabold text-dark mt-0.5">{doctorAppointments.length}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* ===================== LEFT COLUMN: CLINICAL QUEUE ===================== */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <h2 className="font-sans font-extrabold text-lg text-dark">Active Patient Visitation Queue</h2>
              <p className="text-xs text-dark-muted mt-0.5">Advance patient tracking milestones as you arrive at their location.</p>
            </div>

            {pendingVisits.length === 0 ? (
              <div className="bg-white rounded-3xl p-10 border border-slate-100 shadow-premium text-center">
                <Smile className="h-12 w-12 text-emerald-500 mx-auto mb-3" />
                <p className="font-bold text-dark text-sm">No Pending Visits Scheduled</p>
                <p className="text-xs text-slate-400 mt-1">Excellent! You are all caught up on home healthcare dispatches.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {pendingVisits.map((appt, idx) => {
                  const patientBp = patientVitals[appt.patientName] || { bp: "120/80 mmHg", pulse: "72 bpm", temp: "98.6 °F", bloodSugar: "100 mg/dL" };
                  
                  // Compute tracking index (starts at 1 in state, maps to index 0)
                  const trackIndex = appt.trackingStep ? appt.trackingStep - 1 : (appt.status === 'completed' ? 4 : 1);
                  const isEmergency = appt.isEmergency;

                  return (
                    <motion.div
                      key={appt.id}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      className={`bg-white border rounded-3xl p-6 shadow-premium transition-all hover:shadow-premium-hover ${
                        isEmergency ? 'border-red-100 bg-gradient-to-br from-white to-red-50/10' : 'border-slate-100'
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-50 pb-4">
                        <div className="flex items-center gap-3">
                          <div className={`p-2.5 rounded-2xl ${isEmergency ? 'bg-red-50 text-red-600 animate-pulse' : 'bg-blue-50 text-primary'}`}>
                            <User className="h-5 w-5" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <h3 className="font-bold text-dark text-sm">{appt.patientName}</h3>
                              {isEmergency && (
                                <span className="text-[9px] font-extrabold uppercase bg-red-100 text-red-600 border border-red-200 px-2 py-0.5 rounded-full">
                                  Critical Emergency
                                </span>
                              )}
                            </div>
                            <p className="text-[10px] text-slate-400 font-bold">Age: {appt.patientAge} · Distance: {doc.lat ? calculateDistance(userCoords.lat, userCoords.lng, doc.lat, doc.lng) : '1.2'} km away</p>
                            {appt.address && (
                              <p className="text-[10px] text-slate-500 mt-1 flex items-center gap-1 font-bold">
                                <MapPin className="h-3.5 w-3.5 text-primary shrink-0" />
                                <span>Address: {appt.address}</span>
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center gap-3 text-xs text-dark-muted font-semibold bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-100">
                          <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5 text-primary" /> {appt.date}</span>
                          <span>•</span>
                          <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5 text-primary" /> {appt.time}</span>
                        </div>
                      </div>

                      {/* Symptoms & Vitals */}
                      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="bg-slate-50/50 rounded-2xl p-4 border border-slate-100">
                          <h4 className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">Patient Symptoms</h4>
                          <p className="text-xs text-dark mt-1 font-medium leading-relaxed">{appt.symptoms || 'Routine clinic evaluation.'}</p>
                        </div>

                        <div className="bg-slate-50/50 rounded-2xl p-4 border border-slate-100">
                          <h4 className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mb-1.5">Shared Vitals (Last Checked)</h4>
                          <div className="grid grid-cols-2 gap-2 text-[10px] font-bold text-dark">
                            <p>Blood Pressure: <span className="text-primary">{patientBp.bp}</span></p>
                            <p>Pulse: <span className="text-primary">{patientBp.pulse}</span></p>
                            <p>Body Temp: <span className="text-primary">{patientBp.temp}</span></p>
                            <p>Blood Sugar: <span className="text-primary">{patientBp.bloodSugar}</span></p>
                          </div>
                        </div>
                      </div>

                      {/* Stepping Timeline */}
                      <div className="mt-5 pt-5 border-t border-slate-100">
                        <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mb-3">Consultation Status Pipeline</p>
                        <div className="flex items-center justify-between overflow-x-auto pb-2">
                          {trackingSteps.map((step, sIdx) => {
                            const isPast = sIdx < trackIndex;
                            const isCurrent = sIdx === trackIndex;
                            return (
                              <React.Fragment key={step}>
                                <div className="flex flex-col items-center text-center shrink-0">
                                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center text-[9px] font-extrabold transition-all ${
                                    isPast 
                                      ? 'bg-primary border-primary text-white'
                                      : isCurrent
                                        ? 'border-primary text-primary bg-white animate-pulse'
                                        : 'border-slate-200 text-slate-300 bg-white'
                                  }`}>
                                    {isPast ? '✓' : sIdx + 1}
                                  </div>
                                  <span className={`text-[9px] mt-1 font-bold max-w-[70px] leading-tight ${isCurrent ? 'text-primary' : isPast ? 'text-slate-500' : 'text-slate-300'}`}>
                                    {step}
                                  </span>
                                </div>
                                {sIdx < trackingSteps.length - 1 && (
                                  <div className={`flex-1 h-0.5 min-w-[20px] mb-4 mx-1 rounded-full ${sIdx < trackIndex ? 'bg-primary' : 'bg-slate-100'}`} />
                                )}
                              </React.Fragment>
                            );
                          })}
                        </div>
                      </div>

                      {/* Action buttons */}
                      {trackIndex < 4 && (
                        <div className="mt-4 flex justify-end">
                          <button
                            onClick={() => advanceAppointmentStep(appt.id)}
                            className="bg-primary hover:bg-primary-hover text-white font-extrabold text-xs px-5 py-3 rounded-xl shadow-md transition-all hover:scale-102 flex items-center gap-1.5"
                          >
                            <span>Mark as "{trackingSteps[trackIndex + 1]}"</span>
                            <ChevronRight className="h-4 w-4" />
                          </button>
                        </div>
                      )}
                    </motion.div>
                  );
                })}
              </div>
            )}
          </div>

          {/* ===================== RIGHT COLUMN: SCHEDULE & REVIEWS ===================== */}
          <div className="space-y-6">
            
            {/* Consultation Schedule Info */}
            <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-premium">
              <h3 className="font-sans font-bold text-base text-dark mb-3">Availability Schedule</h3>
              <p className="text-xs text-dark-muted leading-relaxed mb-4">
                Your profile is active on CareStep's listing maps. Patients can book home visits during your listed availabilities.
              </p>
              
              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 space-y-2.5">
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase">Consultation Timings</p>
                  <p className="text-xs font-bold text-dark mt-0.5">{doc.availability || 'Mon - Fri, 09:00 AM - 05:00 PM'}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase">Base Charges per visit</p>
                  <p className="text-xs font-bold text-emerald-600 mt-0.5">₹{doc.charges || '1200'} (Includes travel fee)</p>
                </div>
              </div>
            </div>

            {/* Completed Visits Log */}
            <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-premium">
              <h3 className="font-sans font-bold text-base text-dark mb-4">Completed Consultations Log</h3>
              {completedVisits.length === 0 ? (
                <p className="text-xs text-slate-400 italic text-center py-6">No completed visits in this session.</p>
              ) : (
                <div className="space-y-3">
                  {completedVisits.map(appt => (
                    <div key={appt.id} className="border border-slate-100 rounded-xl p-3.5 flex items-center justify-between text-xs">
                      <div>
                        <p className="font-bold text-dark">{appt.patientName}</p>
                        <p className="text-[10px] text-slate-400 font-medium mt-0.5">{appt.date} · {appt.time}</p>
                      </div>
                      <div className="flex items-center gap-1 text-emerald-600 font-bold bg-emerald-50 px-2 py-1 rounded-lg">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        <span>Done</span>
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
