import React, { useState } from 'react';
import {
  FileText,
  GraduationCap,
  Briefcase,
  Stethoscope,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Users,
  BookOpen,
  DollarSign,
  Home,
  Award,
  HeartHandshake,
} from 'lucide-react';
import { User } from '../types';

interface PortalAccessProps {
  onSelectPortal: (portalType: string) => void;
  currentUser: User;
}

export const PortalAccess: React.FC<PortalAccessProps> = ({ onSelectPortal, currentUser }) => {
  const [activeCategory, setActiveCategory] = useState<'all' | 'students' | 'faculty' | 'admin' | 'community'>('all');

  const allPortals = [
    // Students & Applicants
    {
      id: 'applicant',
      category: 'students',
      title: 'Applicant Portal',
      desc: 'Track admission status, upload WAEC/high school transcripts, view screening dates, and accept offers.',
      icon: <FileText className="w-5 h-5 text-[#00A8B5]" />,
      actionText: 'Open Applicant Portal',
      badge: 'Prospective Students',
      demoUser: 'David Adebayo (Applicant)',
    },
    {
      id: 'student',
      category: 'students',
      title: 'Student Academic Portal',
      desc: 'Semester course registration, lecture timetables, exam results, clinical logbook entries, and tuition ledger.',
      icon: <GraduationCap className="w-5 h-5 text-[#00A8B5]" />,
      actionText: 'Open Student Portal',
      badge: 'Enrolled Undergraduates',
      demoUser: 'Sarah Jenkins (Year 3 B.N.Sc.)',
    },
    {
      id: 'parent',
      category: 'students',
      title: 'Parent & Guardian Portal',
      desc: 'Monitor ward academic examination performance, hospital clinical attendance compliance, and tuition balances.',
      icon: <Users className="w-5 h-5 text-[#00A8B5]" />,
      actionText: 'Open Parent Portal',
      badge: 'Family & Guardians',
      demoUser: 'Mr. & Mrs. Jenkins (Parents)',
    },

    // Faculty & Clinical
    {
      id: 'clinical_instructor',
      category: 'faculty',
      title: 'Clinical Instructor Portal',
      desc: 'Hospital ward rotation rosters, verify student bedside clinical procedure logs, and evaluate 10 OSCE competencies.',
      icon: <Stethoscope className="w-5 h-5 text-[#00A8B5]" />,
      actionText: 'Open Instructor Portal',
      badge: 'Clinical Educators',
      demoUser: 'Dr. Linda Morris, RN MSN',
    },
    {
      id: 'lecturer',
      category: 'faculty',
      title: 'Faculty & Lecturer Portal',
      desc: 'Assigned collegiate courses, Continuous Assessment score entry, lecture syllabi, and student mentorship.',
      icon: <BookOpen className="w-5 h-5 text-[#00A8B5]" />,
      actionText: 'Open Faculty Portal',
      badge: 'Academic Lecturers',
      demoUser: 'Dr. Raymond Chen, Ph.D.',
    },
    {
      id: 'examination_officer',
      category: 'faculty',
      title: 'Examination Board Portal',
      desc: 'Grade moderation sheets, CGPA audits, Senate sign-offs, official academic transcripts, and licensing clearance.',
      icon: <Award className="w-5 h-5 text-[#00A8B5]" />,
      actionText: 'Open Exam Board',
      badge: 'Registrar & Senate',
      demoUser: 'Dr. Alistair Finch (Registrar)',
    },

    // Administrative & Services
    {
      id: 'admissions_officer',
      category: 'admin',
      title: 'Admissions Officer Portal',
      desc: 'Screen candidate credentials, manage lead inquiries pipeline, schedule oral interviews, and issue offer letters.',
      icon: <Briefcase className="w-5 h-5 text-[#00A8B5]" />,
      actionText: 'Open Admissions Portal',
      badge: 'Admissions Directorate',
      demoUser: 'Mrs. Patricia Davies',
    },
    {
      id: 'finance_officer',
      category: 'admin',
      title: 'Bursary & Finance Portal',
      desc: 'Tuition and clinical levy invoices, record bank wire payments, issue official receipts, and financial clearances.',
      icon: <DollarSign className="w-5 h-5 text-[#00A8B5]" />,
      actionText: 'Open Finance Portal',
      badge: 'Bursary Department',
      demoUser: 'Mr. Marcus Sterling, FCA',
    },
    {
      id: 'librarian',
      category: 'admin',
      title: 'Medical Librarian Portal',
      desc: 'Catalogue holdings management, physical book check-in/out, PubMed and clinical journal database subscriptions.',
      icon: <BookOpen className="w-5 h-5 text-[#00A8B5]" />,
      actionText: 'Open Librarian Portal',
      badge: 'Health Sciences Library',
      demoUser: 'Mrs. Beatrice Vance, MLS',
    },
    {
      id: 'student_affairs',
      category: 'admin',
      title: 'Student Affairs & Housing',
      desc: 'Hostel room bed allocations across residential halls, clinical immunization tracking, and student welfare.',
      icon: <Home className="w-5 h-5 text-[#00A8B5]" />,
      actionText: 'Open Student Affairs',
      badge: 'Student Services',
      demoUser: 'Dr. Felicia Gomez (Dean)',
    },
    {
      id: 'admin',
      category: 'admin',
      title: 'Admin & CMS Dashboard',
      desc: 'Centralized institution controls, manage website CMS, hero configuration, stats, and collegiate audit logs.',
      icon: <ShieldCheck className="w-5 h-5 text-[#0A2540]" />,
      actionText: 'Open Admin Dashboard',
      badge: 'Executive Provost',
      demoUser: 'Prof. Arthur Vance (Provost)',
    },

    // Community
    {
      id: 'alumni',
      category: 'community',
      title: 'Alumni Global Network',
      desc: 'Directory of 3,400+ practicing nurses worldwide, international board transcript verification, and student mentorship.',
      icon: <HeartHandshake className="w-5 h-5 text-[#00A8B5]" />,
      actionText: 'Open Alumni Portal',
      badge: 'Global Graduates',
      demoUser: 'Sister Chioma Okonkwo, RN',
    },
  ];

  const filteredPortals = allPortals.filter(
    (p) => activeCategory === 'all' || p.category === activeCategory
  );

  return (
    <section id="portals" className="py-16 sm:py-24 bg-white border-b border-[#E5EAF0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="text-xs font-bold text-[#00A8B5] uppercase tracking-wider mb-2">
            Integrated Digital Campus Ecosystem
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0A2540] tracking-tight">
            Role-Based Institutional Portals
          </h2>
          <p className="text-sm sm:text-base text-[#667085] mt-2">
            Dedicated digital workspaces tailored for every member of the Fortune College of Nursing community.
          </p>

          {/* Filter Pills */}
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
                onClick={() => setActiveCategory(cat.id as any)}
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
          {filteredPortals.map((portal) => (
            <div
              key={portal.id}
              className="bg-[#F5F8FA] rounded-2xl border border-[#E5EAF0] p-6 hover:shadow-lg transition-all duration-300 flex flex-col justify-between group hover:border-[#00A8B5]/50 hover:bg-white"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-white border border-[#E5EAF0] flex items-center justify-center group-hover:scale-105 transition-transform shadow-2xs">
                    {portal.icon}
                  </div>
                  <span className="text-[10px] font-semibold text-slate-500 bg-white px-2 py-0.5 rounded border border-slate-200">
                    {portal.badge}
                  </span>
                </div>

                <h3 className="text-base font-bold text-[#0A2540] group-hover:text-[#00A8B5] transition-colors">
                  {portal.title}
                </h3>
                <p className="text-xs text-[#667085] mt-2 leading-relaxed">
                  {portal.desc}
                </p>

                <div className="mt-4 p-2 rounded-lg bg-white/80 border border-slate-200 text-[11px] text-slate-600">
                  <span className="font-semibold text-slate-700">Pre-configured Role:</span>
                  <div className="truncate text-teal-800 font-medium">{portal.demoUser}</div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-200">
                <button
                  onClick={() => onSelectPortal(portal.id)}
                  className="w-full bg-white group-hover:bg-[#00A8B5] text-[#0A2540] group-hover:text-white border border-[#E5EAF0] group-hover:border-transparent py-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-2xs"
                >
                  <span>{portal.actionText}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
