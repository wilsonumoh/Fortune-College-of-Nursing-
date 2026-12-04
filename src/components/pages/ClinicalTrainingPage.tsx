import React, { useEffect, useState } from 'react';
import {
  Stethoscope,
  Building2,
  Users,
  Cpu,
  Sparkles,
} from 'lucide-react';
import { SiteCardImages } from '../../types';
import { FirebaseService } from '../../services/firebaseService';
import { useSiteCards, findSiteCard, getSectionSiteCards } from '../../lib/useSiteCards';

interface ClinicalTrainingPageProps {
  onOpenApply: () => void;
  onOpenInstructorPortal: () => void;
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

export const ClinicalTrainingPage: React.FC<ClinicalTrainingPageProps> = ({
  onOpenApply,
  onOpenInstructorPortal,
}) => {
  const [siteImages, setSiteImages] = useState<SiteCardImages>(() => FirebaseService.getSiteImages());
  const cards = useSiteCards('clinical-training');

  useEffect(() => {
    setSiteImages(FirebaseService.getSiteImages());
    return FirebaseService.onChange(() => {
      setSiteImages(FirebaseService.getSiteImages());
    });
  }, []);

  const heroCard = findSiteCard(cards, 'clinical-hero', {
    page: 'clinical-training',
    section: 'page-hero',
    badge: 'Clinical Education & Practice',
    title: 'Where Rigorous Science Meets Hands-On Healing',
    content:
      'Every student nurse completes over 1,400 hours of direct hospital rotations and immersive simulation training under the mentorship of licensed clinical preceptors.',
  });

  const statCards = getSectionSiteCards(cards, 'clinical-stats');
  const statIcons = [Stethoscope, Cpu, Building2, Users];

  const labsHeader = findSiteCard(cards, 'clinical-labs-header', {
    page: 'clinical-training',
    section: 'section-header',
    badge: 'Simulation Hospital',
    title: 'State-of-the-Art Clinical Skills Suites',
    content:
      'Practice high-stakes interventions safely in an environment identical to modern hospital intensive care and surgical units.',
  });

  const labFallbacks = [
    siteImages.clinicalIcuLab || 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=700&q=80',
    siteImages.clinicalObstetricsLab || 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=700&q=80',
    siteImages.clinicalTraumaLab || 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=700&q=80',
    siteImages.clinicalFoundationalLab || 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=700&q=80',
  ];

  const simulationLabs = getSectionSiteCards(cards, 'simulation-labs').map((card, i) => ({
    id: card.id,
    title: card.title,
    desc: card.content,
    specs: card.subtitle || '',
    image: resolveCardImage(card.linkUrl, siteImages, labFallbacks[i % labFallbacks.length]),
  }));

  const hospitalsHeader = findSiteCard(cards, 'clinical-hospitals-header', {
    page: 'clinical-training',
    section: 'section-header',
    badge: 'Hospital Placements',
    title: 'Regional Teaching Hospital Network',
    content:
      'Fortune College has formal clinical training affiliations with premier tertiary and regional healthcare systems.',
  });

  const hospitalPartners = getSectionSiteCards(cards, 'hospital-partners').map((card) => ({
    id: card.id,
    name: card.title,
    type: card.subtitle || 'Clinical Partner',
    beds: card.badge || 'Clinical Site',
    rotations: card.content,
  }));

  const ctaCard = findSiteCard(cards, 'clinical-preceptor-cta', {
    page: 'clinical-training',
    section: 'cta-banner',
    title: 'Are you a Clinical Supervisor or Preceptor?',
    content: 'Access the Clinical Instructor Portal to review student logbooks & sign off OSCEs.',
  });

  return (
    <div className="min-h-screen bg-[#F5F8FA] pb-20">
      {/* Header */}
      <section className="bg-[#0A2540] text-white py-16 sm:py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#00A8B5]/20 text-[#00A8B5] border border-[#00A8B5]/30 mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              {heroCard.badge || 'Clinical Education & Practice'}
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

      {/* Clinical Model Overview Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {statCards.map((stat, idx) => {
            const IconComp = statIcons[idx % statIcons.length];
            return (
              <div key={stat.id} className="bg-white p-6 rounded-2xl border border-[#E5EAF0] shadow-sm">
                <div className="w-10 h-10 rounded-xl bg-teal-50 text-[#00A8B5] flex items-center justify-center mb-3">
                  <IconComp className="w-5 h-5" />
                </div>
                <div className="text-2xl font-extrabold text-[#0A2540]">{stat.badge || '—'}</div>
                <div className="text-xs font-bold text-slate-700 mt-0.5">{stat.title}</div>
                <p className="text-[11px] text-slate-500 mt-1">{stat.content}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Simulation Suites Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold text-[#00A8B5] uppercase tracking-wider">
            {labsHeader.badge || 'Simulation Hospital'}
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A2540] mt-1">
            {labsHeader.title}
          </h2>
          <p className="text-sm text-[#667085] mt-2">{labsHeader.content}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {simulationLabs.map((lab) => (
            <div
              key={lab.id}
              className="bg-white rounded-2xl border border-[#E5EAF0] overflow-hidden hover:shadow-lg transition-all group flex flex-col justify-between"
            >
              <div>
                <div className="aspect-16/9 w-full overflow-hidden bg-slate-100">
                  <img
                    src={lab.image}
                    alt={lab.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-[#0A2540] group-hover:text-[#00A8B5] transition-colors">
                    {lab.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#667085] mt-2 leading-relaxed">
                    {lab.desc}
                  </p>
                  {lab.specs && (
                    <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] text-teal-800 font-semibold bg-teal-50/60 p-2.5 rounded-lg">
                      Equipment: {lab.specs}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Hospital Rotation Network */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="bg-white rounded-2xl border border-[#E5EAF0] p-5 sm:p-8 lg:p-12 shadow-xs">
          <div className="max-w-3xl mb-8">
            <span className="text-xs font-bold text-[#00A8B5] uppercase tracking-wider">
              {hospitalsHeader.badge || 'Hospital Placements'}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A2540] mt-1">
              {hospitalsHeader.title}
            </h2>
            <p className="text-sm text-[#667085] mt-2">{hospitalsHeader.content}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {hospitalPartners.map((hospital) => (
              <div
                key={hospital.id}
                className="p-5 rounded-xl bg-[#F5F8FA] border border-[#E5EAF0] hover:border-[#00A8B5]/40 transition-colors"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="font-bold text-sm text-[#0A2540]">{hospital.name}</h4>
                  <span className="text-[10px] font-mono text-slate-500 bg-white px-2 py-0.5 rounded border border-slate-200 shrink-0">
                    {hospital.beds}
                  </span>
                </div>
                <div className="text-xs text-[#00A8B5] font-medium mt-1">{hospital.type}</div>
                <div className="mt-3 text-[11px] text-slate-600">
                  <span className="font-semibold text-slate-700">Rotations: </span>
                  {hospital.rotations}
                </div>
              </div>
            ))}
          </div>

          {/* Action Bar */}
          <div className="mt-10 pt-6 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="font-bold text-sm text-[#0A2540]">{ctaCard.title}</div>
              <div className="text-xs text-slate-500">{ctaCard.content}</div>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={onOpenInstructorPortal}
                className="bg-[#0A2540] hover:bg-[#00A8B5] text-white px-5 py-2.5 rounded-xl text-xs font-bold transition-all shadow-xs cursor-pointer"
              >
                Open Clinical Instructor Portal
              </button>
              <button
                onClick={onOpenApply}
                className="bg-[#00A8B5] hover:bg-[#00929e] text-white px-5 py-2.5 rounded-xl text-xs font-bold transition-all shadow-xs cursor-pointer"
              >
                Apply for Clinical Degree
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
