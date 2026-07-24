import React, { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { Home, Users, Droplets, Search, SlidersHorizontal } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import DoctorCard from '../components/HomeDoctor/DoctorCard';
import BookingModal from '../components/HomeDoctor/BookingModal';
import CaretakerCard from '../components/ElderlyCare/CaretakerCard';
import CaretakerHireModal from '../components/ElderlyCare/CaretakerHireModal';
import BloodBankFinder from '../components/BloodBank/BloodBankFinder';
import EmergencyBloodForm from '../components/BloodBank/EmergencyBloodForm';
import DonationRequestForm from '../components/BloodBank/DonationRequestForm';

const SPECIALIZATIONS = ['All', 'General Physician', 'Pediatrician', 'Cardiologist', 'Geriatrician', 'Orthopedist', 'Neurologist'];
const CARETAKER_SKILLS = ['All', 'Dementia Care', 'Mobility Assistance', 'Post-Stroke Care', 'Alzheimer Care', 'Wound Care'];

export default function ServicesPage() {
  const { doctors, caretakers, servicesActiveTab, setServicesActiveTab, calculateDistance, userCoords } = useContext(AppContext);

  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [selectedCaretaker, setSelectedCaretaker] = useState(null);
  const [doctorSearch, setDoctorSearch] = useState('');
  const [doctorSpec, setDoctorSpec] = useState('All');
  const [caretakerSearch, setCaretakerSearch] = useState('');
  const [caretakerSkill, setCaretakerSkill] = useState('All');
  const [bloodSubTab, setBloodSubTab] = useState('finder'); // 'finder', 'emergency', 'donate'

  const tabs = [
    { id: 'doctors', label: 'Home Doctors', icon: Home },
    { id: 'caretakers', label: 'Elderly Care', icon: Users },
    { id: 'blood-bank', label: 'Blood Bank', icon: Droplets }
  ];

  const bloodTabs = [
    { id: 'finder', label: 'Find Blood Banks' },
    { id: 'emergency', label: 'Urgent Request' },
    { id: 'donate', label: 'Donate at Home' }
  ];

  // Filter + Sort Doctors
  const filteredDoctors = doctors
    .filter(d => d.isApproved)
    .filter(d => {
      const matchSearch = d.name.toLowerCase().includes(doctorSearch.toLowerCase()) ||
        d.specialization.toLowerCase().includes(doctorSearch.toLowerCase());
      const matchSpec = doctorSpec === 'All' || d.specialization === doctorSpec;
      return matchSearch && matchSpec;
    })
    .map(d => ({ ...d, distance: calculateDistance(userCoords.lat, userCoords.lng, d.lat, d.lng) }))
    .sort((a, b) => a.distance - b.distance);

  // Filter + Sort Caretakers
  const filteredCaretakers = caretakers
    .filter(c => c.isApproved)
    .filter(c => {
      const matchSearch = c.name.toLowerCase().includes(caretakerSearch.toLowerCase());
      const matchSkill = caretakerSkill === 'All' || c.skills.some(s => s.toLowerCase().includes(caretakerSkill.toLowerCase()));
      return matchSearch && matchSkill;
    })
    .map(c => ({ ...c, distance: calculateDistance(userCoords.lat, userCoords.lng, c.lat, c.lng) }))
    .sort((a, b) => a.distance - b.distance);

  return (
    <div className="min-h-screen bg-light-gray">

      {/* Page Header */}
      <div className="bg-white border-b border-slate-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <h1 className="font-sans font-extrabold text-2xl text-dark">Find Services</h1>
          <p className="text-xs text-dark-muted mt-1">Browse, filter, and book premium healthcare services near your location.</p>

          {/* Main Service Tabs */}
          <div className="flex gap-2 mt-4 overflow-x-auto pb-1">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setServicesActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex-shrink-0 ${
                  servicesActiveTab === tab.id
                    ? 'bg-primary text-white shadow-sm'
                    : 'bg-white border border-slate-200 text-dark-muted hover:border-primary/30 hover:text-primary'
                }`}
              >
                <tab.icon className="h-3.5 w-3.5" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <AnimatePresence mode="wait">

          {/* ===== DOCTORS TAB ===== */}
          {servicesActiveTab === 'doctors' && (
            <motion.div key="doctors" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>

              {/* Filters */}
              <div className="flex flex-col sm:flex-row gap-3 mb-6">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                  <input
                    value={doctorSearch}
                    onChange={e => setDoctorSearch(e.target.value)}
                    placeholder="Search by name or specialization..."
                    className="w-full text-xs p-3 pl-10 rounded-xl border border-slate-200 bg-white focus:border-primary focus:outline-none shadow-sm"
                  />
                </div>
                <div className="relative">
                  <SlidersHorizontal className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                  <select
                    value={doctorSpec}
                    onChange={e => setDoctorSpec(e.target.value)}
                    className="text-xs p-3 pl-10 pr-8 rounded-xl border border-slate-200 bg-white focus:border-primary focus:outline-none appearance-none shadow-sm min-w-[200px]"
                  >
                    {SPECIALIZATIONS.map(s => <option key={s}>{s}</option>)}
                  </select>
                </div>
              </div>

              {/* Results count */}
              <p className="text-[11px] text-dark-muted mb-4 font-medium">
                Showing <strong className="text-dark">{filteredDoctors.length}</strong> approved doctors near your location, sorted by proximity
              </p>

              {filteredDoctors.length === 0 ? (
                <div className="text-center py-20">
                  <Home className="h-14 w-14 mx-auto text-slate-200 mb-3" />
                  <p className="font-semibold text-dark-muted">No doctors match your filters.</p>
                  <button onClick={() => { setDoctorSearch(''); setDoctorSpec('All'); }} className="mt-3 text-xs text-primary hover:underline">
                    Clear filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                  {filteredDoctors.map(doc => (
                    <motion.div
                      key={doc.id}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35 }}
                    >
                      <DoctorCard doctor={doc} distance={doc.distance} onBook={setSelectedDoctor} />
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {/* ===== CARETAKERS TAB ===== */}
          {servicesActiveTab === 'caretakers' && (
            <motion.div key="caretakers" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>

              {/* Filters */}
              <div className="flex flex-col sm:flex-row gap-3 mb-6">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                  <input
                    value={caretakerSearch}
                    onChange={e => setCaretakerSearch(e.target.value)}
                    placeholder="Search caretakers by name..."
                    className="w-full text-xs p-3 pl-10 rounded-xl border border-slate-200 bg-white focus:border-primary focus:outline-none shadow-sm"
                  />
                </div>
                <div className="relative">
                  <SlidersHorizontal className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                  <select
                    value={caretakerSkill}
                    onChange={e => setCaretakerSkill(e.target.value)}
                    className="text-xs p-3 pl-10 pr-8 rounded-xl border border-slate-200 bg-white focus:border-primary focus:outline-none appearance-none shadow-sm min-w-[200px]"
                  >
                    {CARETAKER_SKILLS.map(s => <option key={s}>{s}</option>)}
                  </select>
                </div>
              </div>

              <p className="text-[11px] text-dark-muted mb-4 font-medium">
                Showing <strong className="text-dark">{filteredCaretakers.length}</strong> approved caretakers near you, sorted by proximity
              </p>

              {filteredCaretakers.length === 0 ? (
                <div className="text-center py-20">
                  <Users className="h-14 w-14 mx-auto text-slate-200 mb-3" />
                  <p className="font-semibold text-dark-muted">No caretakers match your filters.</p>
                  <button onClick={() => { setCaretakerSearch(''); setCaretakerSkill('All'); }} className="mt-3 text-xs text-primary hover:underline">
                    Clear filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                  {filteredCaretakers.map(ct => (
                    <motion.div
                      key={ct.id}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35 }}
                    >
                      <CaretakerCard caretaker={ct} distance={ct.distance} onHire={setSelectedCaretaker} />
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {/* ===== BLOOD BANK TAB ===== */}
          {servicesActiveTab === 'blood-bank' && (
            <motion.div key="blood-bank" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>

              {/* Blood sub-tabs */}
              <div className="flex gap-2 mb-6 overflow-x-auto pb-1">
                {bloodTabs.map(bt => (
                  <button
                    key={bt.id}
                    onClick={() => setBloodSubTab(bt.id)}
                    className={`px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex-shrink-0 ${
                      bloodSubTab === bt.id
                        ? 'bg-red-500 text-white shadow-sm'
                        : 'bg-white border border-slate-200 text-dark-muted hover:border-red-300 hover:text-red-600'
                    }`}
                  >
                    {bt.label}
                  </button>
                ))}
              </div>

              <AnimatePresence mode="wait">
                {bloodSubTab === 'finder' && (
                  <motion.div key="finder" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    <BloodBankFinder />
                  </motion.div>
                )}
                {bloodSubTab === 'emergency' && (
                  <motion.div key="emergency" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    <EmergencyBloodForm />
                  </motion.div>
                )}
                {bloodSubTab === 'donate' && (
                  <motion.div key="donate" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    <DonationRequestForm />
                  </motion.div>
                )}
              </AnimatePresence>

            </motion.div>
          )}

        </AnimatePresence>
      </div>

      {/* Booking Modals */}
      <AnimatePresence>
        {selectedDoctor && (
          <BookingModal doctor={selectedDoctor} onClose={() => setSelectedDoctor(null)} />
        )}
      </AnimatePresence>
      <AnimatePresence>
        {selectedCaretaker && (
          <CaretakerHireModal caretaker={selectedCaretaker} onClose={() => setSelectedCaretaker(null)} />
        )}
      </AnimatePresence>

    </div>
  );
}
