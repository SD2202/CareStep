import React, { useState, useContext } from 'react';
import { AppContext } from '../../context/AppContext';
import { X, Calendar, Clock, CreditCard, ShieldAlert, Award, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function BookingModal({ doctor, onClose }) {
  const { bookDoctor } = useContext(AppContext);
  const [step, setStep] = useState(1); // 1: Details, 2: Checkout, 3: Success
  const [paymentMethod, setPaymentMethod] = useState('upi'); // 'upi' or 'card'
  const [formData, setFormData] = useState({
    patientName: '',
    patientAge: '',
    symptoms: '',
    address: '',
    date: new Date().toISOString().split('T')[0],
    time: '10:00 AM',
    isEmergency: false,
    cardNum: '',
    cardExpiry: '',
    cardCvc: ''
  });

  const timeSlots = ["09:00 AM", "10:00 AM", "11:00 AM", "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM"];

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleNext = (e) => {
    e.preventDefault();
    if (!formData.patientName || !formData.patientAge || !formData.address) {
      alert("Please fill in patient name, age, and home address.");
      return;
    }
    setStep(2);
  };

  const handleCheckout = (e) => {
    e.preventDefault();
    // Call mock API booking
    bookDoctor({
      doctorId: doctor.id,
      patientName: formData.patientName,
      patientAge: formData.patientAge,
      symptoms: formData.symptoms,
      address: formData.address,
      date: formData.date,
      time: formData.time,
      isEmergency: formData.isEmergency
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
            <h3 className="font-bold text-dark text-lg">Book Home Visit</h3>
            <p className="text-xs text-dark-muted">with {doctor.name}</p>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-xl hover:bg-slate-200 text-dark-muted transition-colors">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto flex-1">
          <AnimatePresence mode="wait">
            
            {/* Step 1: Patient details */}
            {step === 1 && (
              <motion.form
                key="step1"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                onSubmit={handleNext}
                className="space-y-4"
              >
                {/* Emergency Toggler */}
                <div className={`p-4 rounded-2xl border transition-all ${
                  formData.isEmergency 
                    ? 'bg-red-50/50 border-red-200 text-red-900' 
                    : 'bg-accent-soft/30 border-slate-100 text-slate-800'
                }`}>
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input 
                      type="checkbox" 
                      name="isEmergency"
                      checked={formData.isEmergency}
                      onChange={handleInputChange}
                      className="mt-1 h-4 w-4 rounded border-slate-300 text-red-600 focus:ring-red-500" 
                    />
                    <div>
                      <span className="font-bold text-xs uppercase tracking-wider block flex items-center gap-1">
                        <ShieldAlert className={`h-4 w-4 ${formData.isEmergency ? 'text-red-500 animate-pulse' : 'text-slate-500'}`} />
                        Urgent Emergency Visit
                      </span>
                      <span className="text-[11px] text-dark-muted block mt-0.5">
                        Select if you require immediate medical dispatch. Doctor will be routed on high priority.
                      </span>
                    </div>
                  </label>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div className="col-span-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Patient Full Name</label>
                    <input 
                      type="text" 
                      name="patientName"
                      value={formData.patientName}
                      onChange={handleInputChange}
                      placeholder="e.g. Eleanor Carter"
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
                      placeholder="e.g. 74"
                      className="w-full text-xs p-3 rounded-xl border border-slate-200 focus:border-primary focus:outline-none"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Home Address for Visit</label>
                  <input 
                    type="text" 
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    placeholder="e.g. Apt 302, Prestige Heights, MG Road, Bengaluru"
                    className="w-full text-xs p-3 rounded-xl border border-slate-200 focus:border-primary focus:outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Symptoms / Notes for doctor</label>
                  <textarea 
                    name="symptoms"
                    value={formData.symptoms}
                    onChange={handleInputChange}
                    placeholder="Describe patient's condition, e.g. severe flu, blood pressure check..."
                    className="w-full text-xs p-3 rounded-xl border border-slate-200 focus:border-primary focus:outline-none h-20 resize-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Date</label>
                    <div className="relative">
                      <input 
                        type="date" 
                        name="date"
                        value={formData.date}
                        onChange={handleInputChange}
                        className="w-full text-xs p-3 rounded-xl border border-slate-200 focus:border-primary focus:outline-none pl-9"
                      />
                      <Calendar className="h-4 w-4 text-slate-400 absolute left-3 top-3.5" />
                    </div>
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Time</label>
                    <div className="relative">
                      <select 
                        name="time"
                        value={formData.time}
                        onChange={handleInputChange}
                        className="w-full text-xs p-3 rounded-xl border border-slate-200 focus:border-primary focus:outline-none pl-9 appearance-none"
                      >
                        {timeSlots.map((ts, idx) => (
                          <option key={idx} value={ts}>{ts}</option>
                        ))}
                      </select>
                      <Clock className="h-4 w-4 text-slate-400 absolute left-3 top-3.5" />
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-primary hover:bg-primary-hover text-white text-xs font-bold py-3.5 rounded-xl mt-4 transition-all"
                >
                  Continue to Checkout
                </button>
              </motion.form>
            )}

            {/* Step 2: Payment/Review */}
            {step === 2 && (
              <motion.form
                key="step2"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                onSubmit={handleCheckout}
                className="space-y-4"
              >
                <div className="bg-slate-50 border border-slate-100 p-4 rounded-2xl space-y-2">
                  <h4 className="text-xs font-bold text-dark">Appointment Summary</h4>
                  <div className="flex justify-between text-xs text-dark-muted">
                    <span>Patient Name:</span>
                    <span className="font-semibold text-dark">{formData.patientName} (Age: {formData.patientAge})</span>
                  </div>
                  <div className="flex justify-between text-xs text-dark-muted">
                    <span>Timing Slot:</span>
                    <span className="font-semibold text-dark">{formData.date} at {formData.time}</span>
                  </div>
                  <div className="flex justify-between text-xs text-dark-muted">
                    <span>Home Address:</span>
                    <span className="font-semibold text-dark truncate max-w-[220px]">{formData.address}</span>
                  </div>
                  <div className="flex justify-between text-xs text-dark-muted">
                    <span>Visit Type:</span>
                    <span className={`font-semibold ${formData.isEmergency ? 'text-red-600' : 'text-primary'}`}>
                      {formData.isEmergency ? 'Urgent Emergency Visit' : 'Regular Home Consultation'}
                    </span>
                  </div>
                  <div className="border-t border-slate-200/50 pt-2 flex justify-between text-sm font-bold text-dark">
                    <span>Total Consultation Charge:</span>
                    <span>₹{formData.isEmergency ? doctor.charges + 500 : doctor.charges}</span>
                  </div>
                  {formData.isEmergency && (
                    <span className="text-[10px] text-red-500 font-medium block text-right mt-1">* Includes ₹500 priority dispatch surcharge</span>
                  )}
                </div>

                <div className="space-y-3">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-0.5">Payment Method</label>
                  
                  {/* Payment Tabs */}
                  <div className="flex bg-slate-100 p-0.5 rounded-xl border border-slate-200">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('upi')}
                      className={`flex-1 text-center py-2 text-[10px] font-bold rounded-lg transition-all ${
                        paymentMethod === 'upi' ? 'bg-white text-primary shadow-sm' : 'text-slate-500'
                      }`}
                    >
                      UPI / PhonePe / GPay
                    </button>
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('card')}
                      className={`flex-1 text-center py-2 text-[10px] font-bold rounded-lg transition-all ${
                        paymentMethod === 'card' ? 'bg-white text-primary shadow-sm' : 'text-slate-500'
                      }`}
                    >
                      Credit / Debit Card
                    </button>
                  </div>

                  {paymentMethod === 'upi' ? (
                    <div className="border border-slate-200 rounded-2xl p-4 bg-white space-y-2">
                      <div className="flex items-center gap-3 border border-slate-100 p-2.5 rounded-xl bg-slate-50">
                        <span className="text-[10px] font-bold text-slate-400 uppercase">UPI ID</span>
                        <input
                          type="text"
                          placeholder="e.g. dilip@okaxis"
                          className="text-xs border-none w-full focus:outline-none bg-transparent font-semibold"
                        />
                      </div>
                      <span className="text-[9px] text-slate-400 block leading-tight">
                        * Supports mock transaction validation via UPI deep-link networks.
                      </span>
                    </div>
                  ) : (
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
                  )}
                  <span className="text-[9px] text-slate-400 block leading-tight">
                    * CareStep operates a mock billing sandbox. No actual payments will be charged.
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
                    className="flex-1 bg-primary hover:bg-primary-hover text-white font-bold text-xs py-3.5 rounded-xl shadow-md transition-all"
                  >
                    Confirm Booking
                  </button>
                </div>
              </motion.form>
            )}

            {/* Step 3: Success */}
            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-8 space-y-4"
              >
                <div className="mx-auto w-16 h-16 bg-emerald-100 text-emerald-500 rounded-full flex items-center justify-center relative shadow-lg">
                  <Award className="h-8 w-8" />
                  <div className="absolute -inset-1 bg-emerald-300/30 rounded-full animate-ping pointer-events-none" />
                </div>
                <div>
                  <h4 className="font-bold text-dark text-lg">Booking Confirmed!</h4>
                  <p className="text-xs text-dark-muted mt-1 leading-relaxed">
                    Appointment with <strong>{doctor.name}</strong> has been booked for <strong>{formData.date}</strong> at <strong>{formData.time}</strong>.
                  </p>
                </div>
                
                <div className="bg-accent-soft/30 border border-slate-100 p-4 rounded-2xl text-left space-y-1.5 text-xs text-slate-700">
                  <div className="flex items-center gap-1.5 text-primary font-bold">
                    <Sparkles className="h-4 w-4" />
                    <span>Real-time Tracking Active</span>
                  </div>
                  <p className="text-[11px] leading-relaxed text-dark-muted">
                    We have created an active tracking pipeline. Check <strong>My Dashboard</strong> to monitor doctor route statuses, vitals, and reports.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  className="w-full bg-slate-900 hover:bg-black text-white font-bold text-xs py-3 rounded-xl transition-all"
                >
                  Return to Portal
                </button>
              </motion.div>
            )}

          </AnimatePresence>
        </div>

      </motion.div>
    </div>
  );
}
