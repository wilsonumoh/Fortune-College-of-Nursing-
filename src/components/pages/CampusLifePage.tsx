import React, { useEffect, useState } from 'react';
import {
  HeartHandshake,
  HeartPulse,
  Activity,
  Coffee,
  ShieldCheck,
  Users,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import { SiteCardImages } from '../../types';
import { FirebaseService } from '../../services/firebaseService';
import { useSiteCards, findSiteCard, getSectionSiteCards } from '../../lib/useSiteCards';

interface CampusLifePageProps {
  onOpenPortal: (portalType: string) => void;
}

function resolveCardImage(
  linkUrl: string | undefined,
  siteImages: SiteCardImages,
  fallback: string
): string {
  if (!linkUrl) return fallback;
  if (linkUrl in siteImages) {
    return siteImages[linkUrl as keyof SiteCardImages] || fallback;
  }
  if (linkUrl.startsWith('http') || linkUrl.startsWith('data:')) {
    return linkUrl;
  }
  return fallback;
}

export const CampusLifePage: React.FC<CampusLifePageProps> = ({ onOpenPortal }) => {
  const [siteImages, setSiteImages] = useState<SiteCardImages>(() => FirebaseService.getSiteImages());
  const cards = useSiteCards('campus-life');

  useEffect(() => {
    setSiteImages(FirebaseService.getSiteImages());
    return FirebaseService.onChange(() => {
      setSiteImages(FirebaseService.getSiteImages());
    });
  }, []);

  const heroCard = findSiteCard(cards, 'campus-hero', {
    page: 'campus-life',
    section: 'page-hero',
    badge: 'Student Life & Residence',
    title: 'A Supportive, Thriving Campus Community',
    content:
      'Experience comfortable on-campus residences, health services, sports, student leadership, and a close-knit cohort of future nursing colleagues.',
  });

  const hallsHeader = findSiteCard(cards, 'campus-halls-header', {
    page: 'campus-life',
    section: 'section-header',
    badge: 'Accommodation',
    title: 'On-Campus Student Halls of Residence',
    subtitle: 'Hostel allocations are managed transparently through the Student Affairs Division.',
    content:
      'Safe, serene, and fully-equipped residential housing within walking distance of lecture theatres and simulation suites.',
  });

  const hallFallbacks = [
    siteImages.campusLifeNightingale || 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=700&q=80',
    siteImages.campusLifeMarySeacole || 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=700&q=80',
    siteImages.campusLifeClaraBarton || 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=700&q=80',
  ];

  const halls = getSectionSiteCards(cards, 'residential-halls').map((card, i) => ({
    id: card.id,
    name: card.title,
    type: card.subtitle || 'Residential Hall',
    capacity: card.badge || '120+ Students',
    features: card.content,
    image: resolveCardImage(card.linkUrl, siteImages, hallFallbacks[i % hallFallbacks.length]),
  }));

  const amenitiesHeader = findSiteCard(cards, 'campus-amenities-header', {
    page: 'campus-life',
    section: 'section-header',
    badge: 'Holistic Well-being',
    title: 'Student Services & Campus Facilities',
    content:
      'Every resource you need to maintain balance, health, and academic excellence during nursing school.',
  });

  const amenityIcons = [HeartPulse, Users, Coffee, Activity, HeartHandshake, ShieldCheck];
  const amenities = getSectionSiteCards(cards, 'campus-amenities').map((card, idx) => {
    const IconComp = amenityIcons[idx % amenityIcons.length];
    return {
      id: card.id,
      title: card.title,
      desc: card.content,
      icon: <IconComp className="w-5 h-5 text-[#00A8B5]" />,
    };
  });

  return (
    <div className="min-h-screen bg-[#F5F8FA] pb-20">
      {/* Header */}
      <section className="bg-[#0A2540] text-white py-16 sm:py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#00A8B5]/20 text-[#00A8B5] border border-[#00A8B5]/30 mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              {heroCard.badge || 'Student Life & Residence'}
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
              {heroCard.title}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
              {heroCard.content}
            </p>
          </div>
        </div>
      </section>

      {/* Residential Living Halls */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
        <div className="bg-white rounded-2xl p-5 sm:p-8 lg:p-10 border border-[#E5EAF0] shadow-md">
          <div className="max-w-2xl mb-8">
            <span className="text-xs font-bold text-[#00A8B5] uppercase tracking-wider">
              {hallsHeader.badge || 'Accommodation'}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A2540] mt-1">
              {hallsHeader.title}
            </h2>
            <p className="text-xs sm:text-sm text-[#667085] mt-1">{hallsHeader.content}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {halls.map((hall) => (
              <div
                key={hall.id}
                className="bg-[#F5F8FA] rounded-2xl border border-[#E5EAF0] overflow-hidden flex flex-col justify-between hover:border-[#00A8B5]/50 transition-all"
              >
                <div>
                  <div className="aspect-16/10 w-full overflow-hidden bg-slate-200">
                    <img src={hall.image} alt={hall.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-5">
                    <span className="text-[11px] font-semibold text-[#00A8B5] uppercase">{hall.type}</span>
                    <h3 className="text-base font-bold text-[#0A2540] mt-1">{hall.name}</h3>
                    <p className="text-xs text-[#667085] mt-2 leading-relaxed">{hall.features}</p>
                  </div>
                </div>
                <div className="p-5 pt-0">
                  <div className="pt-3 border-t border-slate-200 text-[11px] font-mono text-slate-500 flex flex-wrap justify-between gap-1">
                    <span>Capacity:</span>
                    <span className="font-bold text-[#0A2540]">{hall.capacity}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
            <span className="text-xs text-slate-600">
              {hallsHeader.subtitle || 'Hostel allocations are managed transparently through the Student Affairs Division.'}
            </span>
            <button
              onClick={() => onOpenPortal('student_affairs')}
              className="bg-[#0A2540] hover:bg-[#00A8B5] text-white px-5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer"
            >
              <span>Open Student Affairs Portal</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* Campus Amenities Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold text-[#00A8B5] uppercase tracking-wider">
            {amenitiesHeader.badge || 'Holistic Well-being'}
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A2540] mt-1">
            {amenitiesHeader.title}
          </h2>
          <p className="text-sm text-[#667085] mt-2">{amenitiesHeader.content}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {amenities.map((item) => (
            <div
              key={item.id}
              className="bg-white p-6 rounded-2xl border border-[#E5EAF0] shadow-xs hover:border-[#00A8B5]/40 transition-colors"
            >
              <div className="w-10 h-10 rounded-xl bg-teal-50 flex items-center justify-center mb-4">
                {item.icon}
              </div>
              <h3 className="text-base font-bold text-[#0A2540]">{item.title}</h3>
              <p className="text-xs sm:text-sm text-[#667085] mt-2 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
