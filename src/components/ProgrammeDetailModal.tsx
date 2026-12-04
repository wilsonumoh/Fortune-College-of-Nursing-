import React from 'react';
import {
  X,
  Clock,
  Award,
  CheckCircle2,
  Stethoscope,
  BookOpen,
  ArrowRight,
  GraduationCap,
  Briefcase,
  FileCheck,
  FileText,
} from 'lucide-react';
import { Programme } from '../types';

interface ProgrammeDetailModalProps {
  programme: Programme | null;
  onClose: () => void;
  onApplyForProgramme: (programme: Programme) => void;
}

export const ProgrammeDetailModal: React.FC<ProgrammeDetailModalProps> = ({
  programme,
  onClose,
  onApplyForProgramme,
}) => {
  if (!programme) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-4xl rounded-2xl shadow-2xl border border-[#E5EAF0] overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header Bar */}
        <div className="bg-[#0A2540] text-white p-5 sm:p-8 relative">
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="absolute top-4 right-4 sm:top-5 sm:right-5 text-slate-300 hover:text-white p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs text-[#00A8B5] font-semibold uppercase tracking-wider mb-2 pr-12">
            <span>{programme.department}</span>
            <span>•</span>
            <span>{programme.category} Track</span>
          </div>

          <h2 className="text-xl sm:text-3xl font-extrabold text-white tracking-tight pr-10">
            {programme.name}
          </h2>

          <div className="flex flex-wrap items-center gap-4 sm:gap-6 mt-4 pt-4 border-t border-white/15 text-xs text-slate-200">
            <div className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-[#00A8B5]" />
              <span><strong>Duration:</strong> {programme.duration}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Stethoscope className="w-4 h-4 text-[#00A8B5]" />
              <span><strong>Clinical Hours:</strong> {programme.clinicalHours}+ Direct Hours</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Award className="w-4 h-4 text-[#00A8B5]" />
              <span><strong>Certification:</strong> {programme.certification}</span>
            </div>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-5 sm:p-8 overflow-y-auto space-y-6 sm:space-y-8 text-sm text-[#172B4D]">
          
          {/* Overview */}
          <div>
            <h3 className="text-base font-bold text-[#0A2540] flex items-center gap-2 mb-2">
              <BookOpen className="w-4 h-4 text-[#00A8B5]" />
              Programme Overview
            </h3>
            <p className="text-[#667085] leading-relaxed text-sm sm:text-base">
              {programme.description}
            </p>
          </div>

          {/* Grid: Entry Requirements & Learning Outcomes */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Entry Requirements */}
            <div className="bg-slate-50 p-5 rounded-xl border border-[#E5EAF0]">
              <h4 className="font-bold text-[#0A2540] flex items-center gap-2 mb-3">
                <FileCheck className="w-4 h-4 text-[#00A8B5]" />
                Admission & Entry Requirements
              </h4>
              <ul className="space-y-2.5 text-xs sm:text-sm text-[#667085]">
                {programme.entryRequirements.map((req, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#00A8B5] shrink-0 mt-0.5" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Learning Outcomes */}
            <div className="bg-teal-50/50 p-5 rounded-xl border border-teal-100">
              <h4 className="font-bold text-[#0A2540] flex items-center gap-2 mb-3">
                <Award className="w-4 h-4 text-[#00A8B5]" />
                Key Competencies & Learning Outcomes
              </h4>
              <ul className="space-y-2.5 text-xs sm:text-sm text-[#667085]">
                {programme.learningOutcomes.map((outcome, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00A8B5] shrink-0 mt-2" />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>

          {/* Curriculum Structure */}
          <div>
            <h4 className="font-bold text-[#0A2540] flex items-center gap-2 mb-3">
              <FileText className="w-4 h-4 text-[#00A8B5]" />
              Curriculum & Practical Rotations Breakdown
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {programme.curriculumOverview.map((item, idx) => (
                <div key={idx} className="p-3.5 rounded-lg border border-[#E5EAF0] bg-white">
                  <div className="text-xs font-semibold text-[#00A8B5] mb-1">Module {idx + 1}</div>
                  <div className="text-xs text-[#172B4D] font-medium">{item}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Career Pathways */}
          <div>
            <h4 className="font-bold text-[#0A2540] flex items-center gap-2 mb-3">
              <Briefcase className="w-4 h-4 text-[#00A8B5]" />
              Career Pathways & Professional Placement
            </h4>
            <div className="flex flex-wrap gap-2">
              {programme.careerPathways.map((career, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1.5 rounded-md bg-slate-100 border border-slate-200 text-xs font-medium text-[#172B4D]"
                >
                  {career}
                </span>
              ))}
            </div>
          </div>

        </div>

        {/* Footer Actions */}
        <div className="bg-slate-50 border-t border-[#E5EAF0] p-4 sm:p-6 flex flex-wrap items-center justify-between gap-3 sm:gap-4">
          <div className="text-xs text-[#667085] break-all sm:break-normal">
            Need advice? Contact Admissions: <a href="mailto:admissions@fortunecollege.edu" className="text-[#00A8B5] font-semibold hover:underline">admissions@fortunecollege.edu</a>
          </div>
          <div className="flex flex-wrap items-center gap-2 sm:gap-3 w-full sm:w-auto justify-end">
            <button
              onClick={onClose}
              className="px-4 py-2.5 rounded-lg border border-[#E5EAF0] text-sm font-semibold text-[#172B4D] hover:bg-white cursor-pointer"
            >
              Close
            </button>
            <button
              onClick={() => {
                onClose();
                onApplyForProgramme(programme);
              }}
              className="bg-[#00A8B5] hover:bg-[#00929e] text-white font-semibold px-5 py-2.5 rounded-lg shadow-sm hover:shadow-md transition-all flex items-center gap-2 cursor-pointer text-sm"
            >
              <span>Apply for this Programme</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
