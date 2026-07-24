import React, { useState, useContext } from 'react';
import { AppContext } from '../../context/AppContext';
import { X, Calendar, DollarSign, CreditCard, HeartPulse, HeartHandshake } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function CaretakerHireModal({ caretaker, onClose }) {
  const { hireCaretaker } = useContext(AppContext);
  const [step, setStep] = useState(1); // 1: Form, 2: Checkout, 3: Success
  const [formData, setFormData] = useState({
    patientName: '',
    patientAge: '',
    duration: 'weekly', // 'daily', 'weekly', 'monthly'
    daysCount: 5,
    startDate: new Date().toISOString().split('T')[0],
    careNotes: '',
    cardNum: '',
    cardExpiry: '',
    cardCvc: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const calculateCost = () => {
    if (formData.duration === 'daily') {
      return caretaker.pricing.daily * parseInt(formData.daysCount || 0);
    } else if (formData.duration === 'weekly') {
      return caretaker.pricing.weekly;
    } else {
      return caretaker.pricing.monthly;
    }
  };

  const handleNext = (e) => {
    e.preventDefault();
    if (!formData.patientName || !formData.patientAge) {
      alert("Please fill in patient name and age.");
      return;
    }
    setStep(2);
  };

  const handleHireSubmit = (e) => {
    e.preventDefault();
    hireCaretaker({
      caretakerId: caretaker.id,
      patientName: formData.patientName,
      patientAge: formData.patientAge,
      duration: `${formData.duration === 'daily' ? `${formData.daysCount} Days` : formData.duration === 'weekly' ? '1 Week' : '1 Month'} Care`,
      startDate: formData.startDate
    });
    setStep(3);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm font-sans">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-white rounded-3xl shadow-2xl border border-slate-100 w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]"
      >
        
        {/* Header */}
        <div className="flex justify-between items-center px-6 py-4 border-b border-slate-100 bg-slate-50">
          <div>
            <h3 className="font-bold text-dark text-lg">Hire Vetted Caregiver</h3>
            <p className="text-xs text-dark-muted">Matching with {caretaker.name}</p>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-xl hover:bg-slate-200 text-dark-muted transition-colors">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto flex-1">
          <AnimatePresence mode="wait">
            
            {/* Step 1: Booking form */}
            {step === 1 && (
              <motion.form
                key="hire-form"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                onSubmit={handleNext}
                className="space-y-4"
              >
                <div className="grid grid-cols-3 gap-3">
                  <div className="col-span-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Elderly Patient Name</label>
                    <input 
                      type="text" 
                      name="patientName"
                      value={formData.patientName}
                      onChange={handleInputChange}
                      placeholder="e.g. Margaret Carter"
                      className="w-full text-xs p-3 rounded-xl border border-slate-200 focus:border-primary focus:outline-none"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Age</label>
                    <input 
                      type="number" 
                      name="patientAge"
                      value={formData.patientAge}
                      onChange={handleInputChange}
                      placeholder="e.g. 78"
                      className="w-full text-xs p-3 rounded-xl border border-slate-200 focus:border-primary focus:outline-none"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Hire Schedule Type</label>
                    <select
                      name="duration"
                      value={formData.duration}
                      onChange={handleInputChange}
                      className="w-full text-xs p-3 rounded-xl border border-slate-200 focus:border-primary focus:outline-none"
                    >
                      <option value="daily">Daily Plan</option>
                      <option value="weekly">Weekly Plan (Saves 10%)</option>
                      <option value="monthly">Monthly Plan (Saves 25%)</option>
                    </select>
                  </div>
                  <div>
                    {formData.duration === 'daily' ? (
                      <>
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Number of Days</label>
                        <input 
                          type="number" 
                          name="daysCount"
                          value={formData.daysCount}
                          onChange={handleInputChange}
                          className="w-full text-xs p-3 rounded-xl border border-slate-200 focus:border-primary focus:outline-none"
                          min="1"
                        />
                      </>
                    ) : (
                      <>
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Start Date</label>
                        <input 
                          type="date" 
                          name="startDate"
                          value={formData.startDate}
                          onChange={handleInputChange}
                          className="w-full text-xs p-3 rounded-xl border border-slate-200 focus:border-primary focus:outline-none"
                        />
                      </>
                    )}
                  </div>
                </div>

                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Critical Care Notes & Routine Needs</label>
                  <textarea 
                    name="careNotes"
                    value={formData.careNotes}
                    onChange={handleInputChange}
                    placeholder="e.g. Needs support with physical walking, diabetes pill schedule, memory exercises..."
                    className="w-full text-xs p-3 rounded-xl border border-slate-200 focus:border-primary focus:outline-none h-20 resize-none"
                  />
                </div>

                {/* Costs Summary Banner */}
                <div className="bg-slate-50 p-4.5 rounded-2xl flex items-center justify-between border border-slate-100">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400">Total Care Charge</span>
                    <p className="text-xl font-extrabold text-dark mt-0.5">₹{calculateCost()}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] bg-primary/10 text-primary px-2.5 py-1 rounded-full font-bold">
                      {formData.duration.toUpperCase()} RATE
                    </span>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-primary hover:bg-primary-hover text-white text-xs font-bold py-3.5 rounded-xl transition-all"
                >
                  Continue to Hire Agreement
                </button>
              </motion.form>
            )}

            {/* Step 2: Checkout */}
            {step === 2 && (
              <motion.form
                key="hire-checkout"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                onSubmit={handleHireSubmit}
                className="space-y-4"
              >
                <div className="bg-slate-50 border border-slate-100 p-4 rounded-2xl space-y-2 text-xs">
                  <h4 className="font-bold text-dark mb-2">Caregiver Hire Details</h4>
                  <div className="flex justify-between text-dark-muted">
                    <span>Care Provider:</span>
                    <span className="font-semibold text-dark">{caretaker.name}</span>
                  </div>
                  <div className="flex justify-between text-dark-muted">
                    <span>Patient Name:</span>
                    <span className="font-semibold text-dark">{formData.patientName} (Age: {formData.patientAge})</span>
                  </div>
                  <div className="flex justify-between text-dark-muted">
                    <span>Plan Starts:</span>
                    <span className="font-semibold text-dark">{formData.startDate}</span>
                  </div>
                  <div className="border-t border-slate-200/50 pt-2 flex justify-between text-sm font-bold text-dark">
                    <span>Contract Grand Total:</span>
                    <span>₹{calculateCost()}</span>
                  </div>
                </div>

                {/* Mock Card Input */}
                <div className="space-y-3">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Billing / Care Card Checkout</label>
                  <div className="border border-slate-200 rounded-2xl overflow-hidden divide-y divide-slate-100">
                    <div className="p-3 bg-white flex items-center gap-3">
                      <CreditCard className="h-4 w-4 text-slate-400 shrink-0" />
                      <input 
                        type="text" 
                        name="cardNum"
                        value={formData.cardNum}
                        onChange={handleInputChange}
                        className="text-xs border-none w-full focus:outline-none" 
                        placeholder="Card Number"
                      />
                    </div>
                    <div className="grid grid-cols-2">
                      <div className="p-3 bg-white border-r border-slate-100">
                        <input 
                          type="text" 
                          name="cardExpiry"
                          value={formData.cardExpiry}
                          onChange={handleInputChange}
                          className="text-xs border-none w-full focus:outline-none" 
                          placeholder="MM/YY"
                        />
                      </div>
                      <div className="p-3 bg-white">
                        <input 
                          type="text" 
                          name="cardCvc"
                          value={formData.cardCvc}
                          onChange={handleInputChange}
                          className="text-xs border-none w-full focus:outline-none" 
                          placeholder="CVC"
                        />
                      </div>
                    </div>
                  </div>
                  <span className="text-[10px] text-slate-400 block leading-tight">
                    * Caretakers undergo comprehensive biometric security checks. CareStep supports automatic escrow release after check-ins.
                  </span>
                </div>

                <div className="flex gap-3 pt-3">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="flex-1 border border-slate-200 hover:bg-slate-50 text-dark-muted font-bold text-xs py-3.5 rounded-xl transition-all"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    className="flex-1 bg-primary hover:bg-primary-hover text-white font-bold text-xs py-3.5 rounded-xl shadow-md transition-all animate-pulse"
                  >
                    Authorize Hire Agreement
                  </button>
                </div>
              </motion.form>
            )}

            {/* Step 3: Success */}
            {step === 3 && (
              <motion.div
                key="hire-success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-8 space-y-4"
              >
                <div className="mx-auto w-16 h-16 bg-emerald-100 text-emerald-500 rounded-full flex items-center justify-center relative shadow-lg">
                  <HeartHandshake className="h-8 w-8" />
                  <div className="absolute -inset-1 bg-emerald-300/30 rounded-full animate-ping pointer-events-none" />
                </div>
                <div>
                  <h4 className="font-bold text-dark text-lg">Caretaker Hired!</h4>
                  <p className="text-xs text-dark-muted mt-1 leading-relaxed">
                    <strong>{caretaker.name}</strong> is now assigned to care for <strong>{formData.patientName}</strong> starting <strong>{formData.startDate}</strong>.
                  </p>
                </div>
                
                <div className="bg-accent-soft/30 border border-slate-100 p-4 rounded-2xl text-left space-y-1.5 text-xs text-slate-700">
                  <div className="flex items-center gap-1.5 text-primary font-bold">
                    <HeartPulse className="h-4 w-4" />
                    <span>Elderly Care Dashboard Active</span>
                  </div>
                  <p className="text-[11px] leading-relaxed text-dark-muted">
                    We have loaded {caretaker.name}'s daily clinical checklist, medication tracking charts, and emergency alerts. You can view these in the **Caregiver Dashboard** under **My Dashboard**.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  className="w-full bg-slate-900 hover:bg-black text-white font-bold text-xs py-3 rounded-xl transition-all"
                >
                  Enter Care Dashboard
                </button>
              </motion.div>
            )}

          </AnimatePresence>
        </div>

      </motion.div>
    </div>
  );
}
