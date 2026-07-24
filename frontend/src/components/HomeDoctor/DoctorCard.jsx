import React from 'react';
import { Star, ShieldAlert, BadgeCheck, Languages, Calendar } from 'lucide-react';

export default function DoctorCard({ doctor, onBook, distance }) {
  return (
    <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-premium hover:shadow-premium-hover hover:border-primary/20 transition-all duration-300 transform hover:-translate-y-1 flex flex-col justify-between h-full group">
      
      <div>
        {/* Profile Image & Spec */}
        <div className="flex gap-4">
          <div className="relative">
            {doctor.photo ? (
              <img 
                src={doctor.photo} 
                alt={doctor.name} 
                className="w-16 h-16 rounded-2xl object-cover border border-slate-100 shadow-sm"
              />
            ) : (
              <div className="w-16 h-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center border border-slate-100 shadow-sm font-sans font-extrabold text-lg select-none">
                {doctor.name.replace('Dr. ', '').split(' ').map(n => n[0]).join('')}
              </div>
            )}
            {doctor.isApproved && (
              <span className="absolute -bottom-1 -right-1 bg-primary text-white p-0.5 rounded-full border border-white" title="Verified Medical Board Practitioner">
                <BadgeCheck className="h-3.5 w-3.5" />
              </span>
            )}
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h3 className="font-sans font-bold text-dark text-base leading-snug group-hover:text-primary transition-colors">
                {doctor.name}
              </h3>
            </div>
            <p className="text-xs font-semibold text-primary/95 bg-accent-soft px-2.5 py-0.5 rounded-full inline-block mt-1">
              {doctor.specialization}
            </p>
            {distance !== undefined && (
              <p className="text-[10px] text-dark-muted font-medium mt-1">
                📍 {distance} km away (Nearby Visit)
              </p>
            )}
          </div>
        </div>

        {/* Experience & Star Rating */}
        <div className="flex items-center justify-between border-y border-slate-50 my-4 py-2.5">
          <div className="text-left">
            <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">Experience</span>
            <span className="text-xs font-bold text-dark">{doctor.experience} Years</span>
          </div>
          <div className="text-right">
            <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">Rating</span>
            <div className="flex items-center gap-1 text-xs font-bold text-dark">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400 shrink-0" />
              <span>{doctor.rating.toFixed(1)} <span className="font-normal text-slate-400">({doctor.reviewsCount})</span></span>
            </div>
          </div>
        </div>

        {/* Details List */}
        <div className="space-y-2 text-xs text-dark-muted">
          <div className="flex items-center gap-2">
            <Languages className="h-3.5 w-3.5 text-primary shrink-0" />
            <span>Languages: {doctor.languages.join(", ")}</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="h-3.5 w-3.5 text-primary shrink-0" />
            <span className="truncate" title={doctor.availability}>{doctor.availability}</span>
          </div>
        </div>
      </div>

      {/* Pricing & Booking CTA */}
      <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
        <div>
          <span className="text-[10px] text-slate-400 block font-semibold">Consultation Fee</span>
          <span className="text-lg font-extrabold text-dark">₹{doctor.charges} <span className="text-[10px] font-normal text-slate-400">/visit</span></span>
        </div>
        <button
          onClick={() => onBook(doctor)}
          className="bg-primary hover:bg-primary-hover text-white font-semibold text-xs px-4 py-2.5 rounded-xl shadow-sm transition-all hover:scale-[1.02] active:scale-95 flex items-center gap-1"
        >
          Book Appointment
        </button>
      </div>

    </div>
  );
}
