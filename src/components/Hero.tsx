import React, { useState } from 'react';
import {
  ShieldCheck,
  Cpu,
  GraduationCap,
  Sparkles,
  ArrowRight,
  Send,
  CheckCircle2,
  Stethoscope,
  HeartPulse,
} from 'lucide-react';
import { HeroConfig, Programme, ProgrammeInquiry } from '../types';
import { FirebaseService } from '../services/firebaseService';
import { useSiteCards, findSiteCard } from '../lib/useSiteCards';

interface HeroProps {
  heroConfig: HeroConfig;
  programmes: Programme[];
  onOpenApply: () => void;
  onExploreProgrammes: () => void;
  onInquirySubmitted: (inquiry: ProgrammeInquiry) => void;
}

export const Hero: React.FC<HeroProps> = ({
  heroConfig,
  programmes,
  onOpenApply,
  onExploreProgrammes,
  onInquirySubmitted,
}) => {
  const homeCards = useSiteCards('home');
  const showcaseCard = findSiteCard(homeCards, 'home-hero-showcase', {
    page: 'home',
    section: 'hero-showcase',
    badge: 'Active Clinical Posting',
    title: 'Advanced Simulation Center',
    subtitle: 'Live Clinical Practicum & Patient Telemetry',
    content: 'Live clinical simulation preview',
  });
  const leadCard = findSiteCard(homeCards, 'home-hero-lead-card', {
    page: 'home',
    section: 'hero-lead-card',
    badge: 'Admissions Office',
    subtitle: 'Response within 24h',
    title: 'Request Programme Information',
    content: 'Receive our clinical prospectus, tuition fee schedule, and screening requirements.',
  });

  // Lead Inquiry Form state
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    programmeId: programmes[0]?.id || 'prog-1',
    entryType: 'Direct Entry / High School Diploma',
    academicSession: '2026/2027 Fall (September)',
    message: '',
  });

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email || !formData.phone) {
      setErrorMsg('Please complete your name, email, and phone number.');
      return;
    }

    setSubmitting(true);
    setErrorMsg('');

    const prog = programmes.find((p) => p.id === formData.programmeId);
    const newInquiry = FirebaseService.createInquiry({
      fullName: formData.fullName,
      email: formData.email,
      phone: formData.phone,
      programmeId: formData.programmeId,
      programmeName: prog ? prog.name : 'Bachelor of Nursing Science (B.N.Sc.)',
      entryType: formData.entryType,
      academicSession: formData.academicSession,
      message: formData.message || 'Requested curriculum syllabus and admission criteria.',
    });

    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      onInquirySubmitted(newInquiry);
    }, 600);
  };

  return (
    <section className="relative bg-gradient-to-b from-white via-slate-50 to-[#F5F8FA] border-b border-[#E5EAF0] overflow-hidden pt-8 pb-16 lg:py-16">
      {/* Subtle background clinical geometry */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-[#00A8B5]/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-[#0A2540]/5 blur-2xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* LEFT CONTENT (Columns 1-7) */}
          <div className="lg:col-span-7 space-y-6">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-teal-50 border border-[#00A8B5]/30 text-[#00A8B5] text-xs font-semibold tracking-wide">
              <ShieldCheck className="w-4 h-4 text-[#00A8B5]" />
              <span>{heroConfig.badge}</span>
            </div>

            {/* Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#0A2540] tracking-tight leading-[1.15]">
              {heroConfig.headline}
            </h1>

            {/* Supporting Text */}
            <p className="text-base sm:text-lg text-[#667085] leading-relaxed max-w-2xl">
              {heroConfig.subheadline}
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={onOpenApply}
                className="bg-[#00A8B5] hover:bg-[#00929e] active:scale-[0.98] text-white font-semibold px-6 py-3.5 rounded-lg shadow-sm hover:shadow-md transition-all flex items-center gap-2 cursor-pointer text-sm sm:text-base"
              >
                <span>{heroConfig.primaryCtaText}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={onExploreProgrammes}
                className="bg-white hover:bg-slate-50 text-[#0A2540] font-semibold px-6 py-3.5 rounded-lg border border-[#E5EAF0] shadow-2xs hover:border-slate-300 transition-all flex items-center gap-2 cursor-pointer text-sm sm:text-base"
              >
                <span>{heroConfig.secondaryCtaText}</span>
              </button>
            </div>

            {/* Hero Image Showcase with realistic Clinical Simulation Preview */}
            <div className="pt-4">
              <div className="relative rounded-2xl overflow-hidden shadow-lg border border-[#E5EAF0] aspect-16/9 bg-slate-900 group">
                <img
                  src={heroConfig.heroImage || "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=1200"}
                  alt="Fortune College of Nursing Clinical Training Environment"
                  className="w-full h-full object-cover object-center group-hover:scale-102 transition-transform duration-700 opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A2540]/80 via-transparent to-black/20" />
                <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 flex items-center justify-between gap-2 text-white">
                  <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#00A8B5] flex items-center justify-center text-white shadow shrink-0">
                      <Stethoscope className="w-4 h-4 sm:w-5 sm:h-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-semibold text-xs sm:text-sm truncate">{showcaseCard.title}</div>
                      <div className="text-[11px] sm:text-xs text-slate-300 truncate">
                        {showcaseCard.subtitle || 'Live Clinical Practicum & Patient Telemetry'}
                      </div>
                    </div>
                  </div>
                  <div className="hidden sm:flex items-center gap-1.5 text-xs bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/20 shrink-0">
                    <HeartPulse className="w-3.5 h-3.5 text-rose-400 animate-pulse" />
                    <span>{showcaseCard.badge || 'Active Clinical Posting'}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Below Hero: Three Feature Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[#E5EAF0]">
              <div className="p-3.5 rounded-xl bg-white border border-[#E5EAF0] shadow-2xs">
                <div className="w-8 h-8 rounded-lg bg-teal-50 text-[#00A8B5] flex items-center justify-center mb-2">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <h3 className="font-bold text-xs sm:text-sm text-[#0A2540]">{heroConfig.feature1Title}</h3>
                <p className="text-[12px] text-[#667085] mt-1 leading-snug">{heroConfig.feature1Desc}</p>
              </div>

              <div className="p-3.5 rounded-xl bg-white border border-[#E5EAF0] shadow-2xs">
                <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#0A2540] flex items-center justify-center mb-2">
                  <Cpu className="w-4 h-4" />
                </div>
                <h3 className="font-bold text-xs sm:text-sm text-[#0A2540]">{heroConfig.feature2Title}</h3>
                <p className="text-[12px] text-[#667085] mt-1 leading-snug">{heroConfig.feature2Desc}</p>
              </div>

              <div className="p-3.5 rounded-xl bg-white border border-[#E5EAF0] shadow-2xs">
                <div className="w-8 h-8 rounded-lg bg-teal-50 text-[#00A8B5] flex items-center justify-center mb-2">
                  <GraduationCap className="w-4 h-4" />
                </div>
                <h3 className="font-bold text-xs sm:text-sm text-[#0A2540]">{heroConfig.feature3Title}</h3>
                <p className="text-[12px] text-[#667085] mt-1 leading-snug">{heroConfig.feature3Desc}</p>
              </div>
            </div>

          </div>

          {/* RIGHT FLOATING CARD: PROGRAMME INFORMATION LEAD FORM (Columns 8-12) */}
          <div className="lg:col-span-5">
            <div
              id="request-programme-info"
              className="bg-white rounded-2xl shadow-xl border border-[#E5EAF0] p-6 sm:p-7 relative z-10 scroll-mt-28"
            >
              
              {/* Card Header */}
              <div className="mb-5 pb-4 border-b border-[#E5EAF0]">
                <div className="flex flex-wrap items-center justify-between gap-1">
                  <span className="text-[11px] font-bold text-[#00A8B5] uppercase tracking-wider">
                    {leadCard.badge || 'Admissions Office'}
                  </span>
                  <span className="text-xs text-slate-400">
                    {leadCard.subtitle || 'Response within 24h'}
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-[#0A2540] mt-1">
                  {leadCard.title}
                </h2>
                <p className="text-xs text-[#667085] mt-1">
                  {leadCard.content}
                </p>
              </div>

              {submitted ? (
                <div className="text-center py-8 space-y-4 animate-in fade-in">
                  <div className="w-14 h-14 bg-teal-50 text-[#00A8B5] rounded-full flex items-center justify-center mx-auto border border-teal-200">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-lg font-bold text-[#0A2540]">Inquiry Submitted Successfully!</h3>
                  <p className="text-xs text-[#667085] max-w-xs mx-auto">
                    Thank you, <span className="font-semibold text-slate-800">{formData.fullName}</span>. An admissions counselor will reach out to <span className="font-semibold text-slate-800">{formData.email}</span>.
                  </p>
                  <div className="bg-slate-50 p-3 rounded-lg text-left text-xs border border-slate-200 text-slate-600">
                    <div><strong>Programme:</strong> {programmes.find(p => p.id === formData.programmeId)?.name}</div>
                    <div><strong>Session:</strong> {formData.academicSession}</div>
                    <div className="text-[11px] text-teal-700 mt-1 font-medium">Record logged to Admissions Management.</div>
                  </div>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        ...formData,
                        fullName: '',
                        email: '',
                        phone: '',
                        message: '',
                      });
                    }}
                    className="text-xs font-semibold text-[#00A8B5] hover:underline"
                  >
                    Submit another enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleInquirySubmit} className="space-y-3.5">
                  {errorMsg && (
                    <div className="p-2.5 rounded-lg bg-red-50 text-red-700 text-xs border border-red-200">
                      {errorMsg}
                    </div>
                  )}

                  {/* Full Name */}
                  <div>
                    <label className="block text-xs font-semibold text-[#172B4D] mb-1">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Rachel Miller"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full px-3 py-2 text-sm bg-slate-50 rounded-lg border border-[#E5EAF0] focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#00A8B5]/30 focus:border-[#00A8B5] transition-all"
                    />
                  </div>

                  {/* Email & Phone Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-[#172B4D] mb-1">
                        Email Address <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="you@email.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-3 py-2 text-sm bg-slate-50 rounded-lg border border-[#E5EAF0] focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#00A8B5]/30 focus:border-[#00A8B5] transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#172B4D] mb-1">
                        Phone Number <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+1 (555) 000-0000"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-3 py-2 text-sm bg-slate-50 rounded-lg border border-[#E5EAF0] focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#00A8B5]/30 focus:border-[#00A8B5] transition-all"
                      />
                    </div>
                  </div>

                  {/* Programme of Interest */}
                  <div>
                    <label className="block text-xs font-semibold text-[#172B4D] mb-1">
                      Programme of Interest
                    </label>
                    <select
                      value={formData.programmeId}
                      onChange={(e) => setFormData({ ...formData, programmeId: e.target.value })}
                      className="w-full px-3 py-2 text-sm bg-slate-50 rounded-lg border border-[#E5EAF0] focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#00A8B5]/30 focus:border-[#00A8B5] transition-all"
                    >
                      {programmes.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name} ({p.duration})
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Entry Type & Session */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-[#172B4D] mb-1">
                        Entry Type
                      </label>
                      <select
                        value={formData.entryType}
                        onChange={(e) => setFormData({ ...formData, entryType: e.target.value })}
                        className="w-full px-3 py-2 text-xs bg-slate-50 rounded-lg border border-[#E5EAF0] focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#00A8B5]/30 focus:border-[#00A8B5]"
                      >
                        <option value="Direct Entry / High School Diploma">Direct Entry (High School)</option>
                        <option value="RN License Holder (Post-Basic)">Post-Basic RN</option>
                        <option value="Transfer Student">Transfer Student</option>
                        <option value="Graduate Entry">Graduate Entry</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#172B4D] mb-1">
                        Preferred Session
                      </label>
                      <select
                        value={formData.academicSession}
                        onChange={(e) => setFormData({ ...formData, academicSession: e.target.value })}
                        className="w-full px-3 py-2 text-xs bg-slate-50 rounded-lg border border-[#E5EAF0] focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#00A8B5]/30 focus:border-[#00A8B5]"
                      >
                        <option value="2026/2027 Fall (September)">2026/2027 Fall (Sept)</option>
                        <option value="2026/2027 Spring (January)">2026/2027 Spring (Jan)</option>
                        <option value="2027/2028 Summer Intensive">2027 Summer Cohort</option>
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-xs font-semibold text-[#172B4D] mb-1">
                      Message / Questions (Optional)
                    </label>
                    <textarea
                      rows={2}
                      placeholder="Ask about prerequisites, clinical rotations, scholarship options..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-3 py-2 text-sm bg-slate-50 rounded-lg border border-[#E5EAF0] focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#00A8B5]/30 focus:border-[#00A8B5] resize-none"
                    />
                  </div>

                  {/* CTA */}
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full bg-[#00A8B5] hover:bg-[#00929e] active:scale-[0.99] text-white font-semibold py-3 rounded-lg shadow-sm hover:shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer text-sm"
                  >
                    {submitting ? (
                      <span className="flex items-center gap-2">
                        <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Submitting to Admissions...
                      </span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Request Information</span>
                      </>
                    )}
                  </button>

                  <div className="flex items-center justify-center gap-2 text-[11px] text-[#667085] pt-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-teal-600" />
                    <span>Your information is protected &amp; shared only with admissions officers.</span>
                  </div>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
