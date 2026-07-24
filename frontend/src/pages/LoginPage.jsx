import React, { useState, useContext, useEffect } from 'react';
import { AppContext } from '../context/AppContext';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  HeartPulse, 
  Mail, 
  Lock, 
  ArrowRight, 
  User, 
  ShieldAlert, 
  ShieldCheck, 
  Activity, 
  Droplets,
  Users
} from 'lucide-react';

const slideTexts = [
  {
    icon: ShieldCheck,
    color: 'text-primary',
    bg: 'bg-blue-100',
    title: 'HIPAA Compliant Security',
    desc: 'All health profiles, routines, and doctor appointments are fully protected with bank-grade encryption.'
  },
  {
    icon: Activity,
    color: 'text-emerald-600',
    bg: 'bg-emerald-100',
    title: 'Real-Time Operational Sync',
    desc: 'Advance clinical consultation milestones and update patient routines instantaneously across all portals.'
  },
  {
    icon: Users,
    color: 'text-purple-600',
    bg: 'bg-purple-100',
    title: 'Background Verified Support',
    desc: 'Connect with certified nursing practitioners and home-visit general physicians directly verified by our boards.'
  }
];

export default function LoginPage() {
  const { login, loginAsRole, registerUser } = useContext(AppContext);
  const [isLoginTab, setIsLoginTab] = useState(true);
  
  // Form state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // New Sign Up details state
  const [fullName, setFullName] = useState('');
  const [selectedRole, setSelectedRole] = useState('user'); // 'user', 'doctor', 'nurse', 'blood_bank'
  // Doctor sub-fields
  const [doctorSpeciality, setDoctorSpeciality] = useState('General Physician');
  const [doctorCharges, setDoctorCharges] = useState('');
  const [doctorExperience, setDoctorExperience] = useState('');
  // Nurse sub-fields
  const [nurseCert, setNurseCert] = useState('Certified Nursing Assistant (CNA)');
  const [nurseSpeciality, setNurseSpeciality] = useState('Elderly Care & Mobility');
  const [nurseRate, setNurseRate] = useState('');
  // Blood Bank sub-fields
  const [bankAddress, setBankAddress] = useState('');
  const [bankContact, setBankContact] = useState('');
  // Patient sub-fields
  const [patientAge, setPatientAge] = useState('');
  const [patientBloodGroup, setPatientBloodGroup] = useState('O+');

  // Slideshow state
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % slideTexts.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please fill in all credential fields.');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      if (isLoginTab) {
        const success = login(email, password);
        setLoading(false);
        if (!success) {
          setError('Invalid email or password. Try using one of our Quick Demo shortcuts below.');
        }
      } else {
        // Registering new account
        if (!fullName) {
          setError('Please enter your full name.');
          setLoading(false);
          return;
        }

        let registrationDetails = {
          role: selectedRole,
          email,
          fullName
        };

        if (selectedRole === 'doctor') {
          if (!doctorCharges || !doctorExperience) {
            setError('Please complete all professional credentials.');
            setLoading(false);
            return;
          }
          registrationDetails.specialization = doctorSpeciality;
          registrationDetails.charges = doctorCharges;
          registrationDetails.experience = doctorExperience;
          registrationDetails.photo = null;
        } 
        else if (selectedRole === 'nurse') {
          if (!nurseRate) {
            setError('Please specify your billing rate.');
            setLoading(false);
            return;
          }
          registrationDetails.certification = nurseCert;
          registrationDetails.specialization = nurseSpeciality;
          registrationDetails.rate = nurseRate;
        }
        else if (selectedRole === 'blood_bank') {
          if (!bankAddress || !bankContact) {
            setError('Please enter center contact and location address.');
            setLoading(false);
            return;
          }
          registrationDetails.address = bankAddress;
          registrationDetails.contact = bankContact;
        }
        else { // user
          if (!patientAge) {
            setError('Please enter patient age.');
            setLoading(false);
            return;
          }
          registrationDetails.age = patientAge;
          registrationDetails.bloodGroup = patientBloodGroup;
        }

        registerUser(registrationDetails);
        setLoading(false);
      }
    }, 800);
  };

  const handleQuickLogin = (role, profileId) => {
    setLoading(true);
    setTimeout(() => {
      loginAsRole(role, profileId);
      setLoading(false);
    }, 400);
  };

  const SlideIcon = slideTexts[currentSlide].icon;

  return (
    <div className="min-h-screen bg-slate-50 flex items-stretch overflow-hidden">
      
      {/* ===================== LEFT PANE: TRUST SLIDESHOW ===================== */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-primary to-secondary p-12 flex-col justify-between relative overflow-hidden">
        {/* Glow Spheres */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-accent/20 rounded-full blur-3xl translate-x-1/3 translate-y-1/3" />

        {/* Branding header */}
        <div className="flex items-center gap-2 text-white relative z-10">
          <div className="bg-white/15 p-2 rounded-2xl backdrop-blur-md">
            <HeartPulse className="h-6 w-6 text-white" />
          </div>
          <span className="font-sans font-extrabold text-xl tracking-tight">CareStep</span>
        </div>

        {/* Slider content */}
        <div className="max-w-md my-auto relative z-10 text-white min-h-[180px] flex flex-col justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
              className="space-y-4"
            >
              <div className="inline-flex p-3 rounded-2xl bg-white/10 backdrop-blur-md">
                <SlideIcon className="h-7 w-7 text-white" />
              </div>
              <h2 className="font-sans font-extrabold text-3xl leading-tight">
                {slideTexts[currentSlide].title}
              </h2>
              <p className="text-sm text-blue-100/90 leading-relaxed font-medium">
                {slideTexts[currentSlide].desc}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Dots Indicator */}
          <div className="flex gap-1.5 mt-6">
            {slideTexts.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentSlide(i)}
                className={`h-1.5 rounded-full transition-all ${
                  currentSlide === i ? 'w-6 bg-white' : 'w-1.5 bg-white/40'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Bottom Trust Stamp */}
        <div className="text-white/60 text-[10px] relative z-10 font-bold uppercase tracking-widest flex items-center gap-2">
          <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
          HIPAA & Clinical Board Certified System
        </div>
      </div>

      {/* ===================== RIGHT PANE: FORM & DEMO SHORTCUTS ===================== */}
      <div className="w-full lg:w-1/2 bg-white flex flex-col justify-center items-center px-4 sm:px-12 py-16 overflow-y-auto">
        <div className="w-full max-w-md space-y-7">
          
          {/* Logo on Mobile */}
          <div className="flex lg:hidden items-center gap-2 justify-center mb-4">
            <div className="bg-primary/10 p-2 rounded-xl text-primary">
              <HeartPulse className="h-6 w-6" />
            </div>
            <span className="font-sans font-extrabold text-xl tracking-tight text-dark">
              Care<span className="text-primary">Step</span>
            </span>
          </div>

          {/* Tab Selection */}
          <div className="flex border-b border-slate-100 p-0.5 bg-slate-50 rounded-2xl">
            <button
              onClick={() => { setIsLoginTab(true); setError(''); }}
              className={`flex-1 text-center py-3 text-xs font-bold rounded-xl transition-all ${
                isLoginTab 
                  ? 'bg-white text-primary shadow-sm'
                  : 'text-dark-muted hover:text-dark'
              }`}
            >
              Sign In to CareStep
            </button>
            <button
              onClick={() => { setIsLoginTab(false); setError(''); }}
              className={`flex-1 text-center py-3 text-xs font-bold rounded-xl transition-all ${
                !isLoginTab 
                  ? 'bg-white text-primary shadow-sm'
                  : 'text-dark-muted hover:text-dark'
              }`}
            >
              Create Account
            </button>
          </div>

          {/* Core Credentials Form */}
          <div>
            <div className="text-center lg:text-left mb-6">
              <h1 className="font-sans font-extrabold text-2xl text-dark">
                {isLoginTab ? 'Welcome Back' : 'Get Premium Care'}
              </h1>
              <p className="text-xs text-dark-muted mt-1 leading-relaxed">
                {isLoginTab 
                  ? 'Sign in with your clinical credentials or test with our quick demo shortcuts.' 
                  : 'Sign up to register as a patient or partner clinical professional.'}
              </p>
            </div>

            {error && (
              <motion.div
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-red-50 text-red-600 border border-red-200 p-3 rounded-2xl text-xs font-bold flex items-center gap-2 mb-4"
              >
                <ShieldAlert className="h-4 w-4 shrink-0" />
                <span>{error}</span>
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Full Name field only for Signup */}
              {!isLoginTab && (
                <div className="space-y-1">
                  <label className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500 block">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Eleanor Carter"
                      className="w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-primary focus:bg-white rounded-2xl text-xs text-dark font-medium transition-all outline-none"
                      required
                    />
                  </div>
                </div>
              )}

              <div className="space-y-1">
                <label className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500 block">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-primary focus:bg-white rounded-2xl text-xs text-dark font-medium transition-all outline-none"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500 block">Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-primary focus:bg-white rounded-2xl text-xs text-dark font-medium transition-all outline-none"
                    required
                  />
                </div>
              </div>

              {/* Conditional Registration Sections based on Role */}
              {!isLoginTab && (
                <div className="space-y-4 pt-2 border-t border-slate-100">
                  <div className="space-y-1">
                    <label className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500 block">Select Registration Role</label>
                    <select
                      value={selectedRole}
                      onChange={(e) => setSelectedRole(e.target.value)}
                      className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-primary focus:bg-white rounded-2xl text-xs text-dark font-semibold transition-all outline-none"
                    >
                      <option value="user">Patient / Client</option>
                      <option value="doctor">Home Visit Physician (Doctor)</option>
                      <option value="nurse">Elderly Companion Nurse (RN/LPN/CNA)</option>
                      <option value="blood_bank">Blood Repository Bank</option>
                    </select>
                  </div>

                  {/* 1. Doctor Sub-fields */}
                  {selectedRole === 'doctor' && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-3 p-3.5 bg-slate-50 rounded-2xl border border-slate-200"
                    >
                      <div className="space-y-1">
                        <label className="text-[9px] font-extrabold uppercase tracking-wider text-slate-500 block">Medical Specialty</label>
                        <select
                          value={doctorSpeciality}
                          onChange={(e) => setDoctorSpeciality(e.target.value)}
                          className="w-full px-3 py-2 bg-white border border-slate-200 focus:border-primary rounded-xl text-xs text-dark font-medium outline-none"
                        >
                          <option value="General Physician">General Physician / Medicine</option>
                          <option value="Pediatrician">Pediatrician / Child Care</option>
                          <option value="Geriatrician">Geriatrician / Elder Care</option>
                          <option value="Cardiologist">Cardiologist / Heart Care</option>
                          <option value="Neurologist">Neurologist / Cognitive</option>
                          <option value="Dermatologist">Dermatologist / Skin</option>
                        </select>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <label className="text-[9px] font-extrabold uppercase tracking-wider text-slate-500 block">Consultation Fee (₹)</label>
                          <input
                            type="number"
                            value={doctorCharges}
                            onChange={(e) => setDoctorCharges(e.target.value)}
                            placeholder="e.g. 1200"
                            className="w-full px-3 py-2 bg-white border border-slate-200 focus:border-primary rounded-xl text-xs text-dark font-medium outline-none"
                            required
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[9px] font-extrabold uppercase tracking-wider text-slate-500 block">Years Experience</label>
                          <input
                            type="number"
                            value={doctorExperience}
                            onChange={(e) => setDoctorExperience(e.target.value)}
                            placeholder="e.g. 10"
                            className="w-full px-3 py-2 bg-white border border-slate-200 focus:border-primary rounded-xl text-xs text-dark font-medium outline-none"
                            required
                          />
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* 2. Nurse Sub-fields */}
                  {selectedRole === 'nurse' && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-3 p-3.5 bg-slate-50 rounded-2xl border border-slate-200"
                    >
                      <div className="space-y-1">
                        <label className="text-[9px] font-extrabold uppercase tracking-wider text-slate-500 block">License Certification</label>
                        <select
                          value={nurseCert}
                          onChange={(e) => setNurseCert(e.target.value)}
                          className="w-full px-3 py-2 bg-white border border-slate-200 focus:border-primary rounded-xl text-xs text-dark font-medium outline-none"
                        >
                          <option value="Certified Nursing Assistant (CNA)">CNA (Nursing Assistant)</option>
                          <option value="Licensed Practical Nurse (LPN)">LPN (Practical Nurse)</option>
                          <option value="Registered Nurse (RN)">RN (Registered Nurse)</option>
                        </select>
                      </div>

                      <div className="space-y-1">
                        <label className="text-[9px] font-extrabold uppercase tracking-wider text-slate-500 block">Core Nursing Specialization</label>
                        <select
                          value={nurseSpeciality}
                          onChange={(e) => setNurseSpeciality(e.target.value)}
                          className="w-full px-3 py-2 bg-white border border-slate-200 focus:border-primary rounded-xl text-xs text-dark font-medium outline-none"
                        >
                          <option value="Elderly Care & Mobility">Elderly Care & Mobility Support</option>
                          <option value="Dementia & Medical Care">Dementia & Alzheimer's Care</option>
                          <option value="Post-Stroke Recovery">Post-Stroke Rehabilitation</option>
                          <option value="Post-Surgery Recovery">Post-Surgery Care</option>
                        </select>
                      </div>

                      <div className="space-y-1">
                        <label className="text-[9px] font-extrabold uppercase tracking-wider text-slate-500 block">Daily Wage Rate (₹ / day)</label>
                        <input
                          type="number"
                          value={nurseRate}
                          onChange={(e) => setNurseRate(e.target.value)}
                          placeholder="e.g. 1000"
                          className="w-full px-3 py-2 bg-white border border-slate-200 focus:border-primary rounded-xl text-xs text-dark font-medium outline-none"
                          required
                        />
                      </div>
                    </motion.div>
                  )}

                  {/* 3. Blood Bank Sub-fields */}
                  {selectedRole === 'blood_bank' && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-3 p-3.5 bg-slate-50 rounded-2xl border border-slate-200"
                    >
                      <div className="space-y-1">
                        <label className="text-[9px] font-extrabold uppercase tracking-wider text-slate-500 block">Center Address</label>
                        <input
                          type="text"
                          value={bankAddress}
                          onChange={(e) => setBankAddress(e.target.value)}
                          placeholder="e.g. St. Mark's Road, Ashok Nagar, Bengaluru"
                          className="w-full px-3 py-2 bg-white border border-slate-200 focus:border-primary rounded-xl text-xs text-dark font-medium outline-none"
                          required
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[9px] font-extrabold uppercase tracking-wider text-slate-500 block">Contact Hotline</label>
                        <input
                          type="text"
                          value={bankContact}
                          onChange={(e) => setBankContact(e.target.value)}
                          placeholder="e.g. +91 80 5550 0190"
                          className="w-full px-3 py-2 bg-white border border-slate-200 focus:border-primary rounded-xl text-xs text-dark font-medium outline-none"
                          required
                        />
                      </div>
                    </motion.div>
                  )}

                  {/* 4. Patient Sub-fields */}
                  {selectedRole === 'user' && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="grid grid-cols-2 gap-3 p-3.5 bg-slate-50 rounded-2xl border border-slate-200"
                    >
                      <div className="space-y-1">
                        <label className="text-[9px] font-extrabold uppercase tracking-wider text-slate-500 block">Patient Age</label>
                        <input
                          type="number"
                          value={patientAge}
                          onChange={(e) => setPatientAge(e.target.value)}
                          placeholder="e.g. 68"
                          className="w-full px-3 py-2 bg-white border border-slate-200 focus:border-primary rounded-xl text-xs text-dark font-medium outline-none"
                          required
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[9px] font-extrabold uppercase tracking-wider text-slate-500 block">Blood Group</label>
                        <select
                          value={patientBloodGroup}
                          onChange={(e) => setPatientBloodGroup(e.target.value)}
                          className="w-full px-3 py-2 bg-white border border-slate-200 focus:border-primary rounded-xl text-xs text-dark font-medium outline-none"
                        >
                          <option value="A+">A+</option>
                          <option value="A-">A-</option>
                          <option value="B+">B+</option>
                          <option value="B-">B-</option>
                          <option value="AB+">AB+</option>
                          <option value="AB-">AB-</option>
                          <option value="O+">O+</option>
                          <option value="O-">O-</option>
                        </select>
                      </div>
                    </motion.div>
                  )}
                </div>
              )}

              {isLoginTab && (
                <div className="flex justify-end">
                  <button type="button" className="text-[10px] font-bold text-primary hover:underline">Forgot password?</button>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-primary hover:bg-primary-hover text-white font-extrabold text-xs py-4 rounded-2xl shadow-lg transition-all hover:scale-[1.01] flex items-center justify-center gap-2 group disabled:opacity-75 disabled:scale-100 cursor-pointer"
              >
                <span>{loading ? 'Verifying Account...' : isLoginTab ? 'Sign In to Portal' : 'Register Now'}</span>
                {!loading && <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />}
              </button>
            </form>
          </div>

          {/* ===================== QUICK DEMO LOGIN PANEL ===================== */}
          <div className="pt-4 border-t border-slate-100">
            <p className="text-[10px] uppercase font-extrabold text-slate-400 tracking-widest text-center mb-4">
              Quick Demo Login Shortcuts
            </p>

            <div className="grid grid-cols-2 gap-2">
              
              {/* Patient */}
              <button
                onClick={() => handleQuickLogin('user', 501)}
                className="bg-slate-50 hover:bg-blue-50 border border-slate-200 hover:border-blue-200 p-2.5 rounded-2xl text-left transition-all group flex items-center gap-2.5"
              >
                <div className="p-1.5 rounded-lg bg-blue-100 text-primary group-hover:scale-105 transition-transform shrink-0">
                  <User className="h-3.5 w-3.5" />
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] font-extrabold text-dark truncate">Donald Carter</p>
                  <p className="text-[8px] text-slate-400 font-bold">User (Patient)</p>
                </div>
              </button>

              {/* Doctor */}
              <button
                onClick={() => handleQuickLogin('doctor', 1)}
                className="bg-slate-50 hover:bg-emerald-50 border border-slate-200 hover:border-emerald-200 p-2.5 rounded-2xl text-left transition-all group flex items-center gap-2.5"
              >
                <div className="p-1.5 rounded-lg bg-emerald-100 text-emerald-600 group-hover:scale-105 transition-transform shrink-0">
                  <HeartPulse className="h-3.5 w-3.5" />
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] font-extrabold text-dark truncate">Dr. Sarah Jenkins</p>
                  <p className="text-[8px] text-slate-400 font-bold">Home Physician</p>
                </div>
              </button>

              {/* Nurse */}
              <button
                onClick={() => handleQuickLogin('nurse', 2)}
                className="bg-slate-50 hover:bg-purple-50 border border-slate-200 hover:border-purple-200 p-2.5 rounded-2xl text-left transition-all group flex items-center gap-2.5"
              >
                <div className="p-1.5 rounded-lg bg-purple-100 text-purple-600 group-hover:scale-105 transition-transform shrink-0">
                  <Users className="h-3.5 w-3.5" />
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] font-extrabold text-dark truncate">Anita Desai</p>
                  <p className="text-[8px] text-slate-400 font-bold">Nurse Specialist</p>
                </div>
              </button>

              {/* Blood Bank */}
              <button
                onClick={() => handleQuickLogin('blood_bank', 1)}
                className="bg-slate-50 hover:bg-rose-50 border border-slate-200 hover:border-rose-200 p-2.5 rounded-2xl text-left transition-all group flex items-center gap-2.5"
              >
                <div className="p-1.5 rounded-lg bg-rose-100 text-rose-600 group-hover:scale-105 transition-transform shrink-0">
                  <Droplets className="h-3.5 w-3.5" />
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] font-extrabold text-dark truncate">Bengaluru Central</p>
                  <p className="text-[8px] text-slate-400 font-bold">Blood Repository</p>
                </div>
              </button>
            </div>

            {/* Admin Quick Login */}
            <button
              onClick={() => handleQuickLogin('admin')}
              className="w-full mt-2 bg-slate-900 hover:bg-slate-800 text-slate-100 p-2.5 rounded-2xl text-center transition-all font-bold text-[10px] flex items-center justify-center gap-2"
            >
              <ShieldAlert className="h-3.5 w-3.5 text-red-500" />
              <span>Access System Administrative Operations (Admin)</span>
            </button>
          </div>

        </div>
      </div>

    </div>
  );
}
