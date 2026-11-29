import React, { useState } from 'react';
import { X, Play, MapPin, Eye, CheckCircle2 } from 'lucide-react';
import { FirebaseService } from '../services/firebaseService';

interface CampusTourModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenApply: () => void;
}

export const CampusTourModal: React.FC<CampusTourModalProps> = ({
  isOpen,
  onClose,
  onOpenApply,
}) => {
  const [selectedSpot, setSelectedSpot] = useState(0);
  const siteImages = FirebaseService.getSiteImages();

  if (!isOpen) return null;

  const tourSpots = [
    {
      title: 'High-Fidelity Clinical Simulation Suite',
      description:
        'State-of-the-art emergency bay featuring computerized adult, maternal, and pediatric wireless simulation manikins with programmable arterial pulses and real-time hemodynamic monitors.',
      image: siteImages.tourStop1 || 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=1000',
      specs: ['6 Emergency Sim Bays', 'Debriefing Video Sync', 'Full Anesthesia Workstation'],
    },
    {
      title: 'Nursing Skills & Anatomy Practicum Lab',
      description:
        'Foundational clinical care station equipped with hospital ward beds, anatomical models, intravenous therapy arms, and sterile catheterization simulators.',
      image: siteImages.tourStop2 || 'https://images.unsplash.com/photo-1581056771107-24ca5f033842?auto=format&fit=crop&q=80&w=1000',
      specs: ['32 Hospital Hospital Beds', '24/7 Supervised Access', 'Full Aseptic Station'],
    },
    {
      title: 'Main Academic Quadrangle & Campus Hall',
      description:
        'Our peaceful academic grounds designed to promote focused learning, peer collaboration, and student wellness amidst landscaped courtyards.',
      image: siteImages.tourStop3 || 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&q=80&w=1000',
      specs: ['Wi-Fi Campus Quad', 'Student Wellness Pavilion', 'Auditorium Complex'],
    },
    {
      title: 'Digital Health Sciences Library & Research Hub',
      description:
        'Comprehensive clinical database access including PubMed, CINAHL, UpToDate, and private quiet study pods for NCLEX revision.',
      image: siteImages.tourStop4 || 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=1000',
      specs: ['Over 12,000 Nursing Texts', 'High-Speed Terminals', '24/7 Digital Portal'],
    },
  ];

  const current = tourSpots[selectedSpot];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 animate-in fade-in">
      <div className="bg-white w-full max-w-4xl rounded-2xl shadow-2xl border border-[#E5EAF0] overflow-hidden flex flex-col">
        {/* Top Header */}
        <div className="bg-[#0A2540] text-white p-5 px-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#00A8B5] animate-pulse" />
            <h3 className="font-bold text-base sm:text-lg">Fortune Campus Virtual Exploration</h3>
          </div>
          <button
            onClick={onClose}
            aria-label="Close tour modal"
            className="text-slate-300 hover:text-white p-1.5 rounded-lg bg-white/10 hover:bg-white/20"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Spot Viewer */}
        <div className="relative aspect-16/9 bg-black">
          <img
            src={current.image}
            alt={current.title}
            className="w-full h-full object-cover opacity-95 transition-all duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          
          <div className="absolute bottom-6 left-6 right-6 text-white space-y-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#00A8B5] bg-black/50 px-2.5 py-1 rounded backdrop-blur-xs">
              Facility Tour Spotlight
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold">{current.title}</h2>
            <p className="text-xs sm:text-sm text-slate-200 max-w-2xl leading-relaxed">
              {current.description}
            </p>

            <div className="flex flex-wrap gap-2 pt-2">
              {current.specs.map((spec, idx) => (
                <span
                  key={idx}
                  className="text-xs bg-white/20 backdrop-blur-md px-2.5 py-1 rounded-md text-white border border-white/20 flex items-center gap-1"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#00A8B5]" />
                  <span>{spec}</span>
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Spot Selectors */}
        <div className="p-4 sm:p-6 bg-slate-50 border-t border-[#E5EAF0] grid grid-cols-2 sm:grid-cols-4 gap-3">
          {tourSpots.map((spot, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedSpot(idx)}
              className={`p-2.5 rounded-xl text-left border transition-all cursor-pointer ${
                selectedSpot === idx
                  ? 'bg-white border-[#00A8B5] shadow-xs ring-2 ring-[#00A8B5]/20'
                  : 'bg-white border-slate-200 hover:bg-slate-100'
              }`}
            >
              <div className="text-[10px] font-bold text-slate-400">0{idx + 1}</div>
              <div className="text-xs font-bold text-[#0A2540] truncate mt-0.5">{spot.title}</div>
            </button>
          ))}
        </div>

        {/* Footer */}
        <div className="p-4 px-6 bg-white border-t border-[#E5EAF0] flex flex-wrap items-center justify-between gap-4">
          <div className="text-xs text-[#667085]">
            Want an in-person physical campus walkthrough? Visits available Monday–Friday.
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="text-xs font-semibold px-4 py-2 rounded-lg border border-slate-200 hover:bg-slate-50"
            >
              Exit Tour
            </button>
            <button
              onClick={() => {
                onClose();
                onOpenApply();
              }}
              className="bg-[#00A8B5] hover:bg-[#00929e] text-white text-xs font-semibold px-5 py-2 rounded-lg shadow-sm"
            >
              Apply to Fortune
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
