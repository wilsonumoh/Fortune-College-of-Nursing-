import React, { useEffect, useState } from 'react';
import {
  ShieldCheck,
  HeartPulse,
  Target,
  CheckCircle2,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import { InstitutionSettings, SiteCardImages } from '../../types';
import { FirebaseService } from '../../services/firebaseService';
import { useSiteCards, findSiteCard, getSectionSiteCards } from '../../lib/useSiteCards';

interface AboutPageProps {
  settings: InstitutionSettings;
  onOpenApply: () => void;
  onNavigatePage: (page: string) => void;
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

export const AboutPage: React.FC<AboutPageProps> = ({
  settings: _settings,
  onOpenApply,
  onNavigatePage,
}) => {
  const [siteImages, setSiteImages] = useState<SiteCardImages>(() => FirebaseService.getSiteImages());
  const cards = useSiteCards('about');

  useEffect(() => {
    setSiteImages(FirebaseService.getSiteImages());
    return FirebaseService.onChange(() => {
      setSiteImages(FirebaseService.getSiteImages());
    });
  }, []);

  const heroCard = findSiteCard(cards, 'about-hero', {
    page: 'about',
    section: 'page-hero',
    badge: 'About Our Institution',
    title: 'Shaping the Future of Compassionate, Evidence-Based Healthcare',
    content:
      'Founded on principles of clinical excellence, ethical integrity, and technological innovation, Fortune College of Nursing has prepared over 3,400 practicing nurses serving across premier hospitals worldwide.',
  });

  const pillarCards = getSectionSiteCards(cards, 'mission-pillars');

  const provostCard = findSiteCard(cards, 'about-provost-message', {
    page: 'about',
    section: 'provost-message',
    badge: 'Welcome Message',
    title: '"Nursing is Not Just a Profession — It is a Sacred Clinical Commitment"',
    subtitle: 'Prof. Arthur Vance, Ph.D., RN | Provost & CEO, Fortune College',
    content:
      'At Fortune College of Nursing, our philosophy is anchored in one truth: the hospital bed is where theory meets human dignity. Every lecture, every anatomy dissection, and every simulation session is engineered to build nurses who can respond with absolute confidence and heartfelt empathy in moments of acute medical crisis.\n\nOur graduates are celebrated across intensive care units, emergency departments, surgical theatres, and community health centers worldwide because they train with high-fidelity technologies and complete over 1,400 hours of direct supervised hospital rotations.\n\nI invite you to explore our campus, tour our state-of-the-art simulation hospital, and take the first step toward a distinguished nursing calling.',
  });

  const [provostName, provostRole] = (
    provostCard.subtitle || 'Prof. Arthur Vance, Ph.D., RN | Provost & CEO, Fortune College'
  )
    .split('|')
    .map((s) => s.trim());
  const provostParagraphs = provostCard.content
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);

  const leadershipHeader = findSiteCard(cards, 'about-leadership-header', {
    page: 'about',
    section: 'section-header',
    badge: 'Academic Governance',
    title: 'Collegiate Leadership & Deans',
    content:
      'Distinguished clinical scholars and nurse leaders steering our academic mission and accreditation standards.',
  });

  const leaderFallbacks = [
    siteImages.aboutProvostPhoto || 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=600&q=80',
    siteImages.aboutDeanPhoto || 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80',
    siteImages.aboutAffiliationsDirectorPhoto || 'https://images.unsplash.com/photo-1594824813576-96bca5e3cfa0?auto=format&fit=crop&w=600&q=80',
    siteImages.aboutResearchDirectorPhoto || 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80',
  ];

  const leadership = getSectionSiteCards(cards, 'leadership').map((card, i) => ({
    id: card.id,
    name: card.title,
    role: card.badge || 'Academic Leader',
    credentials: card.subtitle || '',
    bio: card.content,
    image: resolveCardImage(card.linkUrl, siteImages, leaderFallbacks[i % leaderFallbacks.length]),
  }));

  const timelineHeader = findSiteCard(cards, 'about-timeline-header', {
    page: 'about',
    section: 'section-header',
    badge: 'Our Heritage',
    title: 'A Quarter Century of Clinical Distinction',
    content:
      'Key milestones marking our journey from foundation to national leadership in healthcare education.',
  });

  const milestones = getSectionSiteCards(cards, 'milestones').map((card) => ({
    id: card.id,
    year: card.badge || 'Milestone',
    title: card.title,
    desc: card.content,
  }));

  const pillarIcons = [Target, HeartPulse, ShieldCheck];

  return (
    <div className="min-h-screen bg-[#F5F8FA]">
      {/* Hero Banner */}
      <section className="bg-[#0A2540] text-white py-16 sm:py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#00A8B5_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#00A8B5]/20 text-[#00A8B5] border border-[#00A8B5]/30 mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              {heroCard.badge || 'About Our Institution'}
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
              {heroCard.title}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
              {heroCard.content}
            </p>
          </div>
        </div>
      </section>

      {/* Mission, Vision & Core Values */}
      <section className="py-16 bg-white border-b border-[#E5EAF0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pillarCards.map((pillar, idx) => {
              const IconComp = pillarIcons[idx % pillarIcons.length];
              const isDarkIcon = idx % 3 === 1;
              return (
                <div key={pillar.id} className="p-6 sm:p-8 rounded-2xl bg-[#F5F8FA] border border-[#E5EAF0] relative min-w-0">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 ${
                      isDarkIcon
                        ? 'bg-[#0A2540]/10 text-[#0A2540]'
                        : 'bg-[#00A8B5]/10 text-[#00A8B5]'
                    }`}
                  >
                    <IconComp className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-[#0A2540] mb-3">{pillar.title}</h3>
                  {pillar.bullets && pillar.bullets.length > 0 ? (
                    <ul className="text-sm text-[#667085] space-y-2">
                      {pillar.bullets.map((bullet, bIdx) => (
                        <li key={bIdx} className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#00A8B5] shrink-0" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-sm text-[#667085] leading-relaxed">{pillar.content}</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Institutional Provost Address */}
      <section className="py-16 sm:py-20 bg-[#F5F8FA] border-b border-[#E5EAF0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl border border-[#E5EAF0] p-5 sm:p-8 lg:p-12 shadow-xs grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
            <div className="lg:col-span-4">
              <div className="relative rounded-2xl overflow-hidden shadow-md aspect-4/5">
                <img
                  src={
                    resolveCardImage(
                      provostCard.linkUrl,
                      siteImages,
                      siteImages.aboutProvostMessageImage ||
                        siteImages.aboutProvostPhoto ||
                        'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=700&q=80'
                    )
                  }
                  alt={provostName || 'College Provost'}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A2540]/80 via-transparent to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <div className="font-bold text-base">{provostName || 'Prof. Arthur Vance, Ph.D., RN'}</div>
                  <div className="text-xs text-teal-200">{provostRole || 'Provost & CEO, Fortune College'}</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-4">
              <span className="text-xs font-bold text-[#00A8B5] uppercase tracking-wider">
                {provostCard.badge || 'Welcome Message'}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A2540]">
                {provostCard.title}
              </h2>
              <div className="text-sm sm:text-base text-[#667085] space-y-4 leading-relaxed">
                {provostParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
              <div className="pt-4 flex flex-wrap gap-4">
                <button
                  onClick={onOpenApply}
                  className="bg-[#00A8B5] hover:bg-[#00929e] text-white px-6 py-2.5 rounded-lg text-sm font-bold transition-all shadow-sm flex items-center gap-2 cursor-pointer"
                >
                  <span>Apply for 2026 Admissions</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => onNavigatePage('clinical-training')}
                  className="bg-slate-100 hover:bg-slate-200 text-[#0A2540] px-5 py-2.5 rounded-lg text-sm font-bold transition-all border border-[#E5EAF0] cursor-pointer"
                >
                  Explore Clinical Training
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* College Leadership Team */}
      <section className="py-16 sm:py-20 bg-white border-b border-[#E5EAF0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold text-[#00A8B5] uppercase tracking-wider">
              {leadershipHeader.badge || 'Academic Governance'}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A2540] mt-1">
              {leadershipHeader.title}
            </h2>
            <p className="text-sm text-[#667085] mt-2">{leadershipHeader.content}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {leadership.map((leader) => (
              <div
                key={leader.id}
                className="bg-[#F5F8FA] rounded-2xl border border-[#E5EAF0] overflow-hidden hover:shadow-lg transition-all duration-300 group hover:border-[#00A8B5]/50 flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-4/3 w-full overflow-hidden bg-slate-200 relative">
                    <img
                      src={leader.image}
                      alt={leader.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="text-base font-bold text-[#0A2540] group-hover:text-[#00A8B5] transition-colors">
                      {leader.name}
                    </h3>
                    <div className="text-xs font-semibold text-[#00A8B5] mt-0.5">{leader.role}</div>
                    {leader.credentials && (
                      <div className="text-[11px] text-slate-500 font-mono mt-1">{leader.credentials}</div>
                    )}
                    <p className="text-xs text-[#667085] mt-3 leading-relaxed">{leader.bio}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Institutional Timeline */}
      <section className="py-16 sm:py-20 bg-[#F5F8FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold text-[#00A8B5] uppercase tracking-wider">
              {timelineHeader.badge || 'Our Heritage'}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A2540] mt-1">
              {timelineHeader.title}
            </h2>
            <p className="text-sm text-[#667085] mt-2">{timelineHeader.content}</p>
          </div>

          <div className="max-w-3xl mx-auto space-y-6">
            {milestones.map((m) => (
              <div
                key={m.id}
                className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-4 p-5 rounded-2xl bg-white border border-[#E5EAF0] shadow-2xs hover:border-[#00A8B5]/40 transition-colors"
              >
                <div className="w-16 h-10 sm:h-12 rounded-xl bg-[#0A2540] text-teal-300 font-mono font-bold text-sm sm:text-base flex items-center justify-center shrink-0">
                  {m.year}
                </div>
                <div className="min-w-0 flex-1">
                  <h4 className="text-base font-bold text-[#0A2540]">{m.title}</h4>
                  <p className="text-xs sm:text-sm text-[#667085] mt-1 leading-relaxed">{m.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
