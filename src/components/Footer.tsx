import React from 'react';
import {
  GraduationCap,
  MapPin,
  Phone,
  Mail,
  ShieldCheck,
  Award,
  ArrowUp,
  ExternalLink,
} from 'lucide-react';
import { InstitutionSettings, Programme } from '../types';

const WEBMAIL_URL = 'https://premium329.web-hosting.com:2096/';

interface FooterProps {
  settings: InstitutionSettings;
  programmes?: Programme[];
  onOpenApply: () => void;
  onOpenPortal: (portalType: string) => void;
  onNavigateSection?: (sectionId: string) => void;
  onNavigateView?: (view: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  settings,
  programmes,
  onOpenApply,
  onOpenPortal,
  onNavigateSection,
  onNavigateView,
}) => {
  const currentYear = new Date().getFullYear();

  const handleNav = (target: string) => {
    if (onNavigateView) {
      onNavigateView(target);
    } else if (onNavigateSection) {
      onNavigateSection(target);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0A2540] text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* 5-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-10 pb-12 border-b border-white/10 text-xs">
          
          {/* Column 1: Institution Brand & Mission */}
          <div className="lg:col-span-1 space-y-4">
            <div className="flex items-center gap-2.5">
              {settings.logoUrl ? (
                <div className="w-10 h-10 rounded-lg bg-white p-1 shadow-xs flex items-center justify-center shrink-0 overflow-hidden">
                  <img
                    src={settings.logoUrl}
                    alt={settings.name}
                    className="w-full h-full object-contain"
                    onError={(e) => {
                      (e.currentTarget as HTMLElement).style.display = 'none';
                    }}
                  />
                </div>
              ) : (
                <div className="w-9 h-9 rounded-lg bg-[#00A8B5] flex items-center justify-center text-white shadow-xs">
                  <GraduationCap className="w-5 h-5" />
                </div>
              )}
              <span className="font-extrabold text-base text-white tracking-tight">
                {settings.name}
              </span>
            </div>

            <p className="text-slate-400 text-xs leading-relaxed">
              {settings.motto}. Committed to shaping clinical excellence, professional empathy, and evidence-based nursing scholarship.
            </p>

            <div className="space-y-1.5 text-slate-400 pt-1">
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#00A8B5] shrink-0 mt-0.5" />
                <span>{settings.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#00A8B5] shrink-0" />
                <span>{settings.phone}</span>
              </div>
              <a
                href={`https://wa.me/${(settings.whatsappNumber || settings.phone || '2348034593220').replace(/\D/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-emerald-400 hover:text-emerald-300 transition-colors"
              >
                <span className="w-4 h-4 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-[9px]">
                  WA
                </span>
                <span>WhatsApp: {settings.whatsappNumber || settings.phone}</span>
              </a>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#00A8B5] shrink-0" />
                <span>{settings.admissionsEmail}</span>
              </div>
            </div>
          </div>

          {/* Column 2: College */}
          <div className="space-y-3">
            <h4 className="font-bold text-sm text-white uppercase tracking-wider text-[11px] text-[#00A8B5]">
              Institution
            </h4>
            <ul className="space-y-2 text-slate-300">
              <li>
                <button onClick={() => handleNav('about')} className="hover:text-white transition-colors cursor-pointer">
                  About Our College
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('faculty')} className="hover:text-white transition-colors cursor-pointer">
                  Faculty &amp; Departments
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('clinical-training')} className="hover:text-white transition-colors cursor-pointer">
                  Simulation Hospital
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('campus-life')} className="hover:text-white transition-colors cursor-pointer">
                  Campus Life &amp; Hostels
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('library')} className="hover:text-white transition-colors cursor-pointer">
                  Health Sciences Library
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('contact')} className="hover:text-white transition-colors cursor-pointer">
                  Contact &amp; Directory
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Academics */}
          <div className="space-y-3">
            <h4 className="font-bold text-sm text-white uppercase tracking-wider text-[11px] text-[#00A8B5]">
              Academics
            </h4>
            <ul className="space-y-2 text-slate-300">
              {programmes && programmes.length > 0 ? (
                programmes.slice(0, 4).map((prog) => (
                  <li key={prog.id}>
                    <button
                      onClick={() => handleNav('programmes')}
                      className="hover:text-white transition-colors cursor-pointer text-left"
                    >
                      {prog.name}
                    </button>
                  </li>
                ))
              ) : (
                <>
                  <li>
                    <button onClick={() => handleNav('programmes')} className="hover:text-white transition-colors cursor-pointer">
                      Undergraduate B.N.Sc.
                    </button>
                  </li>
                  <li>
                    <button onClick={() => handleNav('programmes')} className="hover:text-white transition-colors cursor-pointer">
                      RN General Nursing Diploma
                    </button>
                  </li>
                  <li>
                    <button onClick={() => handleNav('programmes')} className="hover:text-white transition-colors cursor-pointer">
                      Post-Basic Perioperative
                    </button>
                  </li>
                  <li>
                    <button onClick={() => handleNav('programmes')} className="hover:text-white transition-colors cursor-pointer">
                      Basic Midwifery (RM)
                    </button>
                  </li>
                </>
              )}
              <li>
                <button onClick={() => handleNav('clinical-training')} className="hover:text-white transition-colors cursor-pointer">
                  Clinical Training Rotations
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('news-events')} className="hover:text-white transition-colors cursor-pointer">
                  Academic Calendar &amp; News
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Admissions */}
          <div className="space-y-3">
            <h4 className="font-bold text-sm text-white uppercase tracking-wider text-[11px] text-[#00A8B5]">
              Admissions
            </h4>
            <ul className="space-y-2 text-slate-300">
              <li>
                <button onClick={onOpenApply} className="text-[#00A8B5] font-semibold hover:underline cursor-pointer">
                  Apply Online (2026/27)
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('admissions')} className="hover:text-white transition-colors cursor-pointer">
                  Entry Requirements
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('admissions')} className="hover:text-white transition-colors cursor-pointer">
                  Tuition &amp; Fees Schedule
                </button>
              </li>
              <li>
                <button onClick={() => onOpenPortal('applicant')} className="hover:text-white transition-colors cursor-pointer">
                  Check Application Status
                </button>
              </li>
              <li>
                <button onClick={() => onOpenPortal('admissions_officer')} className="hover:text-white transition-colors cursor-pointer">
                  Admissions Officer Portal
                </button>
              </li>
            </ul>
          </div>

          {/* Column 5: Support & Portals */}
          <div className="space-y-3">
            <h4 className="font-bold text-sm text-white uppercase tracking-wider text-[11px] text-[#00A8B5]">
              Portals Ecosystem
            </h4>
            <ul className="space-y-2 text-slate-300">
              <li>
                <button onClick={() => onOpenPortal('student')} className="hover:text-white transition-colors cursor-pointer">
                  Student Portal &amp; Logbook
                </button>
              </li>
              <li>
                <button onClick={() => onOpenPortal('clinical_instructor')} className="hover:text-white transition-colors cursor-pointer">
                  Clinical Preceptor Portal
                </button>
              </li>
              <li>
                <button onClick={() => onOpenPortal('lecturer')} className="hover:text-white transition-colors cursor-pointer">
                  Faculty &amp; Lecturer Portal
                </button>
              </li>
              <li>
                <button onClick={() => onOpenPortal('finance_officer')} className="hover:text-white transition-colors cursor-pointer">
                  Bursary &amp; Accounts Portal
                </button>
              </li>
              <li>
                <button onClick={() => onOpenPortal('alumni')} className="hover:text-white transition-colors cursor-pointer">
                  Alumni Global Network
                </button>
              </li>
              <li>
                <button onClick={() => onOpenPortal('admin')} className="text-teal-300 font-medium hover:text-white transition-colors cursor-pointer">
                  Executive Provost &amp; CMS
                </button>
              </li>
              <li className="pt-2">
                <a
                  href={WEBMAIL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Open Institutional Webmail Login"
                  className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold text-xs px-3.5 py-2 rounded-lg shadow-sm transition-colors tracking-wide"
                >
                  <Mail className="w-4 h-4 shrink-0" />
                  <span>EMAIL</span>
                  <ExternalLink className="w-3 h-3 opacity-85" />
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Accreditation Banner */}
        <div className="py-6 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 text-xs text-slate-400">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-[#00A8B5]">
              <Award className="w-4 h-4" />
            </div>
            <span>{settings.accreditationText}</span>
          </div>
          <div className="flex items-center gap-4 text-[11px] text-slate-400">
            <span>Hospital Affiliates: 18 Accredited Centers</span>
            <span>·</span>
            <span>Founded: {settings.foundedYear}</span>
          </div>
        </div>

        {/* Bottom Copyright & Back to Top */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            &copy; {currentYear} {settings.name}. All Rights Reserved.
          </div>
          <div className="flex items-center gap-4">
            <a
              href={WEBMAIL_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open Email Platform"
              title="Open Institutional Email Platform"
              className="inline-flex items-center gap-1.5 bg-red-600 hover:bg-red-700 text-white font-bold text-xs px-3 py-1.5 rounded-lg transition-colors"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>EMAIL</span>
            </a>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1.5 text-slate-300 hover:text-[#00A8B5] transition-colors cursor-pointer"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
