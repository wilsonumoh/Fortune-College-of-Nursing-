import React from 'react';
import {
  Play,
  CheckCircle2,
  Award,
  GraduationCap,
  Users,
  ShieldCheck,
  Stethoscope,
  BookOpen,
  Compass,
} from 'lucide-react';
import { MetricStat } from '../types';
import { FirebaseService } from '../services/firebaseService';
import { useSiteCards, findSiteCard } from '../lib/useSiteCards';

interface WhyChooseFortuneProps {
  metrics: MetricStat[];
  onOpenCampusTour: () => void;
}

const DEFAULT_BENEFITS = [
  'Distinguished doctoral & master-prepared nursing faculty',
  'Certified clinical preceptors with active hospital bedside practice',
  'High-fidelity simulation suites with advanced telemetry manikins',
  '1-on-1 personalized academic advisory and mentorship',
  'Guaranteed hospital rotations across 18 regional medical centers',
  'Comprehensive digital clinical logbook and learning portal',
  '24/7 dedicated nursing skills lab open-access practice',
  'Dedicated NCLEX & Council professional board examination coaching',
  '98% graduate employment within 6 months of licensing',
];

export const WhyChooseFortune: React.FC<WhyChooseFortuneProps> = ({
  metrics,
  onOpenCampusTour,
}) => {
  const siteImages = FirebaseService.getSiteImages();
  const homeCards = useSiteCards('home');
  const campusCard = findSiteCard(homeCards, 'home-why-campus-card', {
    page: 'home',
    section: 'why-choose',
    badge: 'Explore Our Campus',
    title: 'Main Collegiate Quadrangle, Simulation Wing & Medical Library',
    content: 'Explore our campus virtual tour featuring clinical simulation labs and medical library.',
  });
  const whyHeader = findSiteCard(homeCards, 'home-why-header', {
    page: 'home',
    section: 'why-choose',
    badge: 'Institutional Distinction',
    title: 'Why Choose Fortune College of Nursing?',
    content:
      'We cultivate compassionate, clinically acute healthcare leaders through proven pedagogical standards and direct clinical accountability.',
    bullets: DEFAULT_BENEFITS,
  });
  const benefits = whyHeader.bullets && whyHeader.bullets.length > 0 ? whyHeader.bullets : DEFAULT_BENEFITS;

  return (
    <section id="why-choose" className="py-16 sm:py-24 bg-[#F5F8FA] border-b border-[#E5EAF0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* COLUMN 1: LEFT - Campus Image with "Explore Our Campus" Circular Button (Cols 1-4) */}
          <div className="lg:col-span-4 flex flex-col">
            <div className="relative rounded-2xl overflow-hidden shadow-md border border-[#E5EAF0] flex-1 min-h-[280px] sm:min-h-[380px] bg-slate-900 group">
              <img
                src={siteImages.whyChooseImage || "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&q=80&w=900"}
                alt="Fortune College of Nursing Main Campus"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A2540]/80 via-transparent to-black/20" />
              
              {/* Center Floating Circular Action */}
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                <button
                  onClick={onOpenCampusTour}
                  className="w-18 h-18 rounded-full bg-[#00A8B5] hover:bg-[#00929e] active:scale-95 text-white flex items-center justify-center shadow-xl hover:shadow-2xl transition-all group-hover:scale-110 cursor-pointer border-4 border-white/30"
                  aria-label="Explore campus virtual tour"
                >
                  <Play className="w-7 h-7 fill-white ml-1" />
                </button>
                <div className="mt-4 bg-[#0A2540]/90 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/20 text-white font-semibold text-xs tracking-wide">
                  {campusCard.badge || 'Explore Our Campus'}
                </div>
              </div>

              {/* Bottom Caption */}
              <div className="absolute bottom-4 left-4 right-4 text-xs text-slate-200">
                {campusCard.title}
              </div>
            </div>
          </div>

          {/* COLUMN 2: CENTRE - Heading & Configurable Benefits (Cols 5-8) */}
          <div className="lg:col-span-4 flex flex-col justify-center space-y-5 bg-white p-6 sm:p-8 rounded-2xl border border-[#E5EAF0] shadow-xs">
            <div>
              <span className="text-xs font-bold text-[#00A8B5] uppercase tracking-wider">
                {whyHeader.badge || 'Institutional Distinction'}
              </span>
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-[#0A2540] tracking-tight mt-1 leading-snug">
                {whyHeader.title}
              </h2>
            </div>

            <p className="text-xs sm:text-sm text-[#667085] leading-relaxed">
              {whyHeader.content}
            </p>

            <ul className="space-y-2.5 pt-1">
              {benefits.map((benefit, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs text-[#172B4D]">
                  <CheckCircle2 className="w-4 h-4 text-[#00A8B5] shrink-0 mt-0.5" />
                  <span className="leading-snug">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 3: RIGHT - Dynamic 2x2 Metric Grid (Cols 9-12) */}
          <div className="lg:col-span-4 grid grid-cols-1 min-[380px]:grid-cols-2 gap-3 sm:gap-4">
            {metrics.map((metric) => (
              <div
                key={metric.id}
                className="bg-white p-4 sm:p-5 rounded-2xl border border-[#E5EAF0] shadow-2xs hover:shadow-md transition-shadow flex flex-col justify-between min-w-0"
              >
                <div className="w-10 h-10 rounded-xl bg-teal-50 text-[#00A8B5] flex items-center justify-center mb-3">
                  <Award className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-[#0A2540] tracking-tight break-words">
                    {metric.value}
                  </div>
                  <div className="text-xs font-bold text-[#172B4D] mt-1">{metric.label}</div>
                  <div className="text-[11px] text-[#667085] mt-0.5 leading-snug">
                    {metric.sublabel}
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};
