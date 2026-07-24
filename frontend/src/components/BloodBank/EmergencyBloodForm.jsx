import React, { useState, useContext } from 'react';
import { AppContext } from '../../context/AppContext';
import { AlertTriangle, Droplets, Phone, User, CheckCircle2, Siren } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

export default function EmergencyBloodForm() {
  const { submitBloodRequest, bloodRequests, donors } = useContext(AppContext);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    patientName: '',
    bloodGroup: 'O-',
    urgencyLevel: 'emergency',
    contact: ''
  });

  const handleChange = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = e => {
    e.preventDefault();
    if (!form.patientName || !form.contact) return;
    submitBloodRequest(form);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 6000);
    setForm({ patientName: '', bloodGroup: 'O-', urgencyLevel: 'emergency', contact: '' });
  };

  const recentRequests = bloodRequests.slice(0, 3);

  return (
    <div className="space-y-5">

      {/* Emergency Alert Banner */}
      <div className="bg-gradient-to-r from-red-600 to-red-500 text-white p-4 rounded-2xl flex items-center gap-3 shadow-lg">
        <div className="bg-white/20 p-2.5 rounded-xl">
          <Siren className="h-6 w-6 animate-pulse" />
        </div>
        <div>
          <h3 className="font-bold text-sm">Emergency Blood Dispatch</h3>
          <p className="text-[11px] text-red-100 mt-0.5">Submit critical requests — our network will broadcast to eligible donors within a 15km radius immediately.</p>
        </div>
      </div>

      <AnimatePresence>
        {submitted && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="bg-emerald-50 border border-emerald-200 p-4 rounded-2xl flex items-center gap-3"
          >
            <CheckCircle2 className="h-6 w-6 text-emerald-500 shrink-0" />
            <div>
              <p className="font-bold text-emerald-800 text-sm">Request Broadcast Sent!</p>
              <p className="text-xs text-emerald-600 mt-0.5">All eligible nearby donors have been alerted. Check below for matching progress.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Request Form */}
      <form onSubmit={handleSubmit} className="bg-white border border-slate-100 rounded-2xl p-5 shadow-premium space-y-4">
        <h4 className="font-bold text-dark text-sm">Submit Blood Requirement</h4>

        {/* Urgency Selector */}
        <div className="grid grid-cols-2 gap-3">
          {['emergency', 'normal'].map(level => (
            <button
              key={level}
              type="button"
              onClick={() => setForm(p => ({ ...p, urgencyLevel: level }))}
              className={`p-3 rounded-xl border-2 text-xs font-bold transition-all ${
                form.urgencyLevel === level
                  ? level === 'emergency'
                    ? 'bg-red-50 border-red-400 text-red-700'
                    : 'bg-accent-soft border-primary text-primary'
                  : 'bg-white border-slate-200 text-dark-muted hover:border-slate-300'
              }`}
            >
              {level === 'emergency' ? '🚨 URGENT Emergency' : '⏱ Standard Request'}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Patient Name</label>
            <div className="relative">
              <User className="absolute left-3 top-3 h-3.5 w-3.5 text-slate-400" />
              <input
                name="patientName"
                value={form.patientName}
                onChange={handleChange}
                placeholder="Patient full name"
                className="w-full text-xs p-3 pl-9 rounded-xl border border-slate-200 focus:border-primary focus:outline-none"
                required
              />
            </div>
          </div>
          <div>
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Contact Number</label>
            <div className="relative">
              <Phone className="absolute left-3 top-3 h-3.5 w-3.5 text-slate-400" />
              <input
                name="contact"
                value={form.contact}
                onChange={handleChange}
                placeholder="e.g. +91 94480 76543"
                className="w-full text-xs p-3 pl-9 rounded-xl border border-slate-200 focus:border-primary focus:outline-none"
                required
              />
            </div>
          </div>
        </div>

        {/* Blood Group Grid Selector */}
        <div>
          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-2">Required Blood Group</label>
          <div className="grid grid-cols-4 gap-2">
            {BLOOD_GROUPS.map(grp => (
              <button
                key={grp}
                type="button"
                onClick={() => setForm(p => ({ ...p, bloodGroup: grp }))}
                className={`py-2.5 rounded-xl border-2 font-extrabold text-sm transition-all ${
                  form.bloodGroup === grp
                    ? 'bg-red-500 border-red-500 text-white shadow-md scale-105'
                    : 'bg-white border-slate-200 text-slate-700 hover:border-red-300 hover:bg-red-50'
                }`}
              >
                {grp}
              </button>
            ))}
          </div>
        </div>

        {/* Nearby eligible donors count */}
        <div className="bg-accent-soft/30 border border-slate-100 p-3 rounded-xl flex items-center gap-2 text-xs">
          <Droplets className="h-4 w-4 text-red-500 shrink-0" />
          <span className="text-dark-muted">
            <strong className="text-dark">{donors.filter(d => d.bloodGroup === form.bloodGroup && d.eligible).length}</strong> eligible {form.bloodGroup} donors found in network
          </span>
        </div>

        <button
          type="submit"
          className={`w-full font-bold text-xs py-3.5 rounded-xl shadow-md transition-all hover:scale-[1.01] active:scale-95 ${
            form.urgencyLevel === 'emergency'
              ? 'bg-red-500 hover:bg-red-600 text-white'
              : 'bg-primary hover:bg-primary-hover text-white'
          }`}
        >
          {form.urgencyLevel === 'emergency' ? '🚨 Broadcast Emergency Request NOW' : 'Submit Blood Request'}
        </button>
      </form>

      {/* Recent Requests Feed */}
      {recentRequests.length > 0 && (
        <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-premium">
          <h4 className="font-bold text-dark text-sm mb-4">Recent Request Status</h4>
          <div className="space-y-3">
            {recentRequests.map(req => (
              <div key={req.id} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="bg-red-100 text-red-600 font-extrabold text-xs w-8 h-8 rounded-lg flex items-center justify-center">
                    {req.bloodGroup}
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-dark">{req.patientName}</p>
                    <p className="text-[10px] text-dark-muted capitalize">{req.urgencyLevel} · Contact Shared with Donors</p>
                  </div>
                </div>
                <span className={`text-[10px] font-bold px-2 py-1 rounded-lg border ${
                  req.status === 'fulfilled'
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-100'
                    : req.status === 'matched'
                      ? 'bg-blue-50 text-blue-700 border-blue-100'
                      : 'bg-amber-50 text-amber-700 border-amber-100'
                }`}>
                  {req.status === 'fulfilled' ? 'Fulfilled ✓' : req.status === 'matched' ? 'Matched ●' : 'Searching…'}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
