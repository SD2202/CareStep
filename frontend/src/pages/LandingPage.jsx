import React, { useContext, useEffect, useState, useRef } from 'react';
import { AppContext } from '../context/AppContext';
import { HeartPulse, Home, Users, Droplets, Star, ArrowRight, ShieldCheck, Award, Clock, MapPin, Sparkles, Activity } from 'lucide-react';
import { motion, useInView } from 'framer-motion';

// Animated Counter component
function Counter({ target, suffix = '', duration = 2000 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target, duration]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
};

const stagger = {
  visible: { transition: { staggerChildren: 0.12 } }
};

export default function LandingPage() {
  const { setCurrentPage, setServicesActiveTab, doctors, bloodRequests } = useContext(AppContext);

  const services = [
    {
      icon: Home,
      title: "Home Visit Doctors",
      description: "Board-certified physicians dispatched to your location. Emergency or scheduled consultations, 7 days a week.",
      badge: "500+ Doctors",
      color: "from-blue-500 to-primary",
      bg: "bg-accent-soft",
      tab: "doctors"
    },
    {
      icon: Users,
      title: "Elderly Caretakers",
      description: "Background-verified, certified caregivers specializing in dementia, post-stroke, and mobility support.",
      badge: "200+ Caretakers",
      color: "from-violet-500 to-purple-600",
      bg: "bg-purple-50",
      tab: "caretakers"
    },
    {
      icon: Droplets,
      title: "Emergency Blood Bank",
      description: "Real-time blood inventory, urgent donor matching, and home blood collection scheduling.",
      badge: "24/7 Support",
      color: "from-red-500 to-rose-600",
      bg: "bg-red-50",
      tab: "blood-bank"
    }
  ];

  const testimonials = [
    {
      name: "Margaret Williams",
      role: "Daughter of elderly patient",
      avatar: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&q=80&w=80",
      quote: "CareStep matched us with an incredible caregiver for my mother. The wellness dashboard gives me peace of mind every single day.",
      rating: 5
    },
    {
      name: "David O'Brien",
      role: "Post-surgery patient",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=80",
      quote: "Having a specialist doctor visit my home after surgery was a game-changer. Zero hassle, professional service.",
      rating: 5
    },
    {
      name: "Priya Sharma",
      role: "Blood Donor",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?auto=format&fit=crop&q=80&w=80",
      quote: "Donating blood from home was so convenient. The eligibility checker made everything clear. Will donate again!",
      rating: 5
    }
  ];

  const stats = [
    { value: 12400, suffix: '+', label: "Patients Served", icon: HeartPulse },
    { value: 500, suffix: '+', label: "Verified Doctors", icon: Award },
    { value: 98, suffix: '%', label: "Patient Trust Score", icon: ShieldCheck },
    { value: 24, suffix: '/7', label: "Emergency Support", icon: Clock }
  ];

  return (
    <div className="overflow-x-hidden">

      {/* ===== HERO SECTION ===== */}
      <section className="relative min-h-[90vh] bg-white flex items-center overflow-hidden">
        {/* Background gradient blobs */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-accent-soft rounded-full blur-3xl opacity-60" />
          <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] bg-accent-light rounded-full blur-3xl opacity-40" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

            {/* Left: CTA Content */}
            <motion.div
              variants={stagger}
              initial="hidden"
              animate="visible"
              className="space-y-6"
            >
              <motion.div variants={fadeUp}>
                <span className="inline-flex items-center gap-2 bg-accent-soft text-primary text-xs font-bold px-3 py-1.5 rounded-full border border-accent-light">
                  <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
                  Premium Home Healthcare — Trusted by 12,000+ families
                </span>
              </motion.div>

              <motion.h1 variants={fadeUp} className="font-sans font-extrabold text-5xl lg:text-6xl text-dark leading-tight tracking-tight">
                Healthcare{' '}
                <span className="text-primary relative inline-block">
                  Delivered
                  <span className="absolute -bottom-1 left-0 w-full h-1 bg-gradient-to-r from-primary to-accent rounded-full" />
                </span>{' '}
                To Your Door
              </motion.h1>

              <motion.p variants={fadeUp} className="text-dark-muted text-lg leading-relaxed max-w-xl">
                Book expert home-visit doctors, hire certified elderly caregivers, and get emergency blood support — all through one seamless, trustworthy platform.
              </motion.p>

              <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  onClick={() => { setCurrentPage('services'); setServicesActiveTab('doctors'); }}
                  className="flex items-center justify-center gap-2 bg-primary hover:bg-primary-hover text-white font-bold text-sm px-7 py-4 rounded-2xl shadow-lg transition-all hover:scale-[1.03] active:scale-95"
                >
                  <HeartPulse className="h-4 w-4" />
                  Book a Home Doctor
                </button>
                <button
                  onClick={() => { setCurrentPage('services'); setServicesActiveTab('blood-bank'); }}
                  className="flex items-center justify-center gap-2 bg-white border-2 border-slate-200 hover:border-primary/40 text-dark font-bold text-sm px-7 py-4 rounded-2xl shadow-sm transition-all hover:shadow-premium"
                >
                  <Droplets className="h-4 w-4 text-red-500" />
                  Emergency Blood Support
                </button>
              </motion.div>

              {/* Social proof mini badges */}
              <motion.div variants={fadeUp} className="flex items-center gap-4 pt-2">
                <div className="flex -space-x-2">
                  {['SJ', 'RS', 'PN', 'AP'].map((initials, i) => (
                    <div key={i} className="w-9 h-9 rounded-full border-2 border-white bg-accent-soft text-primary flex items-center justify-center font-extrabold text-xs shadow-sm font-sans select-none">
                      {initials}
                    </div>
                  ))}
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    {[1,2,3,4,5].map(i => <Star key={i} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />)}
                  </div>
                  <p className="text-xs text-dark-muted mt-0.5">
                    <strong className="text-dark">4.9/5</strong> from over 3,200 verified reviews
                  </p>
                </div>
              </motion.div>
            </motion.div>

            {/* Right: Floating Medical Cards */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative hidden lg:flex items-center justify-center h-[520px]"
            >
              {/* Abstract Medical Diagnostic Panel */}
              <div className="relative z-10">
                <div className="w-72 h-96 rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-slate-950 p-6 flex flex-col justify-between text-white font-mono">
                  {/* Top header */}
                  <div className="flex items-center justify-between border-b border-white/10 pb-3">
                    <span className="text-[10px] text-primary font-bold uppercase tracking-wider">Operational Monitor</span>
                    <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse" />
                  </div>
                  
                  {/* ECG grid/simulation */}
                  <div className="relative flex-1 my-4 flex items-center justify-center border border-white/5 bg-slate-900/50 rounded-xl overflow-hidden">
                    <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:14px_14px]" />
                    <svg className="w-full h-24 stroke-primary" viewBox="0 0 100 40" fill="none">
                      <path d="M0,20 L30,20 L33,18 L36,22 L39,20 L45,20 L48,5 L52,38 L55,20 L60,20 L62,17 L64,23 L66,20 L100,20" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="animate-pulse" />
                    </svg>
                    <div className="absolute bottom-2 right-3 text-[9px] text-slate-500">ECG: 72 BPM</div>
                  </div>
                  
                  {/* Vitals metrics */}
                  <div className="grid grid-cols-2 gap-2 text-left">
                    <div className="bg-white/5 p-2.5 rounded-xl border border-white/5">
                      <span className="text-[8px] text-slate-500 block uppercase">SpO2 (Pulse)</span>
                      <span className="text-sm font-extrabold text-emerald-400">98%</span>
                    </div>
                    <div className="bg-white/5 p-2.5 rounded-xl border border-white/5">
                      <span className="text-[8px] text-slate-500 block uppercase">SYS / DIA</span>
                      <span className="text-sm font-extrabold text-blue-400">120/80</span>
                    </div>
                  </div>

                  {/* Overlay badge */}
                  <div className="bg-white/95 backdrop-blur-md rounded-2xl p-3 flex items-center gap-2 shadow-lg border border-white text-dark font-sans mt-4">
                    <div className="w-8 h-8 bg-emerald-100 rounded-xl flex items-center justify-center">
                      <Activity className="h-4 w-4 text-emerald-600" />
                    </div>
                    <div className="min-w-0 flex-1 text-left">
                      <p className="text-[10px] text-slate-500 font-medium">Live Consultation</p>
                      <p className="text-xs font-bold text-dark truncate">Dr. Sarah Jenkins · En Route</p>
                    </div>
                    <div className="ml-auto w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                  </div>
                </div>
              </div>

              {/* Floating stat card: Rating */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
                className="absolute top-8 -left-10 glass-panel rounded-2xl p-3.5 shadow-premium w-40"
              >
                <div className="flex items-center gap-2 mb-1.5">
                  <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                  <span className="font-extrabold text-sm text-dark">4.9 / 5.0</span>
                </div>
                <p className="text-[10px] text-dark-muted">Average Doctor Rating across 3,200+ reviews</p>
              </motion.div>

              {/* Floating stat card: Caretakers */}
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 3.5, ease: 'easeInOut', delay: 0.5 }}
                className="absolute bottom-16 -right-8 glass-panel rounded-2xl p-3.5 shadow-premium w-44"
              >
                <div className="flex items-center gap-2 mb-1.5">
                  <div className="w-5 h-5 bg-purple-100 rounded-lg flex items-center justify-center">
                    <Users className="h-3 w-3 text-purple-600" />
                  </div>
                  <span className="font-extrabold text-sm text-dark">200+</span>
                </div>
                <p className="text-[10px] text-dark-muted">Verified Caregivers now available near you</p>
              </motion.div>

              {/* Floating SOS indicator */}
              <motion.div
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
                className="absolute top-24 -right-6 bg-red-500 text-white rounded-2xl p-3 shadow-lg w-36"
              >
                <div className="flex items-center gap-2 mb-1">
                  <MapPin className="h-3.5 w-3.5" />
                  <span className="text-[10px] font-bold uppercase tracking-wider">SOS Active</span>
                </div>
                <p className="text-[11px] font-semibold">Ambulance ETA: 6 mins</p>
              </motion.div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ===== STATS SECTION ===== */}
      <section className="bg-primary py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="text-center"
              >
                <stat.icon className="h-7 w-7 text-white/60 mx-auto mb-2" />
                <p className="text-4xl font-extrabold text-white font-sans">
                  <Counter target={stat.value} suffix={stat.suffix} />
                </p>
                <p className="text-sm text-white/70 font-medium mt-1">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== SERVICES SECTION ===== */}
      <section className="py-20 bg-light-gray">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true }}
            variants={stagger}
            className="text-center mb-12"
          >
            <motion.span variants={fadeUp} className="inline-block text-[11px] font-bold text-primary bg-accent-soft px-3 py-1 rounded-full uppercase tracking-widest mb-3">
              Our Core Services
            </motion.span>
            <motion.h2 variants={fadeUp} className="font-sans font-extrabold text-4xl text-dark">
              Everything You Need,<br />Delivered to Your Home
            </motion.h2>
            <motion.p variants={fadeUp} className="text-dark-muted mt-4 text-base max-w-xl mx-auto">
              CareStep unifies three critical healthcare verticals into one intuitive, location-aware platform.
            </motion.p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {services.map((svc, idx) => (
              <motion.div
                key={idx}
                variants={fadeUp}
                whileHover={{ y: -8, scale: 1.01 }}
                className="bg-white border border-slate-100 rounded-3xl p-7 shadow-premium cursor-pointer group transition-all"
                onClick={() => { setCurrentPage('services'); setServicesActiveTab(svc.tab); }}
              >
                <div className={`inline-flex p-3.5 rounded-2xl ${svc.bg} mb-5 group-hover:scale-110 transition-transform`}>
                  <svc.icon className="h-7 w-7 text-dark" />
                </div>
                <div className="inline-block text-[10px] font-bold text-primary bg-accent-soft px-2.5 py-0.5 rounded-full mb-3">
                  {svc.badge}
                </div>
                <h3 className="font-sans font-bold text-xl text-dark mb-2 group-hover:text-primary transition-colors">
                  {svc.title}
                </h3>
                <p className="text-sm text-dark-muted leading-relaxed mb-5">{svc.description}</p>
                <div className="flex items-center gap-1.5 text-primary text-xs font-bold group-hover:gap-3 transition-all">
                  <span>Explore Service</span>
                  <ArrowRight className="h-4 w-4" />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ===== TRUST SECTION ===== */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial="hidden" whileInView="visible" viewport={{ once: true }}
              variants={stagger}
              className="space-y-5"
            >
              <motion.span variants={fadeUp} className="inline-block text-[11px] font-bold text-primary bg-accent-soft px-3 py-1 rounded-full uppercase tracking-widest">
                Why CareStep?
              </motion.span>
              <motion.h2 variants={fadeUp} className="font-sans font-extrabold text-4xl text-dark leading-tight">
                Built for Trust,<br />Designed for Care
              </motion.h2>
              <motion.p variants={fadeUp} className="text-dark-muted leading-relaxed">
                Our platform ensures every doctor, caretaker, and emergency service is verified, monitored, and accountable — so you and your family can feel completely safe.
              </motion.p>
              {[
                { icon: ShieldCheck, title: "100% Verified Professionals", desc: "Criminal record checks, license validation, and biometric screening for all providers." },
                { icon: MapPin, title: "PostGIS Location Precision", desc: "Real-time GPS proximity matching ensures the nearest qualified professional is dispatched." },
                { icon: Sparkles, title: "AI-Assisted Smart Matching", desc: "Intelligent specialization and availability algorithms ensure best-fit provider selection." }
              ].map((item, idx) => (
                <motion.div key={idx} variants={fadeUp} className="flex items-start gap-4">
                  <div className="bg-accent-soft p-2.5 rounded-xl text-primary shrink-0">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-dark text-sm">{item.title}</h4>
                    <p className="text-xs text-dark-muted mt-0.5 leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="rounded-3xl overflow-hidden shadow-2xl bg-slate-900 p-8 h-[420px] flex flex-col justify-between text-white border border-slate-800"
            >
              <div className="text-left">
                <span className="text-[10px] bg-primary/20 text-primary border border-primary/30 px-3 py-1 rounded-full uppercase font-bold tracking-wider">
                  PostGIS Proximity Engine
                </span>
                <h3 className="font-sans font-extrabold text-2xl mt-4">Real-Time Routing & Dispatch Verification</h3>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed max-w-sm">
                  Platform automatically calculates the shortest routing matrices to dispatch medical units from the nearest base coordinate location.
                </p>
              </div>

              {/* Simulated map/grid */}
              <div className="relative flex-1 my-6 bg-slate-950/60 rounded-2xl border border-white/5 overflow-hidden flex items-center justify-center">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:20px_20px]" />
                {/* Radial circles representing proximity */}
                <div className="absolute w-44 h-44 rounded-full border border-primary/20 animate-ping" style={{ animationDuration: '6s' }} />
                <div className="absolute w-28 h-28 rounded-full border border-primary/35 animate-ping" style={{ animationDuration: '4s' }} />
                {/* Center marker */}
                <div className="w-3.5 h-3.5 bg-primary rounded-full relative flex items-center justify-center">
                  <div className="absolute w-7 h-7 bg-primary/30 rounded-full animate-pulse" />
                </div>
                {/* Dispatched node markers */}
                <div className="absolute top-10 left-12 flex flex-col items-center">
                  <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full" />
                  <span className="text-[8px] font-mono text-slate-400 mt-1">Node #01</span>
                </div>
                <div className="absolute bottom-12 right-16 flex flex-col items-center">
                  <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full" />
                  <span className="text-[8px] font-mono text-slate-400 mt-1">Node #02</span>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-white/10 pt-4 text-xs font-mono text-slate-400">
                <span>Active Nodes: 142</span>
                <span>API Latency: 12ms</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className="py-20 bg-accent-soft/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true }}
            variants={stagger}
            className="text-center mb-12"
          >
            <motion.span variants={fadeUp} className="inline-block text-[11px] font-bold text-primary bg-white px-3 py-1 rounded-full uppercase tracking-widest mb-3 shadow-sm">
              Patient Stories
            </motion.span>
            <motion.h2 variants={fadeUp} className="font-sans font-extrabold text-4xl text-dark">
              Real Families. Real Impact.
            </motion.h2>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {testimonials.map((t, idx) => (
              <motion.div
                key={idx}
                variants={fadeUp}
                className="bg-white rounded-3xl p-6 shadow-premium border border-slate-100 hover:shadow-premium-hover hover:-translate-y-1 transition-all"
              >
                <div className="flex gap-0.5 mb-4">
                  {[1,2,3,4,5].slice(0, t.rating).map(i => (
                    <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-sm text-dark-muted leading-relaxed italic mb-5">"{t.quote}"</p>
                <div className="flex items-center gap-3">
                  <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full object-cover border-2 border-slate-100" />
                  <div>
                    <p className="font-bold text-dark text-sm">{t.name}</p>
                    <p className="text-[11px] text-dark-muted">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ===== EMERGENCY CTA ===== */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-red-600 to-rose-500 rounded-3xl p-10 text-white text-center shadow-2xl relative overflow-hidden"
          >
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/3 translate-x-1/3" />
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/3 -translate-x-1/3" />
            </div>
            <div className="relative z-10">
              <span className="inline-block text-[11px] font-bold bg-white/20 px-3 py-1 rounded-full uppercase tracking-widest mb-4">
                24/7 Emergency Services
              </span>
              <h2 className="font-sans font-extrabold text-4xl mb-3">Facing a Medical Emergency?</h2>
              <p className="text-red-100 text-base max-w-xl mx-auto mb-8">
                Don't wait. Our Emergency SOS system dispatches an ambulance, home doctor, or blood support to your precise GPS coordinates in minutes.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <button
                  onClick={() => { setCurrentPage('services'); setServicesActiveTab('blood-bank'); }}
                  className="flex items-center justify-center gap-2 bg-white text-red-600 font-bold text-sm px-8 py-4 rounded-2xl shadow-lg hover:shadow-xl transition-all hover:scale-[1.02]"
                >
                  <Droplets className="h-5 w-5" />
                  Urgent Blood Request
                </button>
                <button
                  onClick={() => { setCurrentPage('services'); setServicesActiveTab('doctors'); }}
                  className="flex items-center justify-center gap-2 bg-white/15 border-2 border-white/30 text-white font-bold text-sm px-8 py-4 rounded-2xl hover:bg-white/25 transition-all"
                >
                  <HeartPulse className="h-5 w-5" />
                  Emergency Doctor Visit
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  );
}
