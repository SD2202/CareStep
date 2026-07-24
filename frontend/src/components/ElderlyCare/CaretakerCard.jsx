import React from 'react';
import { Star, CheckCircle2, ShieldCheck, Languages, ShieldAlert } from 'lucide-react';

export default function CaretakerCard({ caretaker, onHire, distance }) {
  return (
    <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-premium hover:shadow-premium-hover hover:border-primary/20 transition-all duration-300 transform hover:-translate-y-1 flex flex-col justify-between h-full group">
      
      <div>
        {/* Profile Info */}
        <div className="flex gap-4">
          <div className="relative">
            <img 
              src={caretaker.photo} 
              alt={caretaker.name} 
              className="w-16 h-16 rounded-2xl object-cover border border-slate-100 shadow-sm"
            />
            {caretaker.isAvailable ? (
              <span className="absolute -bottom-1 -right-1 bg-emerald-500 text-white p-0.5 rounded-full border border-white text-[9px] font-bold px-1.5" title="Available for hire">
                Live
              </span>
            ) : (
              <span className="absolute -bottom-1 -right-1 bg-slate-400 text-white p-0.5 rounded-full border border-white text-[9px] font-bold px-1.5">
                Hired
              </span>
            )}
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <h3 className="font-sans font-bold text-dark text-base leading-snug group-hover:text-primary transition-colors">
                {caretaker.name}
              </h3>
              {caretaker.isApproved && (
                <div className="flex items-center gap-0.5 text-primary text-[10px] font-bold bg-accent-soft px-1.5 py-0.5 rounded">
                  <ShieldCheck className="h-3 w-3 shrink-0" />
                  <span>Vetted</span>
                </div>
              )}
            </div>
            <p className="text-[11px] font-semibold text-slate-500 mt-0.5">
              {caretaker.specialization}
            </p>
            {distance !== undefined && (
              <p className="text-[10px] text-dark-muted font-medium mt-1">
                📍 {distance} km away
              </p>
            )}
          </div>
        </div>

        {/* Credentials & Star Rating */}
        <div className="flex items-center justify-between border-y border-slate-50 my-4 py-2.5">
          <div>
            <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">Experience</span>
            <span className="text-xs font-bold text-dark">{caretaker.experience_years || caretaker.experience} Years</span>
          </div>
          <div className="text-right">
            <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">Rating</span>
            <div className="flex items-center gap-1 text-xs font-bold text-dark">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400 shrink-0" />
              <span>{caretaker.rating.toFixed(1)} <span className="font-normal text-slate-400">({caretaker.reviewsCount})</span></span>
            </div>
          </div>
        </div>

        {/* Skill Tags */}
        <div className="mb-4">
          <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider mb-1.5">Specialized Care Skills</span>
          <div className="flex flex-wrap gap-1">
            {caretaker.skills.map((skill, idx) => (
              <span key={idx} className="bg-slate-50 text-slate-600 text-[10px] font-medium px-2 py-0.5 rounded-lg border border-slate-100">
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Certifications & Languages */}
        <div className="space-y-1.5 text-[11px] text-dark-muted">
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="h-3.5 w-3.5 text-primary shrink-0" />
            <span className="truncate">Cert: {caretaker.certifications[0]}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Languages className="h-3.5 w-3.5 text-primary shrink-0" />
            <span>Languages: {caretaker.languages.join(", ")}</span>
          </div>
        </div>
      </div>

      {/* Pricing packages & HIRE CTA */}
      <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
        <div>
          <span className="text-[10px] text-slate-400 block font-semibold">Pricing Rates</span>
          <span className="text-sm font-extrabold text-dark">
            ₹{caretaker.pricing.daily}<span className="text-[10px] font-normal text-slate-400">/day</span>
          </span>
          <span className="text-[9px] text-slate-400 block">
            or ₹{caretaker.pricing.weekly}/wk
          </span>
        </div>
        <button
          onClick={() => caretaker.isAvailable && onHire(caretaker)}
          disabled={!caretaker.isAvailable}
          className={`font-semibold text-xs px-4.5 py-2.5 rounded-xl shadow-sm transition-all flex items-center gap-1 ${
            caretaker.isAvailable
              ? 'bg-primary hover:bg-primary-hover text-white hover:scale-[1.02] active:scale-95'
              : 'bg-slate-100 text-slate-400 cursor-not-allowed'
          }`}
        >
          {caretaker.isAvailable ? 'Hire Caretaker' : 'Hired Out'}
        </button>
      </div>

    </div>
  );
}
