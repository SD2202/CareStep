import React, { useContext, useState } from 'react';
import { AppContext } from '../../context/AppContext';
import { MapPin, Phone, Navigation, Clock, Droplets } from 'lucide-react';
import MapContainer from '../Common/MapContainer';

const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

const bloodGroupColors = {
  'A+': 'bg-rose-500', 'A-': 'bg-rose-400', 'B+': 'bg-orange-500', 'B-': 'bg-orange-400',
  'AB+': 'bg-purple-500', 'AB-': 'bg-purple-400', 'O+': 'bg-primary', 'O-': 'bg-secondary'
};

export default function BloodBankFinder() {
  const { bloodBanks, userCoords, calculateDistance } = useContext(AppContext);
  const [selectedGroup, setSelectedGroup] = useState('All');
  const [selectedBank, setSelectedBank] = useState(null);

  const banksWithDistance = bloodBanks
    .map(bb => ({
      ...bb,
      distance: calculateDistance(userCoords.lat, userCoords.lng, bb.lat, bb.lng)
    }))
    .filter(bb => {
      if (selectedGroup === 'All') return true;
      return (bb.stock[selectedGroup] || 0) > 0;
    })
    .sort((a, b) => a.distance - b.distance);

  const mapMarkers = banksWithDistance.map(bb => ({
    name: bb.name,
    lat: bb.lat,
    lng: bb.lng,
    type: 'bloodbank',
    distance: bb.distance
  }));

  return (
    <div className="space-y-5">

      {/* Blood Group Filter */}
      <div>
        <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">Filter by Required Blood Group</p>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedGroup('All')}
            className={`px-3 py-1.5 text-[11px] font-bold rounded-xl border transition-all ${
              selectedGroup === 'All'
                ? 'bg-dark text-white border-dark'
                : 'bg-white text-dark-muted border-slate-200 hover:border-slate-300'
            }`}
          >
            All Banks
          </button>
          {BLOOD_GROUPS.map(grp => (
            <button
              key={grp}
              onClick={() => setSelectedGroup(grp)}
              className={`px-3 py-1.5 text-[11px] font-bold rounded-xl border transition-all ${
                selectedGroup === grp
                  ? 'bg-red-500 text-white border-red-500'
                  : 'bg-white text-slate-600 border-slate-200 hover:border-red-200 hover:bg-red-50'
              }`}
            >
              {grp}
            </button>
          ))}
        </div>
      </div>

      {/* Radar Map */}
      <MapContainer center={userCoords} markers={mapMarkers} />

      {/* Blood Banks List */}
      <div className="space-y-4">
        {banksWithDistance.length === 0 ? (
          <div className="text-center py-12 text-dark-muted">
            <Droplets className="h-12 w-12 mx-auto mb-3 text-slate-200" />
            <p className="font-semibold text-sm">No blood banks found</p>
            <p className="text-xs mt-1">with {selectedGroup} stock in your vicinity.</p>
          </div>
        ) : (
          banksWithDistance.map(bank => (
            <div
              key={bank.id}
              onClick={() => setSelectedBank(selectedBank?.id === bank.id ? null : bank)}
              className={`bg-white border rounded-2xl p-5 shadow-premium cursor-pointer transition-all hover:shadow-premium-hover hover:-translate-y-0.5 ${
                selectedBank?.id === bank.id ? 'border-primary/30 ring-1 ring-primary/20' : 'border-slate-100'
              }`}
            >
              {/* Bank Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex gap-3 items-start">
                  <div className={`p-2.5 rounded-xl ${bank.isOpen ? 'bg-emerald-50' : 'bg-slate-50'}`}>
                    <Droplets className={`h-5 w-5 ${bank.isOpen ? 'text-red-500' : 'text-slate-300'}`} />
                  </div>
                  <div>
                    <h4 className="font-bold text-dark text-sm">{bank.name}</h4>
                    <div className="flex items-center gap-1.5 mt-1">
                      <MapPin className="h-3 w-3 text-slate-400" />
                      <p className="text-[11px] text-dark-muted truncate max-w-[220px]">{bank.address}</p>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1 shrink-0">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                    bank.isOpen
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      : 'bg-red-50 text-red-600 border-red-200'
                  }`}>
                    {bank.isOpen ? '● Open' : '● Closed'}
                  </span>
                  <span className="text-[11px] text-primary font-bold">{bank.distance} km away</span>
                </div>
              </div>

              {/* Blood Group Inventory Grid */}
              <div className="grid grid-cols-4 gap-1.5 mb-4">
                {BLOOD_GROUPS.map(grp => {
                  const stock = bank.stock[grp] || 0;
                  const isLow = stock < 2;
                  const isOut = stock === 0;
                  return (
                    <div key={grp} className={`p-2 rounded-xl border text-center ${
                      isOut ? 'bg-slate-50 border-slate-100 opacity-50' :
                      isLow ? 'bg-red-50 border-red-100' :
                      'bg-accent-soft/30 border-accent-light'
                    }`}>
                      <span className={`text-[10px] font-extrabold block ${
                        isOut ? 'text-slate-300' : isLow ? 'text-red-600' : 'text-primary'
                      }`}>{grp}</span>
                      <span className={`text-[9px] block mt-0.5 ${
                        isOut ? 'text-slate-300' : isLow ? 'text-red-500' : 'text-slate-500'
                      }`}>
                        {isOut ? 'Out' : `${stock}L`}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2">
                <a
                  href={`tel:${bank.contact}`}
                  onClick={e => e.stopPropagation()}
                  className="flex-1 flex items-center justify-center gap-1.5 border border-slate-200 text-dark-muted hover:border-primary hover:text-primary text-[11px] font-semibold py-2 rounded-xl transition-all"
                >
                  <Phone className="h-3.5 w-3.5" />
                  Call Blood Bank
                </a>
                <button
                  onClick={e => { e.stopPropagation(); }}
                  className="flex items-center justify-center gap-1.5 bg-primary text-white text-[11px] font-semibold py-2 px-4 rounded-xl hover:bg-primary-hover transition-all"
                >
                  <Navigation className="h-3.5 w-3.5" />
                  Directions
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
