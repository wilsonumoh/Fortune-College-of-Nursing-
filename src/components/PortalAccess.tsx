import React, { useState } from 'react';
import {
  FileText,
  GraduationCap,
  Briefcase,
  Stethoscope,
  ArrowRight,
  ShieldCheck,
  Users,
  BookOpen,
  DollarSign,
  Home,
  Award,
  HeartHandshake,
  Lock,
  UserPlus,
} from 'lucide-react';
import { User, UserRole } from '../types';
import { SELF_SIGNUP_ROLES } from './AuthModal';
import { useSiteCards, findSiteCard } from '../lib/useSiteCards';

interface PortalAccessProps {
  onSelectPortal: (portalType: string) => void;
  currentUser: User;
}

export const PortalAccess: React.FC<PortalAccessProps> = ({ onSelectPortal, currentUser }) => {
  const [activeCategory, setActiveCategory] = useState<'all' | 'students' | 'faculty' | 'admin' | 'community'>('all');

  const isAuthenticatedUser =
    currentUser.role !== 'public' &&
    Boolean(currentUser.isCloudAuthenticated || currentUser.isLocalAuthenticated);

  const allPortals: Array<{
    id: Exclude<UserRole, 'public'>;
    category: 'students' | 'faculty' | 'admin' | 'community';
    title: string;
    desc: string;
    icon: React.ReactNode;
    badge: string;
    authPolicy: string;
  }> = [
    // Students & Applicants
    {
      id: 'applicant',
      category: 'students',
      title: 'Applicant Portal',
      desc: 'Track admission status, upload WAEC/high school transcripts, view screening dates, and accept offers.',
      icon: <FileText className="w-5 h-5 text-[#00A8B5]" />,
      badge: 'Prospective Students',
      authPolicy: 'Login or Self-Sign Up',
    },
    {
      id: 'student',
      category: 'students',
      title: 'Student Academic Portal',
      desc: 'Semester course registration, lecture timetables, exam results, clinical logbook entries, and tuition ledger.',
      icon: <GraduationCap className="w-5 h-5 text-[#00A8B5]" />,
      badge: 'Enrolled Undergraduates',
      authPolicy: 'Student Login or Sign Up',
    },
    {
      id: 'parent',
      category: 'students',
      title: 'Parent & Guardian Portal',
      desc: 'Monitor ward academic examination performance, hospital clinical attendance compliance, and tuition balances.',
      icon: <Users className="w-5 h-5 text-[#00A8B5]" />,
      badge: 'Family & Guardians',
      authPolicy: 'Guardian Login or Sign Up',
    },

    // Faculty & Clinical
    {
      id: 'clinical_instructor',
      category: 'faculty',
      title: 'Clinical Instructor Portal',
      desc: 'Hospital ward rotation rosters, verify student bedside clinical procedure logs, and evaluate 10 OSCE competencies.',
      icon: <Stethoscope className="w-5 h-5 text-[#00A8B5]" />,
      badge: 'Clinical Educators',
      authPolicy: 'Institutional Staff Login',
    },
    {
      id: 'lecturer',
      category: 'faculty',
      title: 'Faculty & Lecturer Portal',
      desc: 'Assigned collegiate courses, Continuous Assessment score entry, lecture syllabi, and student mentorship.',
      icon: <BookOpen className="w-5 h-5 text-[#00A8B5]" />,
      badge: 'Academic Lecturers',
      authPolicy: 'Institutional Faculty Login',
    },
    {
      id: 'examination_officer',
      category: 'faculty',
      title: 'Examination Board Portal',
      desc: 'Grade moderation sheets, CGPA audits, Senate sign-offs, official academic transcripts, and licensing clearance.',
      icon: <Award className="w-5 h-5 text-[#00A8B5]" />,
      badge: 'Registrar & Senate',
      authPolicy: 'Senate & Exam Officer Login',
    },

    // Administrative & Services
    {
      id: 'admissions_officer',
      category: 'admin',
      title: 'Admissions Officer Portal',
      desc: 'Screen candidate credentials, manage lead inquiries pipeline, schedule oral interviews, and issue offer letters.',
      icon: <Briefcase className="w-5 h-5 text-[#00A8B5]" />,
      badge: 'Admissions Directorate',
      authPolicy: 'Directorate Staff Login',
    },
    {
      id: 'finance_officer',
      category: 'admin',
      title: 'Bursary & Finance Portal',
      desc: 'Tuition and clinical levy invoices, record bank wire payments, issue official receipts, and financial clearances.',
      icon: <DollarSign className="w-5 h-5 text-[#00A8B5]" />,
      badge: 'Bursary Department',
      authPolicy: 'Bursary Officer Login',
    },
    {
      id: 'librarian',
      category: 'admin',
      title: 'Medical Librarian Portal',
      desc: 'Catalogue holdings management, physical book check-in/out, PubMed and clinical journal database subscriptions.',
      icon: <BookOpen className="w-5 h-5 text-[#00A8B5]" />,
      badge: 'Health Sciences Library',
      authPolicy: 'Library Staff Login',
    },
    {
      id: 'student_affairs',
      category: 'admin',
      title: 'Student Affairs & Housing',
      desc: 'Hostel room bed allocations across residential halls, clinical immunization tracking, and student welfare.',
      icon: <Home className="w-5 h-5 text-[#00A8B5]" />,
      badge: 'Student Services',
      authPolicy: 'Student Affairs Login',
    },
    {
      id: 'admin',
      category: 'admin',
      title: 'Admin & CMS Dashboard',
      desc: 'Centralized institution controls, manage website CMS, hero configuration, stats, and collegiate audit logs.',
      icon: <ShieldCheck className="w-5 h-5 text-[#0A2540]" />,
      badge: 'Executive Provost',
      authPolicy: 'Executive Admin Login',
    },

    // Community
    {
      id: 'alumni',
      category: 'community',
      title: 'Alumni Global Network',
      desc: 'Directory of 3,400+ practicing nurses worldwide, international board transcript verification, and student mentorship.',
      icon: <HeartHandshake className="w-5 h-5 text-[#00A8B5]" />,
      badge: 'Global Graduates',
      authPolicy: 'Alumni Login or Sign Up',
    },
  ];

  const homeCards = useSiteCards('home');
  const sectionHeader = findSiteCard(homeCards, 'home-portals-header', {
    page: 'home',
    section: 'section-header',
    badge: 'Integrated Digital Campus Ecosystem',
    title: 'Role-Based Institutional Portals',
    content:
      'Authenticate with your institutional credentials or register an account for your role to access dedicated campus dashboards.',
  });

  const allPortalsWithCms = allPortals.map((portal) => {
    const cmsCard = findSiteCard(homeCards, `home-portal-${portal.id}`, {
      page: 'home',
      section: 'portal-cards',
      badge: portal.badge,
      title: portal.title,
      subtitle: portal.authPolicy,
      content: portal.desc,
    });
    return {
      ...portal,
      title: cmsCard.title || portal.title,
      desc: cmsCard.content || portal.desc,
      badge: cmsCard.badge || portal.badge,
      authPolicy: cmsCard.subtitle || portal.authPolicy,
    };
  });

  const filteredPortals = allPortalsWithCms.filter(
    (p) => activeCategory === 'all' || p.category === activeCategory
  );

  return (
    <section id="portals" className="py-16 sm:py-24 bg-white border-b border-[#E5EAF0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="text-xs font-bold text-[#00A8B5] uppercase tracking-wider mb-2">
            {sectionHeader.badge || 'Integrated Digital Campus Ecosystem'}
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0A2540] tracking-tight">
            {sectionHeader.title}
          </h2>
          <p className="text-sm sm:text-base text-[#667085] mt-2">
            {sectionHeader.content}
          </p>

          {/* Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
            {[
              { id: 'all', label: `All Portals (${allPortals.length})` },
              { id: 'students', label: 'Students & Applicants' },
              { id: 'faculty', label: 'Faculty & Clinical Preceptors' },
              { id: 'admin', label: 'Administration & Bursary' },
              { id: 'community', label: 'Alumni & Community' },
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id as typeof activeCategory)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-[#00A8B5] text-white shadow-xs'
                    : 'bg-slate-100 text-[#667085] hover:bg-slate-200 hover:text-[#0A2540]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Portal Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredPortals.map((portal) => {
            const hasDirectAccess =
              isAuthenticatedUser &&
              (currentUser.role === portal.id || currentUser.role === 'admin');
            const supportsSelfSignup = SELF_SIGNUP_ROLES.includes(portal.id);

            return (
              <div
                key={portal.id}
                className="bg-[#F5F8FA] rounded-2xl border border-[#E5EAF0] p-6 hover:shadow-lg transition-all duration-300 flex flex-col justify-between group hover:border-[#00A8B5]/50 hover:bg-white"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-white border border-[#E5EAF0] flex items-center justify-center group-hover:scale-105 transition-transform shadow-2xs shrink-0">
                      {portal.icon}
                    </div>
                    <span className="text-[10px] font-semibold text-slate-500 bg-white px-2 py-0.5 rounded border border-slate-200">
                      {portal.badge}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-[#0A2540] group-hover:text-[#00A8B5] transition-colors">
                    {portal.title}
                  </h3>
                  <p className="text-xs text-[#667085] mt-2 leading-relaxed">{portal.desc}</p>

                  <div className="mt-4 p-2.5 rounded-lg bg-white/90 border border-slate-200 text-[11px] flex items-center gap-2">
                    {supportsSelfSignup ? (
                      <UserPlus className="w-3.5 h-3.5 text-[#00A8B5] shrink-0" />
                    ) : (
                      <Lock className="w-3.5 h-3.5 text-[#0A2540] shrink-0" />
                    )}
                    <div className="min-w-0">
                      <span className="font-semibold text-slate-700 block truncate">
                        {hasDirectAccess ? 'Session Authenticated' : portal.authPolicy}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-200">
                  <button
                    onClick={() => onSelectPortal(portal.id)}
                    className="w-full bg-white group-hover:bg-[#00A8B5] text-[#0A2540] group-hover:text-white border border-[#E5EAF0] group-hover:border-transparent py-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-2xs"
                  >
                    <span>
                      {hasDirectAccess
                        ? 'Open Dashboard'
                        : supportsSelfSignup
                        ? 'Login / Sign Up'
                        : 'Sign In to Portal'}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
