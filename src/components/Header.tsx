import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Search,
  User as UserIcon,
  Menu,
  X,
  GraduationCap,
  Sparkles,
  ChevronDown,
  ShieldCheck,
  Stethoscope,
  LogOut,
  ExternalLink,
} from 'lucide-react';
import { InstitutionSettings, User } from '../types';

interface HeaderProps {
  settings: InstitutionSettings;
  currentUser: User;
  onOpenApply: () => void;
  onOpenSearch: () => void;
  onOpenPortal: (portalType?: string) => void;
  onNavigateSection: (sectionId: string) => void;
  onSwitchUser: (user: User) => void;
  activeView: string;
  setActiveView: (view: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  settings,
  currentUser,
  onOpenApply,
  onOpenSearch,
  onOpenPortal,
  onNavigateSection,
  onSwitchUser,
  activeView,
  setActiveView,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [portalDropdownOpen, setPortalDropdownOpen] = useState(false);

  const navItems = [
    { label: 'Home', action: () => { setActiveView('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); } },
    { label: 'About', action: () => { setActiveView('home'); onNavigateSection('why-choose'); } },
    { label: 'Programmes', action: () => { setActiveView('home'); onNavigateSection('programmes'); } },
    { label: 'Clinical Training', action: () => { setActiveView('home'); onNavigateSection('clinical-training'); } },
    { label: 'Admissions', action: () => { setActiveView('home'); onNavigateSection('admissions'); } },
    { label: 'News & Events', action: () => { setActiveView('home'); onNavigateSection('news-events'); } },
    { label: 'Campus Tour', action: () => { setActiveView('home'); onNavigateSection('gallery'); } },
  ];

  return (
    <header className="w-full z-40 sticky top-0 shadow-xs">
      {/* 1. TOP INFORMATION BAR (Dark Navy #0A2540) */}
      <div className="bg-[#0A2540] text-slate-200 text-xs py-2 px-4 border-b border-[#0A2540]/80">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-y-2">
          {/* Left Contact & Hours */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
            <span className="flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors">
              <MapPin className="w-3.5 h-3.5 text-[#00A8B5] shrink-0" />
              <span className="truncate max-w-[280px] sm:max-w-none">{settings.address}</span>
            </span>
            <a
              href={`tel:${settings.phone}`}
              className="hidden sm:flex items-center gap-1.5 text-slate-300 hover:text-[#00A8B5] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#00A8B5] shrink-0" />
              <span>{settings.phone}</span>
            </a>
            <a
              href={`mailto:${settings.admissionsEmail}`}
              className="hidden md:flex items-center gap-1.5 text-slate-300 hover:text-[#00A8B5] transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[#00A8B5] shrink-0" />
              <span>{settings.admissionsEmail}</span>
            </a>
            <span className="hidden lg:flex items-center gap-1.5 text-slate-400">
              <Clock className="w-3.5 h-3.5 text-[#00A8B5] shrink-0" />
              <span>{settings.officeHours}</span>
            </span>
          </div>

          {/* Right Status & Active User switcher indicator */}
          <div className="flex items-center gap-4 ml-auto">
            {currentUser.role !== 'public' ? (
              <div className="flex items-center gap-2">
                <span className="text-[11px] bg-[#00A8B5]/20 text-[#00A8B5] px-2 py-0.5 rounded border border-[#00A8B5]/30 flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3" />
                  {currentUser.role.replace('_', ' ').toUpperCase()}
                </span>
                <span className="text-white font-medium text-xs hidden sm:inline">{currentUser.name}</span>
                <button
                  onClick={() =>
                    onSwitchUser({
                      id: 'usr-public',
                      name: 'Prospective Visitor',
                      email: '',
                      role: 'public',
                    })
                  }
                  title="Switch to Public Mode"
                  className="text-slate-400 hover:text-rose-300 p-1 transition-colors"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <span className="hidden sm:flex items-center gap-1.5 text-[#00A8B5] text-[11px] font-medium">
                <span className="w-2 h-2 rounded-full bg-[#00A8B5] animate-pulse"></span>
                2026/2027 Admissions Open
              </span>
            )}
          </div>
        </div>
      </div>

      {/* 2. MAIN NAVIGATION (Sticky White Surface) */}
      <nav className="bg-white border-b border-[#E5EAF0] px-4 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => {
              setActiveView('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-3 text-left group cursor-pointer focus:outline-hidden"
          >
            <div className="w-10 h-10 rounded-lg bg-[#0A2540] flex items-center justify-center text-white shadow-xs group-hover:bg-[#00A8B5] transition-colors relative">
              <GraduationCap className="w-6 h-6 text-white" />
              <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-[#00A8B5] flex items-center justify-center text-white border border-white">
                <Stethoscope className="w-2.5 h-2.5" />
              </div>
            </div>
            <div>
              <span className="block font-bold text-base sm:text-lg tracking-tight text-[#0A2540] leading-tight">
                {settings.name}
              </span>
              <span className="block text-[11px] font-medium text-[#667085] tracking-wide uppercase">
                Nursing & Healthcare Sciences
              </span>
            </div>
          </button>

          {/* Desktop Nav Items */}
          <div className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navItems.map((item, idx) => (
              <button
                key={idx}
                onClick={item.action}
                className="px-3 py-1.5 text-sm font-medium text-[#172B4D] hover:text-[#00A8B5] transition-colors rounded-md hover:bg-slate-50 cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Search Button */}
            <button
              onClick={onOpenSearch}
              aria-label="Search college catalogue and resources"
              className="p-2 text-[#667085] hover:text-[#0A2540] hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Portal Launcher / Dropdown */}
            <div className="relative">
              <button
                onClick={() => setPortalDropdownOpen(!portalDropdownOpen)}
                className="flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0A2540] bg-slate-100 hover:bg-slate-200/80 px-3 py-2 rounded-lg border border-[#E5EAF0] transition-colors cursor-pointer"
              >
                <UserIcon className="w-4 h-4 text-[#00A8B5]" />
                <span className="hidden sm:inline">Portals</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
              </button>

              {portalDropdownOpen && (
                <div
                  className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-[#E5EAF0] py-2 z-50 animate-in fade-in slide-in-from-top-2"
                  onMouseLeave={() => setPortalDropdownOpen(false)}
                >
                  <div className="px-3 py-1.5 border-b border-slate-100 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    Fortune Institutional Portals
                  </div>
                  <button
                    onClick={() => {
                      onOpenPortal('applicant');
                      setPortalDropdownOpen(false);
                    }}
                    className="w-full text-left px-3 py-2 text-sm text-[#172B4D] hover:bg-slate-50 hover:text-[#00A8B5] flex items-center justify-between"
                  >
                    <span>Applicant Portal</span>
                    <span className="text-[11px] text-slate-400">Track & Docs</span>
                  </button>
                  <button
                    onClick={() => {
                      onOpenPortal('student');
                      setPortalDropdownOpen(false);
                    }}
                    className="w-full text-left px-3 py-2 text-sm text-[#172B4D] hover:bg-slate-50 hover:text-[#00A8B5] flex items-center justify-between"
                  >
                    <span>Student Portal</span>
                    <span className="text-[11px] text-slate-400">Courses & Logbook</span>
                  </button>
                  <button
                    onClick={() => {
                      onOpenPortal('clinical_instructor');
                      setPortalDropdownOpen(false);
                    }}
                    className="w-full text-left px-3 py-2 text-sm text-[#172B4D] hover:bg-slate-50 hover:text-[#00A8B5] flex items-center justify-between"
                  >
                    <span>Clinical Instructor Portal</span>
                    <span className="text-[11px] text-slate-400">Assessments</span>
                  </button>
                  <div className="border-t border-slate-100 my-1"></div>
                  <button
                    onClick={() => {
                      onOpenPortal('admin');
                      setPortalDropdownOpen(false);
                    }}
                    className="w-full text-left px-3 py-2 text-sm text-[#0A2540] font-semibold hover:bg-teal-50 hover:text-[#00A8B5] flex items-center justify-between"
                  >
                    <span>Administration & CMS</span>
                    <span className="text-[10px] bg-teal-100 text-teal-800 px-1.5 py-0.5 rounded font-mono">
                      CMS
                    </span>
                  </button>
                </div>
              )}
            </div>

            {/* Prominent Teal Apply Now Button */}
            <button
              onClick={onOpenApply}
              className="bg-[#00A8B5] hover:bg-[#00929e] active:scale-[0.98] text-white font-semibold text-xs sm:text-sm px-4 sm:px-5 py-2 sm:py-2.5 rounded-lg shadow-sm hover:shadow-md transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <span>Apply Now</span>
              <Sparkles className="w-3.5 h-3.5 hidden sm:inline text-teal-100" />
            </button>

            {/* Mobile Hamburger toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle mobile menu"
              className="lg:hidden p-2 text-[#0A2540] hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-3 pt-3 border-t border-[#E5EAF0] pb-4 px-2 space-y-2 bg-white animate-in slide-in-from-top-2">
            <div className="grid grid-cols-2 gap-2 pb-2">
              <button
                onClick={() => {
                  onOpenApply();
                  setMobileMenuOpen(false);
                }}
                className="w-full bg-[#00A8B5] text-white font-semibold py-2.5 rounded-lg text-sm text-center"
              >
                Apply for Admission
              </button>
              <button
                onClick={() => {
                  onOpenPortal('applicant');
                  setMobileMenuOpen(false);
                }}
                className="w-full bg-[#0A2540] text-white font-semibold py-2.5 rounded-lg text-sm text-center"
              >
                Applicant Portal
              </button>
            </div>

            <div className="space-y-1">
              {navItems.map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    item.action();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full text-left px-3 py-2 text-sm font-medium text-[#172B4D] hover:bg-slate-100 rounded-md"
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="border-t border-slate-100 pt-3 space-y-1 text-xs text-slate-600">
              <div className="font-semibold text-slate-800 px-3 pb-1">Campus Portals</div>
              <button
                onClick={() => {
                  onOpenPortal('student');
                  setMobileMenuOpen(false);
                }}
                className="w-full text-left px-3 py-1.5 hover:text-[#00A8B5] flex items-center justify-between"
              >
                <span>Student Portal</span>
                <ExternalLink className="w-3 h-3 text-slate-400" />
              </button>
              <button
                onClick={() => {
                  onOpenPortal('clinical_instructor');
                  setMobileMenuOpen(false);
                }}
                className="w-full text-left px-3 py-1.5 hover:text-[#00A8B5] flex items-center justify-between"
              >
                <span>Clinical Instructor Portal</span>
                <ExternalLink className="w-3 h-3 text-slate-400" />
              </button>
              <button
                onClick={() => {
                  onOpenPortal('admin');
                  setMobileMenuOpen(false);
                }}
                className="w-full text-left px-3 py-1.5 hover:text-[#00A8B5] flex items-center justify-between text-teal-700 font-semibold"
              >
                <span>Admin & CMS Dashboard</span>
                <ExternalLink className="w-3 h-3 text-teal-600" />
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
