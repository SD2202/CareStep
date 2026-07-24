import React from 'react';
import { HeartPulse, PhoneCall, ShieldCheck, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-dark text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="bg-primary/20 p-2 rounded-xl text-primary">
                <HeartPulse className="h-5 w-5" />
              </div>
              <span className="font-sans font-bold text-lg text-white">
                Care<span className="text-primary">Step</span>
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              CareStep delivers premium clinical home doctor consultations, specialized elder caregivers, and dynamic home blood donations backed by real-time safety tracking.
            </p>
            <div className="flex gap-2">
              <span className="text-[10px] bg-slate-800 text-slate-400 px-2.5 py-1 rounded-md border border-slate-700 uppercase font-semibold">HIPAA Compliant</span>
              <span className="text-[10px] bg-slate-800 text-slate-400 px-2.5 py-1 rounded-md border border-slate-700 uppercase font-semibold">PostGIS Guided</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4">Our Services</h3>
            <ul className="space-y-2 text-xs">
              <li><a href="#doctors" className="hover:text-primary transition-colors">Home Visit Doctors</a></li>
              <li><a href="#caretakers" className="hover:text-primary transition-colors">Elderly Caretakers</a></li>
              <li><a href="#blood-bank" className="hover:text-primary transition-colors">Blood Banks & Donation</a></li>
              <li><a href="#ambulance" className="hover:text-primary transition-colors">Emergency Ambulances</a></li>
            </ul>
          </div>

          {/* Hotline / Quick Actions */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4">Emergency Hotlines</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-2 bg-red-950/40 border border-red-900/50 p-2.5 rounded-xl text-red-400">
                <PhoneCall className="h-4 w-4 shrink-0" />
                <div>
                  <p className="text-[10px] uppercase font-bold tracking-wider">Ambulance SOS</p>
                  <p className="text-sm font-bold text-white leading-none mt-0.5">108 / 112 (Emergency Response)</p>
                </div>
              </div>
              <div className="flex items-center gap-2 bg-blue-950/40 border border-blue-900/50 p-2.5 rounded-xl text-primary">
                <PhoneCall className="h-4 w-4 shrink-0" />
                <div>
                  <p className="text-[10px] uppercase font-bold tracking-wider">Blood Support Helpline</p>
                  <p className="text-xs font-semibold text-white leading-none mt-0.5">1910 (National Blood Helpline)</p>
                </div>
              </div>
            </div>
          </div>

          {/* Trust Badges */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4">Trust & Verification</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-2.5">
                <div className="bg-slate-800 p-1.5 rounded-lg text-primary">
                  <ShieldCheck className="h-4 w-4" />
                </div>
                <div className="text-[11px] leading-tight">
                  <p className="font-semibold text-white">100% Background Screened</p>
                  <p className="text-slate-500">Caretakers are criminally vetted and credential certified.</p>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="bg-slate-800 p-1.5 rounded-lg text-primary">
                  <ShieldCheck className="h-4 w-4" />
                </div>
                <div className="text-[11px] leading-tight">
                  <p className="font-semibold text-white">Clinical Approval Board</p>
                  <p className="text-slate-500">All registered doctors go through credential validation.</p>
                </div>
              </div>
            </div>
          </div>

        </div>

        <div className="border-t border-slate-800 mt-12 pt-6 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} CareStep Healthcare SaaS. All rights reserved.</p>
          <div className="flex items-center gap-1.5">
            <span>Designed with</span>
            <Heart className="h-3.5 w-3.5 text-red-500 fill-red-500" />
            <span>for elite patient care.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
