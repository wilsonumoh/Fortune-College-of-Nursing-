import React, { useState } from 'react';
import {
  Sparkles,
  ArrowRight,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { Programme } from '../../types';
import { useSiteCards, findSiteCard, getSectionSiteCards } from '../../lib/useSiteCards';

interface AdmissionsPageProps {
  programmes: Programme[];
  onOpenApply: () => void;
}

export const AdmissionsPage: React.FC<AdmissionsPageProps> = ({ programmes: _programmes, onOpenApply }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const cards = useSiteCards('admissions');

  const heroCard = findSiteCard(cards, 'admissions-hero', {
    page: 'admissions',
    section: 'page-hero',
    badge: 'Admissions 2026/2027 Academic Session',
    title: 'Begin Your Journey to Nursing Distinction',
    content:
      'Applications are now open for the upcoming academic session. Review entry guidelines, application schedules, and tuition structures below.',
  });

  const stepsHeader = findSiteCard(cards, 'admissions-steps-header', {
    page: 'admissions',
    section: 'section-header',
    badge: 'Step-by-Step',
    title: 'Admission Process & Milestones',
    content: 'Follow our structured review stages to complete matriculation.',
  });

  const steps = getSectionSiteCards(cards, 'admission-steps').map((card, i) => ({
    id: card.id,
    num: card.badge || String(i + 1).padStart(2, '0'),
    title: card.title,
    desc: card.content,
  }));

  const tuitionHeader = findSiteCard(cards, 'admissions-tuition-header', {
    page: 'admissions',
    section: 'section-header',
    badge: 'Transparency',
    title: 'Tuition & Clinical Training Schedule',
    content:
      'Approved standard fees for the 2026/2027 academic session. All clinical consumables and simulation lab access included.',
  });

  const tuitionSchedule = getSectionSiteCards(cards, 'tuition-schedule').map((card) => ({
    id: card.id,
    programme: card.title,
    duration: card.badge || '—',
    tuitionPerSession: card.subtitle || '—',
    clinicalLevy: card.content,
    hostel: card.linkUrl || 'Optional',
  }));

  const faqsHeader = findSiteCard(cards, 'admissions-faqs-header', {
    page: 'admissions',
    section: 'section-header',
    badge: 'Help & Answers',
    title: 'Frequently Asked Questions',
    content: 'Have questions about applying or requirements? Find clear answers below.',
  });

  const faqs = getSectionSiteCards(cards, 'faqs').map((card) => ({
    id: card.id,
    q: card.title,
    a: card.content,
  }));

  return (
    <div className="min-h-screen bg-[#F5F8FA] pb-20">
      {/* Header */}
      <section className="bg-[#0A2540] text-white py-16 sm:py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#00A8B5]/20 text-[#00A8B5] border border-[#00A8B5]/30 mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              {heroCard.badge || 'Admissions 2026/2027 Academic Session'}
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
              {heroCard.title}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
              {heroCard.content}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <button
                onClick={onOpenApply}
                className="bg-[#00A8B5] hover:bg-[#00929e] text-white px-6 py-3 rounded-xl text-sm font-bold transition-all shadow-md flex items-center gap-2 cursor-pointer"
              >
                <span>Start Online Application</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 6-Step Admissions Roadmap */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
        <div className="bg-white rounded-2xl p-5 sm:p-8 lg:p-10 border border-[#E5EAF0] shadow-md">
          <div className="max-w-2xl mb-8">
            <span className="text-xs font-bold text-[#00A8B5] uppercase tracking-wider">
              {stepsHeader.badge || 'Step-by-Step'}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A2540] mt-1">
              {stepsHeader.title}
            </h2>
            {stepsHeader.content && (
              <p className="text-xs sm:text-sm text-[#667085] mt-1">{stepsHeader.content}</p>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {steps.map((s) => (
              <div key={s.id} className="p-6 rounded-xl bg-[#F5F8FA] border border-[#E5EAF0] relative">
                <span className="text-2xl font-black text-[#00A8B5] font-mono">{s.num}</span>
                <h3 className="text-base font-bold text-[#0A2540] mt-2">{s.title}</h3>
                <p className="text-xs sm:text-sm text-[#667085] mt-2 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tuition & Financial Information */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="bg-white rounded-2xl p-5 sm:p-8 lg:p-10 border border-[#E5EAF0] shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <span className="text-xs font-bold text-[#00A8B5] uppercase tracking-wider">
                {tuitionHeader.badge || 'Transparency'}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A2540] mt-1">
                {tuitionHeader.title}
              </h2>
              <p className="text-xs sm:text-sm text-[#667085] mt-1">{tuitionHeader.content}</p>
            </div>
          </div>

          <div className="overflow-x-auto -mx-2 px-2 sm:mx-0 sm:px-0">
            <table className="w-full min-w-[640px] text-left text-xs sm:text-sm">
              <thead className="bg-[#0A2540] text-white uppercase text-[11px] font-bold tracking-wider">
                <tr>
                  <th className="py-3.5 px-4 rounded-tl-xl">Programme Name</th>
                  <th className="py-3.5 px-4">Duration</th>
                  <th className="py-3.5 px-4">Tuition / Session</th>
                  <th className="py-3.5 px-4">Clinical Lab Levy</th>
                  <th className="py-3.5 px-4 rounded-tr-xl">Accommodation</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5EAF0]">
                {tuitionSchedule.map((row) => (
                  <tr key={row.id} className="hover:bg-slate-50 transition-colors">
                    <td className="py-3.5 px-4 font-bold text-[#0A2540]">{row.programme}</td>
                    <td className="py-3.5 px-4 text-slate-600">{row.duration}</td>
                    <td className="py-3.5 px-4 font-semibold text-teal-800">{row.tuitionPerSession}</td>
                    <td className="py-3.5 px-4 text-slate-600">{row.clinicalLevy}</td>
                    <td className="py-3.5 px-4 text-slate-500">{row.hostel}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions Accordion */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="text-center mb-10">
          <span className="text-xs font-bold text-[#00A8B5] uppercase tracking-wider">
            {faqsHeader.badge || 'Help & Answers'}
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A2540] mt-1">
            {faqsHeader.title}
          </h2>
          <p className="text-sm text-[#667085] mt-2">{faqsHeader.content}</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div
              key={faq.id}
              className="bg-white rounded-2xl border border-[#E5EAF0] overflow-hidden transition-all shadow-2xs"
            >
              <button
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full text-left p-5 flex items-center justify-between gap-4 font-bold text-[#0A2540] hover:text-[#00A8B5] transition-colors cursor-pointer text-sm sm:text-base"
              >
                <span>{faq.q}</span>
                {openFaq === idx ? (
                  <ChevronUp className="w-5 h-5 text-[#00A8B5] shrink-0" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />
                )}
              </button>
              {openFaq === idx && (
                <div className="p-5 pt-0 text-xs sm:text-sm text-[#667085] leading-relaxed border-t border-slate-100 bg-[#F5F8FA]/50">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
