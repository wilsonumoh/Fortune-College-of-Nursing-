import React, { useState } from 'react';
import {
  MapPin,
  Phone,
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
  Lock,
  LayoutDashboard,
  KeyRound,
  Mail,
} from 'lucide-react';
import { InstitutionSettings, User, UserRole } from '../types';
import { SELF_SIGNUP_ROLES } from './AuthModal';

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
  onOpenAuth?: () => void;
  onSignOut?: () => void;
  onOpenPasswordSettings?: () => void;
}

const PORTAL_GROUPS: Array<{
  heading: string;
  items: Array<{
    role: Exclude<UserRole, 'public'>;
    label: string;
    detail: string;
  }>;
}> = [
  {
    heading: 'Students, Applicants & Family',
    items: [
      { role: 'applicant', label: 'Applicant Tracking Portal', detail: 'Status & Docs' },
      { role: 'student', label: 'Student Academic Portal', detail: 'Courses & Logbook' },
      { role: 'parent', label: 'Parent & Guardian Portal', detail: 'Ward Progress' },
    ],
  },
  {
    heading: 'Faculty & Clinical Preceptors',
    items: [
      { role: 'clinical_instructor', label: 'Clinical Instructor Portal', detail: 'OSCE & Wards' },
      { role: 'lecturer', label: 'Faculty & Lecturer Portal', detail: 'Courses & CA' },
      { role: 'examination_officer', label: 'Examination Board', detail: 'Senate Moderation' },
    ],
  },
  {
    heading: 'Administration & Bursary',
    items: [
      { role: 'admissions_officer', label: 'Admissions Directorate', detail: 'Screening & Offers' },
      { role: 'finance_officer', label: 'Bursary & Tuition Portal', detail: 'Receipts & Fees' },
      { role: 'librarian', label: 'Medical Librarian Portal', detail: 'Holdings & Loans' },
      { role: 'student_affairs', label: 'Student Affairs & Housing', detail: 'Hostel Beds' },
    ],
  },
  {
    heading: 'Alumni & Executive Governance',
    items: [
      { role: 'alumni', label: 'Alumni Global Network', detail: 'Transcripts' },
      { role: 'admin', label: 'Provost & Central CMS', detail: 'Institutional CMS' },
    ],
  },
];

export const Header: React.FC<HeaderProps> = ({
  settings,
  currentUser,
  onOpenApply,
  onOpenSearch,
  onOpenPortal,
  onSwitchUser,
  activeView,
  setActiveView,
  onOpenAuth,
  onSignOut,
  onOpenPasswordSettings,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [portalDropdownOpen, setPortalDropdownOpen] = useState(false);

  const isAuthenticatedUser =
    currentUser.role !== 'public' &&
    Boolean(currentUser.isCloudAuthenticated || currentUser.isLocalAuthenticated);

  const canDirectlyAccessPortal = (role: Exclude<UserRole, 'public'>) =>
    isAuthenticatedUser && (currentUser.role === role || currentUser.role === 'admin');

  const navigateTo = (view: string) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  const navItems = [
    { label: 'Home', view: 'home' },
    { label: 'About', view: 'about' },
    { label: 'Programmes', view: 'programmes' },
    { label: 'Clinical Training', view: 'clinical-training' },
    { label: 'Admissions', view: 'admissions' },
    { label: 'Faculty', view: 'faculty' },
    { label: 'News & Events', view: 'news-events' },
    { label: 'Campus Life', view: 'campus-life' },
    { label: 'Library', view: 'library' },
    { label: 'Contact', view: 'contact' },
  ];

  return (
    <header className="w-full z-40 sticky top-0 shadow-xs">
      {/* 1. TOP INFORMATION BAR (Dark Navy #0A2540) */}
      <div className="bg-[#0A2540] text-slate-200 text-xs py-2 px-3 sm:px-4 border-b border-[#0A2540]/80">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
          {/* Left Contact & Hours */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1 min-w-0">
            <span className="flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors min-w-0">
              <MapPin className="w-3.5 h-3.5 text-[#00A8B5] shrink-0" />
              <span className="truncate max-w-[210px] sm:max-w-none">{settings.address}</span>
            </span>
            <a
              href={`tel:${settings.phone}`}
              className="hidden sm:flex items-center gap-1.5 text-slate-300 hover:text-[#00A8B5] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#00A8B5] shrink-0" />
              <span>{settings.phone}</span>
            </a>
            <a
              href={`https://wa.me/${(settings.whatsappNumber || settings.phone || '2348034593220').replace(/\D/g, '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden lg:flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 font-medium transition-colors"
              title="Official Admissions WhatsApp line"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span>WhatsApp: {settings.whatsappNumber || settings.phone}</span>
            </a>
            <span className="hidden xl:flex items-center gap-1.5 text-slate-400">
              <Clock className="w-3.5 h-3.5 text-[#00A8B5] shrink-0" />
              <span>{settings.officeHours}</span>
            </span>
          </div>

          {/* Right Status & Authenticated Session Controls */}
          <div className="flex items-center gap-2 sm:gap-3 ml-auto shrink-0">
            {isAuthenticatedUser ? (
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                <button
                  onClick={() => onOpenPortal(currentUser.role)}
                  className="text-[11px] bg-[#00A8B5]/20 hover:bg-[#00A8B5]/30 text-[#00A8B5] px-2.5 py-0.5 rounded border border-[#00A8B5]/30 flex items-center gap-1 font-semibold transition-colors cursor-pointer"
                  title="Open your active portal dashboard"
                >
                  <ShieldCheck className="w-3 h-3" />
                  <span>{currentUser.role.replace('_', ' ').toUpperCase()}</span>
                </button>
                <span className="text-white font-medium text-xs hidden sm:inline">
                  {currentUser.name}
                </span>
                {onOpenPasswordSettings && (
                  <button
                    onClick={onOpenPasswordSettings}
                    title="Manage your account password"
                    className="text-[11px] bg-white/10 hover:bg-white/20 text-slate-200 hover:text-white px-2 py-0.5 rounded flex items-center gap-1 font-medium transition-colors cursor-pointer"
                  >
                    <KeyRound className="w-3 h-3 text-[#00A8B5]" />
                    <span className="hidden md:inline">Password</span>
                  </button>
                )}
                <button
                  onClick={() => {
                    if (onSignOut) {
                      onSignOut();
                    } else {
                      onSwitchUser({
                        id: 'usr-public',
                        name: 'Prospective Visitor',
                        email: '',
                        role: 'public',
                      });
                    }
                  }}
                  title="Sign Out"
                  className="text-slate-400 hover:text-rose-300 p-1 transition-colors cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                {settings.admissionsOpen !== false ? (
                  <span className="hidden sm:flex items-center gap-1.5 text-[#00A8B5] text-[11px] font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00A8B5]" />
                    <span>2026/2027 Admissions Open</span>
                  </span>
                ) : (
                  <span className="hidden sm:flex items-center gap-1.5 text-amber-300 text-[11px] font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                    <span>Admissions Currently Closed</span>
                  </span>
                )}
                {onOpenAuth && (
                  <button
                    onClick={onOpenAuth}
                    className="hidden lg:inline-flex text-[11px] bg-white/10 hover:bg-[#00A8B5] text-white px-2.5 py-1 rounded font-semibold transition-colors cursor-pointer"
                  >
                    Login / Sign Up
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 2. MAIN NAVIGATION (Sticky White Surface) */}
      <nav className="bg-white border-b border-[#E5EAF0] px-3 sm:px-4 py-2.5 sm:py-3">
        <div className="max-w-7xl mx-auto">
          {/* Top Row: Logo & School Name + Navigation (Desktop) + Menu Icon (Mobile/Tablet) */}
          <div className="flex items-center justify-between gap-2">
            {/* Logo & School Name */}
            <button
              onClick={() => navigateTo('home')}
              className="flex items-center gap-2 sm:gap-3 text-left group cursor-pointer focus:outline-hidden min-w-0 flex-1 lg:flex-initial"
            >
              {settings.logoUrl ? (
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-white p-1 border border-slate-200 shadow-xs flex items-center justify-center shrink-0 overflow-hidden group-hover:border-[#00A8B5] transition-colors">
                  <img
                    src={settings.logoUrl}
                    alt={settings.name}
                    className="w-full h-full object-contain"
                    onError={(e) => {
                      const target = e.currentTarget;
                      target.style.display = 'none';
                    }}
                  />
                </div>
              ) : (
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-[#0A2540] flex items-center justify-center text-white shadow-xs group-hover:bg-[#00A8B5] transition-colors relative shrink-0">
                  <GraduationCap className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-[#00A8B5] flex items-center justify-center text-white border border-white">
                    <Stethoscope className="w-2.5 h-2.5" />
                  </div>
                </div>
              )}
              <div className="min-w-0">
                <span className="block font-bold text-sm sm:text-base md:text-lg tracking-tight text-[#0A2540] leading-tight">
                  {settings.name}
                </span>
                <span className="block text-[10px] sm:text-[11px] font-medium text-[#667085] tracking-wide uppercase truncate">
                  Nursing &amp; Healthcare Sciences
                </span>
              </div>
            </button>

            {/* Desktop Nav Items */}
            <div className="hidden xl:flex items-center gap-1">
              {navItems.map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => navigateTo(item.view)}
                  className={`px-2.5 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                    activeView === item.view
                      ? 'text-[#00A8B5] bg-teal-50/80 font-bold'
                      : 'text-[#172B4D] hover:text-[#00A8B5] hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Laptop/Compact Desktop Nav */}
            <div className="hidden lg:flex xl:hidden items-center gap-0.5 shrink-0">
              {navItems.slice(0, 6).map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => navigateTo(item.view)}
                  className={`px-1.5 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    activeView === item.view
                      ? 'text-[#00A8B5] bg-teal-50/80 font-bold'
                      : 'text-[#172B4D] hover:text-[#00A8B5] hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Desktop Action Buttons */}
            <div className="hidden lg:flex items-center gap-2.5 shrink-0">
              {/* Search Button */}
              <button
                onClick={onOpenSearch}
                aria-label="Search college catalogue and resources"
                className="p-2 text-[#667085] hover:text-[#0A2540] hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
              >
                <Search className="w-5 h-5" />
              </button>

              {/* Portal Launcher / Role-Aware Login & Sign-Up Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setPortalDropdownOpen(!portalDropdownOpen)}
                  className="flex items-center gap-1.5 text-sm font-semibold text-[#0A2540] bg-slate-100 hover:bg-slate-200/80 px-3 py-2 rounded-lg border border-[#E5EAF0] transition-colors cursor-pointer"
                >
                  <UserIcon className="w-4 h-4 text-[#00A8B5]" />
                  <span>Portals</span>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
                </button>

                {portalDropdownOpen && (
                  <div
                    className="absolute right-0 mt-2 w-[min(calc(100vw-2rem),20rem)] sm:w-80 bg-white rounded-xl shadow-2xl border border-[#E5EAF0] py-2 z-50 animate-in fade-in slide-in-from-top-2 max-h-[85vh] overflow-y-auto"
                    onMouseLeave={() => setPortalDropdownOpen(false)}
                  >
                    {/* Top Dropdown Status Header */}
                    <div className="px-3.5 py-2 border-b border-slate-100 bg-[#0A2540] text-white -mt-2 rounded-t-xl">
                      {isAuthenticatedUser ? (
                        <div className="flex items-center justify-between gap-2">
                          <div className="min-w-0">
                            <div className="text-[10px] font-bold uppercase tracking-wider text-[#00A8B5]">
                              Authenticated Session
                            </div>
                            <div className="text-xs font-bold truncate">{currentUser.name}</div>
                          </div>
                          <div className="flex items-center gap-1.5 shrink-0">
                            {onOpenPasswordSettings && (
                              <button
                                onClick={() => {
                                  onOpenPasswordSettings();
                                  setPortalDropdownOpen(false);
                                }}
                                title="Change Password"
                                className="p-1.5 rounded-md bg-white/10 hover:bg-white/20 text-white cursor-pointer"
                              >
                                <KeyRound className="w-3.5 h-3.5 text-[#00A8B5]" />
                              </button>
                            )}
                            <button
                              onClick={() => {
                                if (onOpenAuth) {
                                  onOpenAuth();
                                } else {
                                  onOpenPortal(currentUser.role);
                                }
                                setPortalDropdownOpen(false);
                              }}
                              className="px-2.5 py-1 rounded-md bg-[#00A8B5] hover:bg-[#00929e] text-white text-[11px] font-bold flex items-center gap-1 cursor-pointer"
                            >
                              <LayoutDashboard className="w-3 h-3" />
                              <span>My Dashboard</span>
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="flex items-center justify-between gap-2">
                          <div className="min-w-0">
                            <div className="text-[10px] font-bold uppercase tracking-wider text-[#00A8B5]">
                              Role-Based Portal Access
                            </div>
                            <div className="text-[11px] text-slate-300 mt-0.5">
                              Select a portal or sign in below
                            </div>
                          </div>
                          <button
                            onClick={() => {
                              if (onOpenAuth) {
                                onOpenAuth();
                              } else {
                                onOpenPortal();
                              }
                              setPortalDropdownOpen(false);
                            }}
                            className="px-2.5 py-1 rounded-md bg-[#00A8B5] hover:bg-[#00929e] text-white text-[11px] font-bold flex items-center gap-1 cursor-pointer shrink-0"
                          >
                            <LayoutDashboard className="w-3 h-3" />
                            <span>My Dashboard</span>
                          </button>
                        </div>
                      )}
                    </div>

                    {PORTAL_GROUPS.map((group, gIdx) => (
                      <div key={group.heading}>
                        <div
                          className={`px-3.5 py-1.5 bg-slate-50 text-[10px] font-bold uppercase tracking-wider text-slate-500 ${
                            gIdx > 0 ? 'mt-1 border-t border-slate-100' : ''
                          }`}
                        >
                          {group.heading}
                        </div>
                        {group.items.map((item) => {
                          const hasDirectAccess = canDirectlyAccessPortal(item.role);
                          const supportsSelfSignup = SELF_SIGNUP_ROLES.includes(item.role);

                          return (
                            <button
                              key={item.role}
                              onClick={() => {
                                onOpenPortal(item.role);
                                setPortalDropdownOpen(false);
                              }}
                              className={`w-full text-left px-3.5 py-2 text-xs hover:bg-teal-50/80 transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                                item.role === 'admin'
                                  ? 'font-bold text-[#0A2540] border-t border-slate-100'
                                  : 'text-[#172B4D]'
                              }`}
                            >
                              <div className="min-w-0">
                                <div className="font-semibold text-[#0A2540] truncate">
                                  {item.label}
                                </div>
                                <div className="text-[10px] text-slate-500 truncate">
                                  {item.detail}
                                </div>
                              </div>

                              {hasDirectAccess ? (
                                <span className="shrink-0 text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded">
                                  Open
                                </span>
                              ) : supportsSelfSignup ? (
                                <span className="shrink-0 text-[10px] font-semibold text-[#00A8B5] bg-teal-50 border border-teal-200/80 px-2 py-0.5 rounded">
                                  Login / Sign Up
                                </span>
                              ) : (
                                <span className="shrink-0 text-[10px] font-semibold text-slate-600 bg-slate-100 border border-slate-200 px-2 py-0.5 rounded flex items-center gap-1">
                                  <Lock className="w-2.5 h-2.5 text-slate-500" />
                                  <span>Staff Login</span>
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Bold Red EMAIL Webmail Login Button */}
              <a
                href="https://premium329.web-hosting.com:2096/"
                target="_blank"
                rel="noopener noreferrer"
                title="Open Institutional Email Login"
                className="bg-red-600 hover:bg-red-700 active:scale-[0.98] text-white font-bold text-sm px-4 py-2.5 rounded-lg shadow-sm hover:shadow-md transition-all flex items-center gap-1.5 tracking-wide shrink-0"
              >
                <Mail className="w-4 h-4 shrink-0" />
                <span>EMAIL</span>
              </a>

              {/* Prominent Teal Apply Now Button */}
              <button
                onClick={onOpenApply}
                className="bg-[#00A8B5] hover:bg-[#00929e] active:scale-[0.98] text-white font-semibold text-sm px-5 py-2.5 rounded-lg shadow-sm hover:shadow-md transition-all flex items-center gap-1.5 cursor-pointer shrink-0"
              >
                <span>Apply Now</span>
                <Sparkles className="w-3.5 h-3.5 text-teal-100" />
              </button>
            </div>

            {/* Mobile & Tablet Top-Right Controls: Search + Dropdown Menu Toggle Icon */}
            <div className="flex lg:hidden items-center gap-1 shrink-0">
              <button
                onClick={onOpenSearch}
                aria-label="Search college catalogue and resources"
                className="p-2 text-[#667085] hover:text-[#0A2540] hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
              >
                <Search className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle navigation menu"
                className="p-2 text-[#0A2540] hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Second Row (Mobile & Tablet): EMAIL, Apply Now, and Login */}
          <div className="lg:hidden mt-2.5 pt-2.5 border-t border-slate-100 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 sm:gap-2 flex-1 min-w-0">
              <a
                href="https://premium329.web-hosting.com:2096/"
                target="_blank"
                rel="noopener noreferrer"
                title="Open Institutional Email Login"
                className="flex-1 sm:flex-initial bg-red-600 hover:bg-red-700 active:scale-[0.98] text-white font-bold text-xs sm:text-sm px-2 sm:px-4 py-2 rounded-lg shadow-sm hover:shadow-md transition-all flex items-center justify-center gap-1 sm:gap-1.5 tracking-wide whitespace-nowrap"
              >
                <Mail className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                <span>EMAIL</span>
              </a>

              <button
                onClick={onOpenApply}
                className="flex-1 sm:flex-initial bg-[#00A8B5] hover:bg-[#00929e] active:scale-[0.98] text-white font-semibold text-xs sm:text-sm px-2 sm:px-4 py-2 rounded-lg shadow-sm hover:shadow-md transition-all flex items-center justify-center gap-1 sm:gap-1.5 cursor-pointer whitespace-nowrap"
              >
                <span>Apply Now</span>
                <Sparkles className="w-3.5 h-3.5 hidden sm:inline text-teal-100 shrink-0" />
              </button>

              <button
                onClick={() => {
                  if (onOpenAuth) {
                    onOpenAuth();
                  } else {
                    onOpenPortal();
                  }
                }}
                className="flex-1 sm:flex-initial bg-[#0A2540] hover:bg-[#13365c] active:scale-[0.98] text-white font-semibold text-xs sm:text-sm px-2 sm:px-4 py-2 rounded-lg shadow-sm hover:shadow-md transition-all flex items-center justify-center gap-1 sm:gap-1.5 cursor-pointer whitespace-nowrap"
              >
                <UserIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#00A8B5] shrink-0" />
                <span>Login</span>
              </button>
            </div>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold text-[#0A2540] bg-slate-100 hover:bg-slate-200/80 px-3 py-2 rounded-lg border border-[#E5EAF0] transition-colors cursor-pointer shrink-0"
            >
              <LayoutDashboard className="w-3.5 h-3.5 text-[#00A8B5]" />
              <span>Portals</span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-3 pt-3 border-t border-[#E5EAF0] pb-4 px-2 space-y-2 bg-white animate-in slide-in-from-top-2 max-h-[80vh] overflow-y-auto">
            <div className="grid grid-cols-2 gap-2 pb-2">
              <button
                onClick={() => {
                  onOpenApply();
                  setMobileMenuOpen(false);
                }}
                className="w-full bg-[#00A8B5] text-white font-semibold py-2.5 rounded-lg text-xs text-center cursor-pointer"
              >
                Apply for Admission
              </button>
              <button
                onClick={() => {
                  if (onOpenAuth) {
                    onOpenAuth();
                  } else {
                    onOpenPortal();
                  }
                  setMobileMenuOpen(false);
                }}
                className="w-full bg-[#0A2540] text-white font-semibold py-2.5 rounded-lg text-xs text-center flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <LayoutDashboard className="w-3.5 h-3.5 text-[#00A8B5]" />
                <span>My Dashboard</span>
              </button>
              <a
                href="https://premium329.web-hosting.com:2096/"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="col-span-2 w-full bg-red-600 hover:bg-red-700 text-white font-bold py-2.5 rounded-lg text-xs text-center flex items-center justify-center gap-1.5 tracking-wide"
              >
                <Mail className="w-4 h-4" />
                <span>EMAIL LOGIN</span>
              </a>
            </div>
            {isAuthenticatedUser && onOpenPasswordSettings && (
              <button
                onClick={() => {
                  onOpenPasswordSettings();
                  setMobileMenuOpen(false);
                }}
                className="w-full px-3 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-[#0A2540] font-semibold text-xs flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <KeyRound className="w-3.5 h-3.5 text-[#00A8B5]" />
                <span>Manage My Password</span>
              </button>
            )}

            <div className="space-y-1">
              {navItems.map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => navigateTo(item.view)}
                  className={`w-full text-left px-3 py-2 text-xs font-semibold rounded-md ${
                    activeView === item.view
                      ? 'bg-teal-50 text-[#00A8B5] font-bold'
                      : 'text-[#172B4D] hover:bg-slate-100'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="border-t border-slate-100 pt-3 space-y-1 text-xs text-slate-600">
              <div className="font-semibold text-slate-800 px-3 pb-1">
                Institutional Portals (Login / Sign Up)
              </div>
              {PORTAL_GROUPS.flatMap((g) => g.items).map((p) => {
                const hasDirectAccess = canDirectlyAccessPortal(p.role);
                const supportsSelfSignup = SELF_SIGNUP_ROLES.includes(p.role);
                return (
                  <button
                    key={p.role}
                    onClick={() => {
                      onOpenPortal(p.role);
                      setMobileMenuOpen(false);
                    }}
                    className="w-full text-left px-3 py-2 hover:bg-slate-50 hover:text-[#00A8B5] rounded-md flex items-center justify-between gap-2 cursor-pointer"
                  >
                    <span className="font-medium text-[#0A2540]">{p.label}</span>
                    <span className="text-[10px] font-semibold text-slate-500">
                      {hasDirectAccess
                        ? 'Open Dashboard'
                        : supportsSelfSignup
                        ? 'Login / Sign Up'
                        : 'Staff Login'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
