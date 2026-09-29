import React from 'react';
import {
  GraduationCap,
  Stethoscope,
  MapPin,
  Phone,
  Mail,
  ShieldCheck,
  Award,
  Globe,
  ArrowUp,
} from 'lucide-react';
import { InstitutionSettings } from '../types';

interface FooterProps {
  settings: InstitutionSettings;
  onOpenApply: () => void;
  onOpenPortal: (portalType: string) => void;
  onNavigateSection: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  settings,
  onOpenApply,
  onOpenPortal,
  onNavigateSection,
}) => {
  const currentYear = new Date().getFullYear();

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
              <div className="w-9 h-9 rounded-lg bg-[#00A8B5] flex items-center justify-center text-white shadow-xs">
                <GraduationCap className="w-5 h-5" />
              </div>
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
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#00A8B5] shrink-0" />
                <span>{settings.admissionsEmail}</span>
              </div>
            </div>
          </div>

          {/* Column 2: College */}
          <div className="space-y-3">
            <h4 className="font-bold text-sm text-white uppercase tracking-wider text-[11px] text-[#00A8B5]">
              College
            </h4>
            <ul className="space-y-2 text-slate-300">
              <li>
                <button onClick={() => onNavigateSection('why-choose')} className="hover:text-white transition-colors cursor-pointer">
                  About the College
                </button>
              </li>
              <li>
                <button onClick={() => onOpenPortal('admin')} className="hover:text-white transition-colors cursor-pointer">
                  College Leadership
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateSection('programmes')} className="hover:text-white transition-colors cursor-pointer">
                  Academic Departments
                </button>
              </li>
              <li>
                <button onClick={() => onOpenPortal('clinical_instructor')} className="hover:text-white transition-colors cursor-pointer">
                  Clinical Faculty &amp; Preceptors
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateSection('gallery')} className="hover:text-white transition-colors cursor-pointer">
                  Campus Facilities &amp; Labs
                </button>
              </li>
              <li>
                <span className="text-slate-400 flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3 text-[#00A8B5]" />
                  Accreditation Body
                </span>
              </li>
            </ul>
          </div>

          {/* Column 3: Academics */}
          <div className="space-y-3">
            <h4 className="font-bold text-sm text-white uppercase tracking-wider text-[11px] text-[#00A8B5]">
              Academics
            </h4>
            <ul className="space-y-2 text-slate-300">
              <li>
                <button onClick={() => onNavigateSection('programmes')} className="hover:text-white transition-colors cursor-pointer">
                  Undergraduate B.N.Sc.
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateSection('programmes')} className="hover:text-white transition-colors cursor-pointer">
                  RN General Nursing Diploma
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateSection('programmes')} className="hover:text-white transition-colors cursor-pointer">
                  Post-Basic Perioperative Nursing
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateSection('programmes')} className="hover:text-white transition-colors cursor-pointer">
                  Certified Midwifery Specialist
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateSection('clinical-training')} className="hover:text-white transition-colors cursor-pointer">
                  Clinical Training Rotations
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateSection('news-events')} className="hover:text-white transition-colors cursor-pointer">
                  Academic Calendar &amp; Exams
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
                <button onClick={() => onNavigateSection('admissions')} className="hover:text-white transition-colors cursor-pointer">
                  Entry Requirements
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateSection('admissions')} className="hover:text-white transition-colors cursor-pointer">
                  Application Guide (8 Steps)
                </button>
              </li>
              <li>
                <button onClick={() => onOpenPortal('applicant')} className="hover:text-white transition-colors cursor-pointer">
                  Check Application Status
                </button>
              </li>
              <li>
                <a href={`mailto:${settings.admissionsEmail}`} className="hover:text-white transition-colors">
                  Contact Admissions Officer
                </a>
              </li>
            </ul>
          </div>

          {/* Column 5: Support & Portals */}
          <div className="space-y-3">
            <h4 className="font-bold text-sm text-white uppercase tracking-wider text-[11px] text-[#00A8B5]">
              Portals &amp; Support
            </h4>
            <ul className="space-y-2 text-slate-300">
              <li>
                <button onClick={() => onOpenPortal('applicant')} className="hover:text-white transition-colors cursor-pointer">
                  Applicant Portal
                </button>
              </li>
              <li>
                <button onClick={() => onOpenPortal('student')} className="hover:text-white transition-colors cursor-pointer">
                  Student Portal &amp; Logbook
                </button>
              </li>
              <li>
                <button onClick={() => onOpenPortal('clinical_instructor')} className="hover:text-white transition-colors cursor-pointer">
                  Clinical Instructor Portal
                </button>
              </li>
              <li>
                <button onClick={() => onOpenPortal('admin')} className="text-teal-300 font-medium hover:text-white transition-colors cursor-pointer">
                  Administration &amp; CMS
                </button>
              </li>
              <li>
                <span className="text-slate-400">Institutional Privacy Policy</span>
              </li>
              <li>
                <span className="text-slate-400">Terms of Matriculation</span>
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
          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-slate-300 hover:text-[#00A8B5] transition-colors cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
};
