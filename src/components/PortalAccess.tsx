import React from 'react';
import {
  FileText,
  GraduationCap,
  Briefcase,
  Stethoscope,
  ArrowRight,
  ShieldCheck,
  CheckCircle,
  ExternalLink,
} from 'lucide-react';
import { User } from '../types';

interface PortalAccessProps {
  onSelectPortal: (portalType: string) => void;
  currentUser: User;
}

export const PortalAccess: React.FC<PortalAccessProps> = ({ onSelectPortal, currentUser }) => {
  const portals = [
    {
      id: 'applicant',
      title: 'Applicant Portal',
      desc: 'Track admission status, upload required academic transcripts, view screening dates, and accept offers.',
      icon: <FileText className="w-6 h-6 text-[#00A8B5]" />,
      actionText: 'Open Applicant Portal',
      badge: 'Prospective Students',
      demoUser: 'David Adebayo (Applicant)',
    },
    {
      id: 'student',
      title: 'Student Portal',
      desc: 'Semester course registration, lecture timetables, exam results, clinical logbook entries, and tuition ledger.',
      icon: <GraduationCap className="w-6 h-6 text-[#00A8B5]" />,
      actionText: 'Open Student Portal',
      badge: 'Enrolled Undergraduates',
      demoUser: 'Sarah Jenkins (Year 3 B.N.Sc.)',
    },
    {
      id: 'clinical_instructor',
      title: 'Clinical Instructor Portal',
      desc: 'Hospital ward rotation rosters, verify student bedside clinical logs, and evaluate 10 OSCE competencies.',
      icon: <Stethoscope className="w-6 h-6 text-[#00A8B5]" />,
      actionText: 'Open Instructor Portal',
      badge: 'Clinical Educators',
      demoUser: 'Dr. Linda Morris, RN MSN',
    },
    {
      id: 'admin',
      title: 'Admin & CMS Dashboard',
      desc: 'Centralized institution controls, manage website CMS, process lead inquiries, admissions, and student records.',
      icon: <ShieldCheck className="w-6 h-6 text-[#0A2540]" />,
      actionText: 'Open Admin Dashboard',
      badge: 'Institutional Management',
      demoUser: 'Prof. Arthur Vance (Provost)',
    },
  ];

  return (
    <section className="py-16 sm:py-24 bg-white border-b border-[#E5EAF0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="text-xs font-bold text-[#00A8B5] uppercase tracking-wider mb-2">
            Integrated Digital Campus
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0A2540] tracking-tight">
            Access Your Fortune Portal
          </h2>
          <p className="text-sm sm:text-base text-[#667085] mt-2">
            One connected authentication ecosystem powering applicants, students, clinical supervisors, and college leadership.
          </p>
        </div>

        {/* Portal Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {portals.map((portal) => (
            <div
              key={portal.id}
              className="bg-[#F5F8FA] rounded-2xl border border-[#E5EAF0] p-6 hover:shadow-lg transition-all duration-300 flex flex-col justify-between group hover:border-[#00A8B5]/50 hover:bg-white"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-white border border-[#E5EAF0] flex items-center justify-center group-hover:scale-105 transition-transform shadow-2xs">
                    {portal.icon}
                  </div>
                  <span className="text-[10px] font-semibold text-slate-500 bg-white px-2 py-0.5 rounded border border-slate-200">
                    {portal.badge}
                  </span>
                </div>

                <h3 className="text-base sm:text-lg font-bold text-[#0A2540] group-hover:text-[#00A8B5] transition-colors">
                  {portal.title}
                </h3>
                <p className="text-xs text-[#667085] mt-2 leading-relaxed">
                  {portal.desc}
                </p>

                <div className="mt-4 p-2.5 rounded-lg bg-white/70 border border-slate-200 text-[11px] text-slate-600">
                  <span className="font-semibold text-slate-700">Pre-configured Role:</span>
                  <div className="truncate text-teal-800 font-medium">{portal.demoUser}</div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-200">
                <button
                  onClick={() => onSelectPortal(portal.id)}
                  className="w-full bg-white group-hover:bg-[#00A8B5] text-[#0A2540] group-hover:text-white border border-[#E5EAF0] group-hover:border-transparent py-2.5 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-2xs"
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
