import React, { useContext, useState } from 'react';
import { AppContext } from '../../context/AppContext';
import { CheckCircle2, Circle, Clock, Pill, HeartPulse, Activity, Bell, Plus, X, AlertTriangle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function WellnessDashboard({ caretaker }) {
  const { elderRoutines, elderMedications, toggleRoutineTask, toggleMedication, addMedication, addNotification } = useContext(AppContext);
  const [showAddMed, setShowAddMed] = useState(false);
  const [newMed, setNewMed] = useState({ name: '', dosage: '', time: '' });
  const [familyAlertSent, setFamilyAlertSent] = useState(false);

  const routines = elderRoutines[caretaker.id] || [];
  const medications = elderMedications[caretaker.id] || [];

  const completedRoutines = routines.filter(r => r.completed).length;
  const takenMeds = medications.filter(m => m.taken).length;

  const handleAddMed = () => {
    if (!newMed.name || !newMed.dosage || !newMed.time) return;
    addMedication(caretaker.id, newMed.name, newMed.dosage, newMed.time);
    setNewMed({ name: '', dosage: '', time: '' });
    setShowAddMed(false);
  };

  const handleFamilyAlert = () => {
    addNotification('alert', '🔔 Family Notification Sent', `Emergency wellness alert sent to registered family contacts for ${caretaker.name}'s patient.`);
    setFamilyAlertSent(true);
    setTimeout(() => setFamilyAlertSent(false), 4000);
  };

  // Simulated vitals data
  const vitals = [
    { label: "Heart Rate", value: "72 bpm", icon: HeartPulse, color: "text-red-500", bg: "bg-red-50", bar: 72, max: 120 },
    { label: "Blood Pressure", value: "118/76", icon: Activity, color: "text-primary", bg: "bg-accent-soft", bar: 78, max: 100 },
    { label: "Sleep Quality", value: "7.2 hrs", icon: Clock, color: "text-indigo-500", bg: "bg-indigo-50", bar: 72, max: 100 }
  ];

  return (
    <div className="space-y-5">

      {/* Caretaker & Patient Header */}
      <div className="bg-gradient-to-r from-primary to-secondary text-white p-5 rounded-2xl flex items-center justify-between shadow-lg">
        <div className="flex items-center gap-4">
          <img src={caretaker.photo} alt={caretaker.name} className="w-12 h-12 rounded-xl object-cover border-2 border-white/30" />
          <div>
            <p className="text-xs text-white/70 font-medium">Active Caregiver</p>
            <h3 className="font-bold text-base">{caretaker.name}</h3>
            <p className="text-[11px] text-white/80">{caretaker.specialization}</p>
          </div>
        </div>
        <div className="flex flex-col items-end gap-2">
          <div className="flex items-center gap-1.5 bg-white/20 border border-white/20 px-2.5 py-1 rounded-full text-[11px] font-bold">
            <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
            On Duty
          </div>
          <button
            onClick={handleFamilyAlert}
            className={`flex items-center gap-1.5 text-[10px] font-bold px-3 py-1.5 rounded-full transition-all border ${
              familyAlertSent
                ? 'bg-emerald-500 border-emerald-400 text-white'
                : 'bg-white/15 border-white/20 text-white hover:bg-white/25'
            }`}
          >
            <Bell className="h-3 w-3" />
            {familyAlertSent ? 'Alert Sent ✓' : 'Alert Family'}
          </button>
        </div>
      </div>

      {/* Vitals Grid */}
      <div>
        <h4 className="text-xs font-bold text-dark uppercase tracking-wider mb-3">Live Wellness Indicators</h4>
        <div className="grid grid-cols-3 gap-3">
          {vitals.map((vital, idx) => (
            <div key={idx} className={`${vital.bg} p-4 rounded-2xl border border-white/50`}>
              <vital.icon className={`h-5 w-5 ${vital.color} mb-2`} />
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">{vital.label}</p>
              <p className={`text-base font-extrabold ${vital.color} mt-0.5`}>{vital.value}</p>
              <div className="mt-2 bg-white/60 rounded-full h-1.5 overflow-hidden">
                <div
                  className={`h-full rounded-full ${vital.color.replace('text-', 'bg-')}`}
                  style={{ width: `${vital.bar}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

        {/* Daily Routine Tracker */}
        <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-premium">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h4 className="font-bold text-dark text-sm">Daily Routine Checklist</h4>
              <p className="text-[10px] text-dark-muted mt-0.5">{completedRoutines}/{routines.length} Tasks Completed</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-accent-soft flex items-center justify-center">
              <span className="text-primary font-extrabold text-sm">{Math.round((completedRoutines / Math.max(routines.length, 1)) * 100)}%</span>
            </div>
          </div>

          {/* Progress bar */}
          <div className="mb-4 bg-slate-100 rounded-full h-1.5 overflow-hidden">
            <motion.div
              className="h-full bg-primary rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${(completedRoutines / Math.max(routines.length, 1)) * 100}%` }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            />
          </div>

          <div className="space-y-2">
            {routines.map((task) => (
              <button
                key={task.id}
                onClick={() => toggleRoutineTask(caretaker.id, task.id)}
                className={`w-full flex items-center gap-3 p-3 rounded-xl text-left transition-all border ${
                  task.completed
                    ? 'bg-emerald-50 border-emerald-100 text-emerald-800'
                    : 'bg-slate-50 border-slate-100 text-dark-muted hover:border-primary/20 hover:bg-accent-soft/30'
                }`}
              >
                {task.completed ? (
                  <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                ) : (
                  <Circle className="h-4 w-4 text-slate-300 shrink-0" />
                )}
                <div className="flex-1 min-w-0">
                  <p className={`text-xs font-semibold truncate ${task.completed ? 'line-through opacity-60' : ''}`}>{task.task}</p>
                </div>
                <span className="text-[10px] text-slate-400 shrink-0">{task.time}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Medication Tracker */}
        <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-premium">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h4 className="font-bold text-dark text-sm">Medication Reminders</h4>
              <p className="text-[10px] text-dark-muted mt-0.5">{takenMeds}/{medications.length} Doses Administered</p>
            </div>
            <button
              onClick={() => setShowAddMed(!showAddMed)}
              className="flex items-center gap-1 text-[10px] font-bold bg-primary/10 text-primary px-2.5 py-1.5 rounded-lg hover:bg-primary/20 transition-all"
            >
              <Plus className="h-3.5 w-3.5" />
              Add Med
            </button>
          </div>

          {/* Add Med Form */}
          <AnimatePresence>
            {showAddMed && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mb-4 overflow-hidden"
              >
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 space-y-2">
                  <input
                    type="text"
                    value={newMed.name}
                    onChange={(e) => setNewMed(p => ({ ...p, name: e.target.value }))}
                    placeholder="Medication name"
                    className="w-full text-xs p-2 rounded-lg border border-slate-200 focus:border-primary focus:outline-none bg-white"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={newMed.dosage}
                      onChange={(e) => setNewMed(p => ({ ...p, dosage: e.target.value }))}
                      placeholder="Dosage (e.g. 10mg)"
                      className="text-xs p-2 rounded-lg border border-slate-200 focus:border-primary focus:outline-none bg-white"
                    />
                    <input
                      type="text"
                      value={newMed.time}
                      onChange={(e) => setNewMed(p => ({ ...p, time: e.target.value }))}
                      placeholder="Time (e.g. 09:00 AM)"
                      className="text-xs p-2 rounded-lg border border-slate-200 focus:border-primary focus:outline-none bg-white"
                    />
                  </div>
                  <div className="flex gap-2">
                    <button onClick={handleAddMed} className="flex-1 bg-primary text-white text-[10px] font-bold py-2 rounded-lg hover:bg-primary-hover transition-all">
                      Add Medication
                    </button>
                    <button onClick={() => setShowAddMed(false)} className="p-2 rounded-lg hover:bg-slate-200 transition-all text-slate-400">
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="space-y-2">
            {medications.map((med) => (
              <button
                key={med.id}
                onClick={() => toggleMedication(caretaker.id, med.id)}
                className={`w-full flex items-center gap-3 p-3 rounded-xl text-left transition-all border ${
                  med.taken
                    ? 'bg-emerald-50 border-emerald-100'
                    : 'bg-slate-50 border-slate-100 hover:border-primary/20 hover:bg-accent-soft/30'
                }`}
              >
                <div className={`p-1.5 rounded-lg ${med.taken ? 'bg-emerald-100' : 'bg-primary/10'}`}>
                  <Pill className={`h-3.5 w-3.5 ${med.taken ? 'text-emerald-600' : 'text-primary'}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`text-xs font-semibold truncate ${med.taken ? 'text-emerald-700 line-through opacity-70' : 'text-dark'}`}>{med.name}</p>
                  <p className="text-[10px] text-slate-400">{med.dosage}</p>
                </div>
                <div className="text-right shrink-0">
                  <span className="text-[10px] text-slate-400 block">{med.time}</span>
                  <span className={`text-[10px] font-bold block mt-0.5 ${med.taken ? 'text-emerald-500' : 'text-amber-500'}`}>
                    {med.taken ? 'Taken ✓' : 'Pending'}
                  </span>
                </div>
              </button>
            ))}
            {medications.length === 0 && (
              <div className="text-center py-6 text-xs text-slate-400">
                No medications scheduled yet.
              </div>
            )}
          </div>
        </div>
      </div>

    </div>
  );
}
