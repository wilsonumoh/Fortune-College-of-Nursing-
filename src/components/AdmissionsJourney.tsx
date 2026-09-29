import React from 'react';
import {
  Compass,
  FileCheck,
  Edit3,
  UploadCloud,
  UserCheck,
  Award,
  CheckCircle,
  ClipboardList,
  ArrowRight,
  Sparkles,
} from 'lucide-react';

interface AdmissionsJourneyProps {
  onStartApplication: () => void;
}

export const AdmissionsJourney: React.FC<AdmissionsJourneyProps> = ({ onStartApplication }) => {
  const steps = [
    {
      step: '01',
      title: 'Explore Programmes',
      desc: 'Browse our accredited B.N.Sc., RN Diploma, and Specialized Post-Basic tracks.',
      icon: <Compass className="w-5 h-5 text-[#00A8B5]" />,
    },
    {
      step: '02',
      title: 'Check Requirements',
      desc: 'Verify high school credits in biological sciences or active RN licensure.',
      icon: <FileCheck className="w-5 h-5 text-[#00A8B5]" />,
    },
    {
      step: '03',
      title: 'Apply Online',
      desc: 'Complete the standardized digital application form in under 15 minutes.',
      icon: <Edit3 className="w-5 h-5 text-[#00A8B5]" />,
    },
    {
      step: '04',
      title: 'Upload Documents',
      desc: 'Submit official transcripts, identification, and medical clearance certificates.',
      icon: <UploadCloud className="w-5 h-5 text-[#00A8B5]" />,
    },
    {
      step: '05',
      title: 'Screening & Interview',
      desc: 'Attend the collegiate oral aptitude evaluation and vocation assessment.',
      icon: <UserCheck className="w-5 h-5 text-[#00A8B5]" />,
    },
    {
      step: '06',
      title: 'Admission Decision',
      desc: 'Receive your formal electronic letter of provisional admission.',
      icon: <Award className="w-5 h-5 text-[#00A8B5]" />,
    },
    {
      step: '07',
      title: 'Accept Admission',
      desc: 'Accept your provisional admission through the applicant portal securely.',
      icon: <CheckCircle className="w-5 h-5 text-[#00A8B5]" />,
    },
    {
      step: '08',
      title: 'Complete Registration',
      desc: 'Register semester courses, access clinical uniforms, and receive student ID.',
      icon: <ClipboardList className="w-5 h-5 text-[#00A8B5]" />,
    },
  ];

  return (
    <section id="admissions" className="py-16 sm:py-24 bg-[#F5F8FA] border-b border-[#E5EAF0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="text-xs font-bold text-[#00A8B5] uppercase tracking-wider mb-2">
            Clear, Transparent Admissions
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0A2540] tracking-tight">
            Your Journey to Nursing Education Starts Here
          </h2>
          <p className="text-sm sm:text-base text-[#667085] mt-2">
            Follow our 8-step guided pathway from application submission to matriculation into the nursing profession.
          </p>
        </div>

        {/* 8-Step Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((item, idx) => (
            <div
              key={idx}
              className="bg-white p-5 rounded-2xl border border-[#E5EAF0] shadow-2xs hover:shadow-md transition-shadow relative overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 rounded-xl bg-teal-50 flex items-center justify-center">
                    {item.icon}
                  </div>
                  <span className="text-xl font-black text-slate-300 font-mono">{item.step}</span>
                </div>
                <h3 className="text-sm font-bold text-[#0A2540]">{item.title}</h3>
                <p className="text-xs text-[#667085] mt-1.5 leading-relaxed">{item.desc}</p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center text-[11px] font-semibold text-[#00A8B5]">
                <span>Phase {Math.ceil((idx + 1) / 2)} Milestone</span>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <button
            onClick={onStartApplication}
            className="inline-flex items-center gap-2 bg-[#00A8B5] hover:bg-[#00929e] active:scale-95 text-white font-bold text-sm sm:text-base px-8 py-3.5 rounded-lg shadow-sm hover:shadow-md transition-all cursor-pointer"
          >
            <span>Start Your Application</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <div className="text-xs text-[#667085] mt-3">
            Priority admissions review currently active for 2026/2027 academic session.
          </div>
        </div>

      </div>
    </section>
  );
};
