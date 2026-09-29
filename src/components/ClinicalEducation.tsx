import React from 'react';
import {
  RotateCcw,
  FlaskConical,
  Cpu,
  BookMarked,
  ShieldCheck,
  UserCheck,
  ArrowRight,
  Hospital,
  HeartHandshake,
} from 'lucide-react';

interface ClinicalEducationProps {
  onOpenClinicalHub: () => void;
}

export const ClinicalEducation: React.FC<ClinicalEducationProps> = ({ onOpenClinicalHub }) => {
  const cards = [
    {
      title: 'Clinical Rotations',
      desc: 'Structured hospital placements across intensive care, maternal units, pediatrics, and surgical theaters.',
      icon: <Hospital className="w-6 h-6 text-[#00A8B5]" />,
      badge: '18 Partner Hospitals',
    },
    {
      title: 'Skills Laboratory',
      desc: 'Master foundational nursing procedures, IV access, catheterization, and sterile dressing in safe environments.',
      icon: <FlaskConical className="w-6 h-6 text-[#00A8B5]" />,
      badge: '24/7 Practice Suites',
    },
    {
      title: 'Simulation Training',
      desc: 'Computerized high-fidelity manikins providing real-time vitals and simulating acute cardiac and obstetric crises.',
      icon: <Cpu className="w-6 h-6 text-[#00A8B5]" />,
      badge: 'Telemetry & Audio Sync',
    },
    {
      title: 'Digital Clinical Logbook',
      desc: 'Students log bedside procedures, case reflections, and hours for direct electronic preceptor verification.',
      icon: <BookMarked className="w-6 h-6 text-[#00A8B5]" />,
      badge: 'Real-Time Tracking',
    },
    {
      title: 'Competency Assessment',
      desc: 'Objective Structured Clinical Examinations (OSCE) and milestone competency sign-offs before licensing.',
      icon: <ShieldCheck className="w-6 h-6 text-[#00A8B5]" />,
      badge: 'OSCE Standardized',
    },
    {
      title: 'Clinical Instructors',
      desc: 'Dedicated preceptors bridging theoretical classroom concepts with acute clinical reality and bedside empathy.',
      icon: <UserCheck className="w-6 h-6 text-[#00A8B5]" />,
      badge: '1:6 Preceptor Ratio',
    },
  ];

  return (
    <section id="clinical-training" className="py-16 sm:py-24 bg-white border-b border-[#E5EAF0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 border border-[#00A8B5]/30 text-[#00A8B5] text-xs font-semibold mb-3">
            <HeartHandshake className="w-4 h-4" />
            <span>Dedicated Clinical Training Engine</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0A2540] tracking-tight">
            Learn. Practice. Demonstrate. Become Competent.
          </h2>
          <p className="text-sm sm:text-base text-[#667085] mt-3 leading-relaxed">
            Nursing is fundamentally an applied clinical science. We combine classroom academic theory with supervised bedside rotations to transform aspiring learners into fearless, patient-centered practitioners.
          </p>
        </div>

        {/* 6 Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {cards.map((card, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-white border border-[#E5EAF0] shadow-xs hover:shadow-lg transition-all duration-300 hover:border-[#00A8B5]/60 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-teal-50 border border-teal-100 flex items-center justify-center group-hover:scale-105 transition-transform">
                    {card.icon}
                  </div>
                  <span className="text-[11px] font-semibold text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-full">
                    {card.badge}
                  </span>
                </div>
                <h3 className="text-base sm:text-lg font-bold text-[#0A2540] group-hover:text-[#00A8B5] transition-colors">
                  {card.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#667085] mt-2 leading-relaxed">
                  {card.desc}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100 flex items-center text-xs font-bold text-[#00A8B5] group-hover:translate-x-1 transition-transform">
                <span>View Training Standard</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1" />
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA Banner */}
        <div className="mt-12 bg-gradient-to-r from-[#0A2540] to-[#123659] text-white rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-md">
          <div>
            <h4 className="text-lg sm:text-xl font-bold tracking-tight">
              Ready to explore our Clinical Training Management System?
            </h4>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-xl">
              Inspect clinical logbook tracking, hospital preceptor allocations, and automated skills competency assessment rubrics.
            </p>
          </div>
          <button
            onClick={onOpenClinicalHub}
            className="bg-[#00A8B5] hover:bg-[#00929e] active:scale-95 text-white font-semibold text-xs sm:text-sm px-6 py-3 rounded-lg shadow-sm transition-all flex items-center gap-2 cursor-pointer shrink-0"
          >
            <span>Explore Clinical Training</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};
