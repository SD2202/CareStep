import React, { useState, useContext } from 'react';
import { AppContext } from '../../context/AppContext';
import { CheckCircle2, Circle, HeartHandshake, User, Phone, Calendar, Clock, Droplets } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

const eligibilityChecks = [
  { id: 1, label: "I am at least 18 years old", required: true },
  { id: 2, label: "My weight is above 50kg (110 lbs)", required: true },
  { id: 3, label: "I have not donated blood in the last 90 days", required: true },
  { id: 4, label: "I am not currently on blood-thinning medication", required: true },
  { id: 5, label: "I have not had any fever or illness in the past 14 days", required: true },
  { id: 6, label: "I consent to home blood collection by a certified phlebotomist", required: true }
];

const timeSlots = ["08:00 AM", "09:30 AM", "11:00 AM", "01:00 PM", "02:30 PM", "04:00 PM"];

export default function DonationRequestForm() {
  const { bookHomeDonation } = useContext(AppContext);
  const [step, setStep] = useState(1); // 1: eligibility, 2: details, 3: success
  const [checks, setChecks] = useState({});
  const [form, setForm] = useState({
    donorName: '',
    donorAge: '',
    bloodGroup: 'O+',
    contact: '',
    date: new Date().toISOString().split('T')[0],
    time: '09:30 AM'
  });

  const allChecked = eligibilityChecks.every(c => checks[c.id]);
  const handleCheck = id => setChecks(p => ({ ...p, [id]: !p[id] }));
  const handleChange = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = e => {
    e.preventDefault();
    if (!form.donorName || !form.contact) return;
    bookHomeDonation(form);
    setStep(3);
  };

  return (
    <div className="space-y-5">

      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-primary to-accent text-white p-5 rounded-2xl flex items-center gap-4 shadow-lg">
        <div className="bg-white/20 p-3 rounded-xl">
          <HeartHandshake className="h-7 w-7" />
        </div>
        <div>
          <h3 className="font-bold text-base">Schedule Home Blood Donation</h3>
          <p className="text-[11px] text-white/80 mt-0.5">A certified phlebotomist will come to your location. No clinic visit needed.</p>
        </div>
      </div>

      <AnimatePresence mode="wait">

        {/* Step 1: Eligibility Check */}
        {step === 1 && (
          <motion.div
            key="eligibility"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="bg-white border border-slate-100 rounded-2xl p-5 shadow-premium space-y-4"
          >
            <div>
              <h4 className="font-bold text-dark text-sm">Eligibility Checklist</h4>
              <p className="text-[11px] text-dark-muted mt-0.5">Please confirm all criteria below to proceed with scheduling.</p>
            </div>

            <div className="space-y-2">
              {eligibilityChecks.map(check => (
                <button
                  key={check.id}
                  type="button"
                  onClick={() => handleCheck(check.id)}
                  className={`w-full flex items-start gap-3 p-3 rounded-xl border text-left transition-all ${
                    checks[check.id]
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                      : 'bg-slate-50 border-slate-100 text-dark-muted hover:border-primary/20'
                  }`}
                >
                  {checks[check.id]
                    ? <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                    : <Circle className="h-4 w-4 text-slate-300 shrink-0 mt-0.5" />
                  }
                  <span className="text-xs leading-relaxed">{check.label}</span>
                </button>
              ))}
            </div>

            {/* Eligibility progress */}
            <div>
              <div className="flex justify-between text-[10px] text-slate-400 mb-1">
                <span>Eligibility Progress</span>
                <span>{Object.values(checks).filter(Boolean).length} / {eligibilityChecks.length}</span>
              </div>
              <div className="bg-slate-100 rounded-full h-2 overflow-hidden">
                <motion.div
                  className="h-full bg-emerald-500 rounded-full"
                  animate={{ width: `${(Object.values(checks).filter(Boolean).length / eligibilityChecks.length) * 100}%` }}
                  transition={{ duration: 0.4 }}
                />
              </div>
            </div>

            <button
              type="button"
              onClick={() => allChecked && setStep(2)}
              disabled={!allChecked}
              className={`w-full font-bold text-xs py-3.5 rounded-xl transition-all ${
                allChecked
                  ? 'bg-primary hover:bg-primary-hover text-white shadow-md'
                  : 'bg-slate-100 text-slate-400 cursor-not-allowed'
              }`}
            >
              {allChecked ? 'I Am Eligible — Schedule Donation ▶' : `Complete ${eligibilityChecks.length - Object.values(checks).filter(Boolean).length} more checks`}
            </button>
          </motion.div>
        )}

        {/* Step 2: Donor Details */}
        {step === 2 && (
          <motion.form
            key="details"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            onSubmit={handleSubmit}
            className="bg-white border border-slate-100 rounded-2xl p-5 shadow-premium space-y-4"
          >
            <div className="flex items-center justify-between">
              <h4 className="font-bold text-dark text-sm">Donor Information</h4>
              <button type="button" onClick={() => setStep(1)} className="text-[10px] text-primary hover:underline">
                ← Back to Eligibility
              </button>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="col-span-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Donor Full Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-3 h-3.5 w-3.5 text-slate-400" />
                  <input name="donorName" value={form.donorName} onChange={handleChange}
                    placeholder="Your full name"
                    className="w-full text-xs p-3 pl-9 rounded-xl border border-slate-200 focus:border-primary focus:outline-none" required />
                </div>
              </div>
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Age</label>
                <input name="donorAge" value={form.donorAge} onChange={handleChange}
                  type="number" placeholder="e.g. 35"
                  className="w-full text-xs p-3 rounded-xl border border-slate-200 focus:border-primary focus:outline-none" required />
              </div>
            </div>

            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Contact Number</label>
              <div className="relative">
                <Phone className="absolute left-3 top-3 h-3.5 w-3.5 text-slate-400" />
                <input name="contact" value={form.contact} onChange={handleChange}
                  placeholder="e.g. +91 98860 12345"
                  className="w-full text-xs p-3 pl-9 rounded-xl border border-slate-200 focus:border-primary focus:outline-none" required />
              </div>
            </div>

            {/* Blood Group Selection */}
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-2">Your Blood Group</label>
              <div className="grid grid-cols-4 gap-2">
                {BLOOD_GROUPS.map(grp => (
                  <button key={grp} type="button"
                    onClick={() => setForm(p => ({ ...p, bloodGroup: grp }))}
                    className={`py-2.5 rounded-xl border-2 font-extrabold text-sm transition-all ${
                      form.bloodGroup === grp
                        ? 'bg-primary border-primary text-white shadow-md scale-105'
                        : 'bg-white border-slate-200 text-slate-700 hover:border-primary/30'
                    }`}
                  >{grp}</button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Preferred Date</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-3 h-3.5 w-3.5 text-slate-400" />
                  <input type="date" name="date" value={form.date} onChange={handleChange}
                    className="w-full text-xs p-3 pl-9 rounded-xl border border-slate-200 focus:border-primary focus:outline-none" />
                </div>
              </div>
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Preferred Time</label>
                <div className="relative">
                  <Clock className="absolute left-3 top-3 h-3.5 w-3.5 text-slate-400" />
                  <select name="time" value={form.time} onChange={handleChange}
                    className="w-full text-xs p-3 pl-9 rounded-xl border border-slate-200 focus:border-primary focus:outline-none appearance-none">
                    {timeSlots.map(ts => <option key={ts}>{ts}</option>)}
                  </select>
                </div>
              </div>
            </div>

            <button type="submit"
              className="w-full bg-primary hover:bg-primary-hover text-white font-bold text-xs py-3.5 rounded-xl shadow-md transition-all">
              Schedule Home Blood Collection
            </button>
          </motion.form>
        )}

        {/* Step 3: Confirmed */}
        {step === 3 && (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white border border-emerald-200 rounded-2xl p-8 shadow-premium text-center space-y-4"
          >
            <div className="mx-auto w-16 h-16 bg-emerald-100 text-emerald-500 rounded-full flex items-center justify-center relative shadow-lg">
              <Droplets className="h-8 w-8 fill-emerald-200" />
              <div className="absolute -inset-1 bg-emerald-300/30 rounded-full animate-ping pointer-events-none" />
            </div>
            <div>
              <h4 className="font-bold text-dark text-lg">Donation Scheduled!</h4>
              <p className="text-xs text-dark-muted mt-1 leading-relaxed">
                A certified phlebotomist will visit your location on <strong>{form.date}</strong> at <strong>{form.time}</strong>. Thank you for saving lives!
              </p>
            </div>
            <div className="bg-accent-soft/40 p-4 rounded-xl text-xs text-dark-muted leading-relaxed border border-slate-100">
              Your donor record has been added to our network. We will send you a confirmation SMS and email with the technician's details.
            </div>
            <button onClick={() => setStep(1)}
              className="w-full border border-slate-200 text-dark-muted font-bold text-xs py-3 rounded-xl hover:bg-slate-50 transition-all">
              Schedule Another Donation
            </button>
          </motion.div>
        )}

      </AnimatePresence>
    </div>
  );
}
