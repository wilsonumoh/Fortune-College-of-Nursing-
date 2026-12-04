import React from 'react';
import { Quote, Star, Award, Building2 } from 'lucide-react';
import { Testimonial } from '../types';
import { useSiteCards, findSiteCard } from '../lib/useSiteCards';

interface TestimonialsSectionProps {
  testimonials: Testimonial[];
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({ testimonials }) => {
  const homeCards = useSiteCards('home');
  const sectionHeader = findSiteCard(homeCards, 'home-testimonials-header', {
    page: 'home',
    section: 'section-header',
    badge: 'Graduate Outcomes & Impact',
    title: 'What Our Students & Alumni Say',
    subtitle: 'Verified Alumni Cohorts · Live CMS Managed',
    content:
      'Read authentic stories from Fortune nurses saving lives and advancing clinical standards across leading healthcare systems.',
  });

  return (
    <section className="py-16 sm:py-24 bg-[#F5F8FA] border-b border-[#E5EAF0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="text-xs font-bold text-[#00A8B5] uppercase tracking-wider mb-2">
            {sectionHeader.badge || 'Graduate Outcomes & Impact'}
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0A2540] tracking-tight">
            {sectionHeader.title}
          </h2>
          <p className="text-sm sm:text-base text-[#667085] mt-2">
            {sectionHeader.content}
          </p>
          <div className="text-[11px] text-slate-400 mt-1 italic">
            ({sectionHeader.subtitle || 'Verified Alumni Cohorts · Live CMS Managed'})
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {testimonials.map((t) => (
            <div
              key={t.id}
              className="bg-white rounded-2xl p-6 sm:p-7 border border-[#E5EAF0] shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <Quote className="w-8 h-8 text-[#00A8B5]/20" />
                </div>

                <p className="text-xs sm:text-sm text-[#172B4D] leading-relaxed italic">
                  "{t.quote}"
                </p>
              </div>

              <div className="mt-6 pt-5 border-t border-slate-100 flex items-center gap-3.5">
                <img
                  src={t.avatarUrl}
                  alt={t.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-[#00A8B5]/30 shadow-2xs shrink-0"
                />
                <div className="min-w-0">
                  <h4 className="text-sm font-bold text-[#0A2540] leading-snug">{t.name}</h4>
                  <div className="text-[11px] text-[#00A8B5] font-semibold">{t.currentRole}</div>
                  <div className="text-[11px] text-[#667085] flex flex-wrap items-center gap-1 mt-0.5">
                    <Building2 className="w-3 h-3 text-slate-400 shrink-0" />
                    <span>{t.facility}</span>
                    <span>·</span>
                    <span>{t.graduationYear}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
