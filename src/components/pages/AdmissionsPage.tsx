import React, { useState } from 'react';
import {
  FileCheck,
  Calendar,
  DollarSign,
  HelpCircle,
  GraduationCap,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Download,
  AlertCircle,
} from 'lucide-react';
import { Programme } from '../../types';

interface AdmissionsPageProps {
  programmes: Programme[];
  onOpenApply: () => void;
}

export const AdmissionsPage: React.FC<AdmissionsPageProps> = ({ programmes, onOpenApply }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const steps = [
    { num: '01', title: 'Submit Online Application', desc: 'Complete the student profile, select your target nursing programme, and pay the registration application fee.' },
    { num: '02', title: 'Credential & Transcript Upload', desc: 'Upload certified secondary school results (O/L, High School Diploma), WAEC/NECO/SAT transcripts, and personal statement.' },
    { num: '03', title: 'College Entrance Screening', desc: 'Participate in the computer-based entrance examination covering Biology, Chemistry, Physics, and English Language.' },
    { num: '04', title: 'Oral Interview & Panel Review', desc: 'Shortlisted candidates meet with the Admissions Committee and Clinical Nursing Faculty for holistic suitability evaluation.' },
    { num: '05', title: 'Provisional Admission Offer', desc: 'Successful candidates receive digital admission notification and provisional acceptance documentation via the portal.' },
    { num: '06', title: 'Offer Acceptance & Medical Clearance', desc: 'Confirm your admission acceptance, submit clinical immunization records (Hep B, TB, Tetanus), and pay tuition deposit.' },
  ];

  const tuitionSchedule = [
    { programme: 'Bachelor of Nursing Science (B.N.Sc.)', duration: '4 Years', tuitionPerSession: '$4,200 / ₦3,800,000', clinicalLevy: '$650 / ₦600,000', hostel: 'Optional' },
    { programme: 'Post-Basic Perioperative Nursing', duration: '18 Months', tuitionPerSession: '$3,100 / ₦2,700,000', clinicalLevy: '$550 / ₦500,000', hostel: 'Optional' },
    { programme: 'Basic Midwifery (RM)', duration: '3 Years', tuitionPerSession: '$3,600 / ₦3,200,000', clinicalLevy: '$600 / ₦550,000', hostel: 'Optional' },
    { programme: 'Emergency & Critical Care Diploma', duration: '1 Year', tuitionPerSession: '$2,800 / ₦2,400,000', clinicalLevy: '$500 / ₦450,000', hostel: 'Optional' },
  ];

  const faqs = [
    {
      q: 'What are the minimum academic requirements for undergraduate admission?',
      a: 'Applicants must possess a minimum of five (5) credit passes in English Language, Mathematics, Biology, Chemistry, and Physics in GCE/WAEC/NECO/SSCE or equivalent foreign high school diploma obtained in not more than two sittings.',
    },
    {
      q: 'Is Fortune College of Nursing accredited by the national nursing council?',
      a: 'Yes. Fortune College holds full institutional and collegiate accreditation from the Nursing and Midwifery Council, as well as the National Universities Commission for collegiate nursing science awards.',
    },
    {
      q: 'Are clinical rotations guaranteed for all admitted students?',
      a: 'Yes. Every student is formally allocated clinical rotations across our 18 accredited tertiary hospital partners, with supervised shifts starting from the second year of study.',
    },
    {
      q: 'Can I transfer credits from another collegiate nursing school?',
      a: 'Transfer applications are reviewed on a case-by-case basis. Candidates must present official academic transcripts directly from their previous accredited institution with a minimum CGPA of 3.0.',
    },
    {
      q: 'Are installment payment plans available for tuition?',
      a: 'Yes. The Bursary Department offers a flexible three-installment payment arrangement per academic session for qualified candidates.',
    },
  ];

  return (
    <div className="min-h-screen bg-[#F5F8FA] pb-20">
      {/* Header */}
      <section className="bg-[#0A2540] text-white py-16 sm:py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#00A8B5]/20 text-[#00A8B5] border border-[#00A8B5]/30 mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              Admissions 2026/2027 Academic Session
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
              Begin Your Journey to Nursing Distinction
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
              Applications are now open for the upcoming academic session. Review entry guidelines,
              application schedules, and tuition structures below.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <button
                onClick={onOpenApply}
                className="bg-[#00A8B5] hover:bg-[#00929e] text-white px-6 py-3 rounded-xl text-sm font-bold transition-all shadow-md flex items-center gap-2 cursor-pointer"
              >
                <span>Start Online Application</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 6-Step Admissions Roadmap */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
        <div className="bg-white rounded-2xl p-8 sm:p-10 border border-[#E5EAF0] shadow-md">
          <div className="max-w-2xl mb-8">
            <span className="text-xs font-bold text-[#00A8B5] uppercase tracking-wider">Step-by-Step</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A2540] mt-1">
              Admission Process &amp; Milestones
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {steps.map((s, i) => (
              <div key={i} className="p-6 rounded-xl bg-[#F5F8FA] border border-[#E5EAF0] relative">
                <span className="text-2xl font-black text-[#00A8B5] font-mono">{s.num}</span>
                <h3 className="text-base font-bold text-[#0A2540] mt-2">{s.title}</h3>
                <p className="text-xs sm:text-sm text-[#667085] mt-2 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tuition & Financial Information */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="bg-white rounded-2xl p-8 sm:p-10 border border-[#E5EAF0] shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <span className="text-xs font-bold text-[#00A8B5] uppercase tracking-wider">Transparency</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A2540] mt-1">
                Tuition &amp; Clinical Training Schedule
              </h2>
              <p className="text-xs sm:text-sm text-[#667085] mt-1">
                Approved standard fees for the 2026/2027 academic session. All clinical consumables and simulation lab access included.
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-[#0A2540] text-white uppercase text-[11px] font-bold tracking-wider">
                <tr>
                  <th className="py-3.5 px-4 rounded-tl-xl">Programme Name</th>
                  <th className="py-3.5 px-4">Duration</th>
                  <th className="py-3.5 px-4">Tuition / Session</th>
                  <th className="py-3.5 px-4">Clinical Lab Levy</th>
                  <th className="py-3.5 px-4 rounded-tr-xl">Accommodation</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5EAF0]">
                {tuitionSchedule.map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-50 transition-colors">
                    <td className="py-3.5 px-4 font-bold text-[#0A2540]">{row.programme}</td>
                    <td className="py-3.5 px-4 text-slate-600">{row.duration}</td>
                    <td className="py-3.5 px-4 font-semibold text-teal-800">{row.tuitionPerSession}</td>
                    <td className="py-3.5 px-4 text-slate-600">{row.clinicalLevy}</td>
                    <td className="py-3.5 px-4 text-slate-500">{row.hostel}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions Accordion */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="text-center mb-10">
          <span className="text-xs font-bold text-[#00A8B5] uppercase tracking-wider">Help &amp; Answers</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A2540] mt-1">
            Frequently Asked Questions
          </h2>
          <p className="text-sm text-[#667085] mt-2">
            Have questions about applying or requirements? Find clear answers below.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl border border-[#E5EAF0] overflow-hidden transition-all shadow-2xs"
            >
              <button
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full text-left p-5 flex items-center justify-between gap-4 font-bold text-[#0A2540] hover:text-[#00A8B5] transition-colors cursor-pointer text-sm sm:text-base"
              >
                <span>{faq.q}</span>
                {openFaq === idx ? (
                  <ChevronUp className="w-5 h-5 text-[#00A8B5] shrink-0" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />
                )}
              </button>
              {openFaq === idx && (
                <div className="p-5 pt-0 text-xs sm:text-sm text-[#667085] leading-relaxed border-t border-slate-100 bg-[#F5F8FA]/50">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
