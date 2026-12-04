import React, { useState } from 'react';
import { X, Play, MapPin, Eye, CheckCircle2 } from 'lucide-react';
import { FirebaseService } from '../services/firebaseService';
import { useSiteCards, getSectionSiteCards } from '../lib/useSiteCards';
import { SiteCardImages } from '../types';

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
  const tourCards = useSiteCards('tour');
  const tourSpotCards = getSectionSiteCards(tourCards, 'tour-spots');

  if (!isOpen) return null;

  const fallbackImgs = [
    siteImages.tourStop1 || 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=1000',
    siteImages.tourStop2 || 'https://images.unsplash.com/photo-1581056771107-24ca5f033842?auto=format&fit=crop&q=80&w=1000',
    siteImages.tourStop3 || 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&q=80&w=1000',
    siteImages.tourStop4 || 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=1000',
  ];

  const tourSpots = tourSpotCards.map((card, idx) => {
    const keyOrUrl = card.linkUrl || '';
    const resolvedImg =
      keyOrUrl in siteImages
        ? siteImages[keyOrUrl as keyof SiteCardImages] || fallbackImgs[idx % fallbackImgs.length]
        : keyOrUrl.startsWith('http') || keyOrUrl.startsWith('data:')
        ? keyOrUrl
        : fallbackImgs[idx % fallbackImgs.length];
    return {
      id: card.id,
      badge: card.badge || 'Facility Tour Spotlight',
      title: card.title,
      description: card.content,
      image: resolvedImg,
      specs: card.bullets || [],
    };
  });

  const safeIndex = selectedSpot < tourSpots.length ? selectedSpot : 0;
  const current = tourSpots[safeIndex] || tourSpots[0];
  if (!current) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-in fade-in">
      <div className="bg-white w-full max-w-4xl rounded-2xl shadow-2xl border border-[#E5EAF0] overflow-hidden flex flex-col max-h-[92vh] overflow-y-auto my-auto">
        {/* Top Header */}
        <div className="bg-[#0A2540] text-white p-4 sm:p-5 sm:px-6 flex items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-2.5 h-2.5 rounded-full bg-[#00A8B5] animate-pulse shrink-0" />
            <h3 className="font-bold text-sm sm:text-lg truncate">Fortune Campus Virtual Exploration</h3>
          </div>
          <button
            onClick={onClose}
            aria-label="Close tour modal"
            className="text-slate-300 hover:text-white p-1.5 rounded-lg bg-white/10 hover:bg-white/20 shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Spot Viewer */}
        <div className="relative aspect-16/9 bg-black shrink-0">
          <img
            src={current.image}
            alt={current.title}
            className="w-full h-full object-cover opacity-95 transition-all duration-700"
          />
          <div className="hidden sm:block absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          
          <div className="hidden sm:block absolute bottom-6 left-6 right-6 text-white space-y-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#00A8B5] bg-black/50 px-2.5 py-1 rounded backdrop-blur-xs">
              {current.badge}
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

        {/* Mobile Caption Block (prevents clipping inside 16:9 image on narrow screens) */}
        <div className="sm:hidden bg-[#0A2540] text-white p-4 space-y-2">
          <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-[#00A8B5] bg-white/10 px-2 py-0.5 rounded">
            {current.badge}
          </span>
          <h2 className="text-base font-extrabold leading-snug">{current.title}</h2>
          <p className="text-xs text-slate-200 leading-relaxed">{current.description}</p>
          <div className="flex flex-wrap gap-1.5 pt-1">
            {current.specs.map((spec, idx) => (
              <span
                key={idx}
                className="text-[11px] bg-white/15 px-2 py-0.5 rounded-md text-white border border-white/15 flex items-center gap-1"
              >
                <CheckCircle2 className="w-3 h-3 text-[#00A8B5] shrink-0" />
                <span>{spec}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Spot Selectors */}
        <div className="p-4 sm:p-6 bg-slate-50 border-t border-[#E5EAF0] grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
          {tourSpots.map((spot, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedSpot(idx)}
              className={`p-2.5 rounded-xl text-left border transition-all cursor-pointer min-w-0 ${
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
        <div className="p-4 sm:px-6 bg-white border-t border-[#E5EAF0] flex flex-wrap items-center justify-between gap-3 sm:gap-4">
          <div className="text-xs text-[#667085]">
            Want an in-person physical campus walkthrough? Visits available Monday–Friday.
          </div>
          <div className="flex flex-wrap items-center gap-2 sm:gap-3 ml-auto">
            <button
              onClick={onClose}
              className="text-xs font-semibold px-4 py-2 rounded-lg border border-slate-200 hover:bg-slate-50 cursor-pointer"
            >
              Exit Tour
            </button>
            <button
              onClick={() => {
                onClose();
                onOpenApply();
              }}
              className="bg-[#00A8B5] hover:bg-[#00929e] text-white text-xs font-semibold px-5 py-2 rounded-lg shadow-sm cursor-pointer"
            >
              Apply to Fortune
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
