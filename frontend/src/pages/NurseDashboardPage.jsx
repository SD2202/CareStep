import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { 
  Users, 
  HeartPulse, 
  Calendar, 
  Activity, 
  FileText, 
  CheckCircle, 
  Award,
  AlertTriangle,
  ClipboardList
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import WellnessDashboard from '../components/ElderlyCare/WellnessDashboard';

export default function NurseDashboardPage() {
  const { currentUser, appointments, caretakers } = useContext(AppContext);
  const [selectedPatientId, setSelectedPatientId] = useState(null);

  // Fallback if not loaded
  const nurse = currentUser || { id: 2, name: "Anita Desai", specialization: "Dementia & Medical Care", experience: 10, skills: ["Alzheimer Care", "Vitals Checking"], certifications: ["RN", "BLS"] };

  // Find active care contracts for this nurse
  const activeContracts = appointments.filter(
    appt => appt.serviceType === 'caretaker' && appt.serviceId === nurse.id
  );

  // Initialize selected patient if not set
  if (activeContracts.length > 0 && selectedPatientId === null) {
    setSelectedPatientId(activeContracts[0].id);
  }

  const selectedAppt = activeContracts.find(a => a.id === selectedPatientId);

  return (
    <div className="min-h-screen bg-light-gray pb-16">
      
      {/* Header Profile Dashboard */}
      <div className="bg-white border-b border-slate-100 shadow-sm font-sans">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4.5">
              <img 
                src={nurse.photo || "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200"} 
                alt={nurse.name} 
                className="w-16 h-16 rounded-3xl object-cover border-2 border-primary/10 shadow-sm"
              />
              <div>
                <span className="inline-flex items-center gap-1.5 bg-purple-50 text-purple-600 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full border border-purple-100">
                  <ClipboardList className="h-3 w-3" /> Certified Nursing Specialist Portal
                </span>
                <h1 className="font-sans font-extrabold text-2xl text-dark mt-1">{nurse.name}</h1>
                <p className="text-xs text-purple-600 font-bold">{nurse.specialization} · CN/RN Registered</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="bg-slate-50 border border-slate-100 px-4 py-2.5 rounded-2xl text-center">
                <span className="text-[9px] uppercase font-bold text-slate-400">Total Years Exp</span>
                <p className="text-sm font-extrabold text-dark mt-0.5">{nurse.experience} Years</p>
              </div>
              <div className="bg-slate-50 border border-slate-100 px-4 py-2.5 rounded-2xl text-center">
                <span className="text-[9px] uppercase font-bold text-slate-400">Active Patients</span>
                <p className="text-sm font-extrabold text-dark mt-0.5">{activeContracts.length}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 font-sans">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* ===================== LEFT COLUMN: PATIENTS LIST ===================== */}
          <div className="space-y-6">
            <div>
              <h2 className="font-sans font-extrabold text-lg text-dark">Active Client Rosters</h2>
              <p className="text-xs text-dark-muted mt-0.5">Select a patient contract to access checklists and vitals loggers.</p>
            </div>

            {activeContracts.length === 0 ? (
              <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-premium text-center">
                <Users className="h-10 w-10 text-slate-200 mx-auto mb-2" />
                <p className="text-xs font-semibold text-slate-400">No active care contracts currently.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {activeContracts.map(appt => {
                  const isActive = appt.id === selectedPatientId;
                  return (
                    <button
                      key={appt.id}
                      onClick={() => setSelectedPatientId(appt.id)}
                      className={`w-full text-left p-4 rounded-2xl border transition-all flex items-start gap-3.5 group ${
                        isActive
                          ? 'bg-purple-50/50 border-purple-200 shadow-sm'
                          : 'bg-white border-slate-100 hover:border-purple-200'
                      }`}
                    >
                      <div className={`p-2 rounded-xl shrink-0 ${
                        isActive ? 'bg-purple-100 text-purple-600' : 'bg-slate-50 text-slate-400 group-hover:bg-purple-50 group-hover:text-purple-600'
                      }`}>
                        <Users className="h-4.5 w-4.5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between">
                          <p className={`text-xs font-bold ${isActive ? 'text-purple-950' : 'text-dark'}`}>{appt.patientName}</p>
                          <span className="text-[9px] font-extrabold text-purple-600 bg-purple-50 px-2 py-0.5 rounded-full border border-purple-100">CONFIRMED</span>
                        </div>
                        <p className="text-[10px] text-slate-400 font-semibold mt-1">Age: {appt.patientAge} · Plan: {appt.symptoms.replace("Care contract duration: ", "")}</p>
                        <div className="flex items-center gap-1.5 text-[9px] text-slate-400 font-bold mt-2">
                          <Calendar className="h-3 w-3 text-purple-500" /> Start Date: {appt.date}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Nurse Certifications and Skills */}
            <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-premium">
              <h3 className="text-xs font-bold text-dark uppercase tracking-wider mb-3">Skills & Certifications</h3>
              <div className="flex flex-wrap gap-1.5 mb-4">
                {nurse.skills.map(skill => (
                  <span key={skill} className="bg-slate-50 border border-slate-100 text-[9px] font-bold text-slate-500 px-2 py-0.5 rounded">
                    {skill}
                  </span>
                ))}
              </div>
              
              <div className="space-y-2 border-t border-slate-50 pt-3">
                {nurse.certifications.map((cert, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-[10px] font-bold text-dark-muted">
                    <Award className="h-4 w-4 text-purple-500 shrink-0" />
                    <span>{cert}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* ===================== RIGHT COLUMN: WELLNESS INTERACTION ===================== */}
          <div className="lg:col-span-2">
            {selectedAppt ? (
              <div>
                <div className="mb-4">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400">Operational Console</span>
                  <h2 className="font-sans font-extrabold text-lg text-dark">Wellness Log for {selectedAppt.patientName}</h2>
                </div>
                {/* Embed the standard WellnessDashboard component */}
                <WellnessDashboard caretaker={nurse} />
              </div>
            ) : (
              <div className="bg-white rounded-3xl p-16 border border-slate-100 shadow-premium text-center">
                <ClipboardList className="h-14 w-14 text-slate-200 mx-auto mb-3" />
                <p className="font-bold text-dark text-sm">Select a Care Contract</p>
                <p className="text-xs text-slate-400 mt-1">Select an active elderly care patient from the left column to view their wellness checklists.</p>
              </div>
            )}
          </div>

        </div>
      </div>

    </div>
  );
}
