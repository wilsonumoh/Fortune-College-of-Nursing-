import React from 'react';
import {
  Activity,
  Stethoscope,
  HeartPulse,
  Building2,
  Users,
  Award,
  CheckCircle2,
  Cpu,
  ShieldCheck,
  FileCheck,
  ArrowRight,
  Sparkles,
} from 'lucide-react';

import { FirebaseService } from '../../services/firebaseService';

interface ClinicalTrainingPageProps {
  onOpenApply: () => void;
  onOpenInstructorPortal: () => void;
}

export const ClinicalTrainingPage: React.FC<ClinicalTrainingPageProps> = ({
  onOpenApply,
  onOpenInstructorPortal,
}) => {
  const siteImages = FirebaseService.getSiteImages();

  const simulationLabs = [
    {
      title: 'High-Acuity ICU & Critical Care Suite',
      desc: 'Simulates intensive care monitoring, invasive mechanical ventilation, arterial line care, and cardiac telemetry on computerized manikins with programmable vital deterioration.',
      specs: '6 ICU Bay Beds • Philips Telemetry • Hamilton Ventilators • Crash Carts',
      image: siteImages.clinicalIcuLab || 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=700&q=80',
    },
    {
      title: 'Obstetrics & Neonatal Resuscitation Unit',
      desc: 'Hands-on practice in normal vaginal delivery, vacuum extraction, shoulder dystocia management, postpartum hemorrhage control, and neonatal APGAR stabilization.',
      specs: 'Noelle Maternal Simulator • Panda Infant Warmers • Fetal Heart Monitors',
      image: siteImages.clinicalObstetricsLab || 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=700&q=80',
    },
    {
      title: 'Trauma & Emergency Simulation Room',
      desc: 'High-stress trauma resuscitation simulations featuring triage prioritization, chest tube insertion assistance, rapid blood transfusion, and ACLS cardiac protocols.',
      specs: 'SimMan 3G Manikins • Defibrillators • Central Venous Catheter Stations',
      image: siteImages.clinicalTraumaLab || 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=700&q=80',
    },
    {
      title: 'Foundational Bedside Skills Ward',
      desc: 'Dedicated to perfect mastery of aseptic technique, sterile surgical dressing, urinary catheterization, intramuscular injections, and patient mobility ergonomics.',
      specs: '16 Hospital Beds • Infusion Pumps • Virtual Medication Pyxis Dispenser',
      image: siteImages.clinicalFoundationalLab || 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=700&q=80',
    },
  ];

  const hospitalPartners = [
    { name: 'Metropolitan General Hospital', type: 'Level 1 Trauma & Tertiary Referral Center', beds: '850 Beds', rotations: 'Critical Care, Trauma, General Surgery' },
    { name: 'St. Jude Women & Children’s Hospital', type: 'Specialist Maternal & Pediatric Center', beds: '420 Beds', rotations: 'Obstetrics, NICU, Pediatric Oncology' },
    { name: 'Grace Community Healthcare Network', type: 'Comprehensive Primary & Preventive Care', beds: '12 Centers', rotations: 'Public Health, Immunization, Family Nursing' },
    { name: 'Mercy Heart & Vascular Institute', type: 'Cardiothoracic Specialized Hospital', beds: '300 Beds', rotations: 'Cardiac ICU, Catheterization Lab, Telemetry' },
    { name: 'Valley Mental Health & Psychiatric Center', type: 'Inpatient & Outpatient Behavioral Facility', beds: '220 Beds', rotations: 'Acute Psychiatry, Substance Rehabilitation' },
    { name: 'St. Mary Regional Medical Center', type: 'Acute Medical-Surgical Teaching Hospital', beds: '600 Beds', rotations: 'Orthopedics, Neurology, Renal Dialysis' },
  ];

  return (
    <div className="min-h-screen bg-[#F5F8FA] pb-20">
      {/* Header */}
      <section className="bg-[#0A2540] text-white py-16 sm:py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#00A8B5]/20 text-[#00A8B5] border border-[#00A8B5]/30 mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              Clinical Education &amp; Practice
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
              Where Rigorous Science Meets Hands-On Healing
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
              Every student nurse completes over 1,400 hours of direct hospital rotations and immersive
              simulation training under the mentorship of licensed clinical preceptors.
            </p>
          </div>
        </div>
      </section>

      {/* Clinical Model Overview Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white p-6 rounded-2xl border border-[#E5EAF0] shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-teal-50 text-[#00A8B5] flex items-center justify-center mb-3">
              <Stethoscope className="w-5 h-5" />
            </div>
            <div className="text-2xl font-extrabold text-[#0A2540]">1,400+</div>
            <div className="text-xs font-bold text-slate-700 mt-0.5">Supervised Clinical Hours</div>
            <p className="text-[11px] text-slate-500 mt-1">Exceeding national board minimums across acute, specialty, and community care.</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-[#E5EAF0] shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-teal-50 text-[#00A8B5] flex items-center justify-center mb-3">
              <Cpu className="w-5 h-5" />
            </div>
            <div className="text-2xl font-extrabold text-[#0A2540]">12 Suites</div>
            <div className="text-xs font-bold text-slate-700 mt-0.5">Advanced Simulation Labs</div>
            <p className="text-[11px] text-slate-500 mt-1">High-fidelity programmable manikins with debriefing video feedback rooms.</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-[#E5EAF0] shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-teal-50 text-[#00A8B5] flex items-center justify-center mb-3">
              <Building2 className="w-5 h-5" />
            </div>
            <div className="text-2xl font-extrabold text-[#0A2540]">18 Hospitals</div>
            <div className="text-xs font-bold text-slate-700 mt-0.5">Accredited Clinical Sites</div>
            <p className="text-[11px] text-slate-500 mt-1">Tertiary teaching facilities and community healthcare networks.</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-[#E5EAF0] shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-teal-50 text-[#00A8B5] flex items-center justify-center mb-3">
              <Users className="w-5 h-5" />
            </div>
            <div className="text-2xl font-extrabold text-[#0A2540]">1 : 6</div>
            <div className="text-xs font-bold text-slate-700 mt-0.5">Preceptor-to-Student Ratio</div>
            <p className="text-[11px] text-slate-500 mt-1">Personalized supervision ensuring safety, procedural feedback, and competence.</p>
          </div>
        </div>
      </section>

      {/* Simulation Suites Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold text-[#00A8B5] uppercase tracking-wider">Simulation Hospital</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A2540] mt-1">
            State-of-the-Art Clinical Skills Suites
          </h2>
          <p className="text-sm text-[#667085] mt-2">
            Practice high-stakes interventions safely in an environment identical to modern hospital intensive care and surgical units.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {simulationLabs.map((lab, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl border border-[#E5EAF0] overflow-hidden hover:shadow-lg transition-all group flex flex-col justify-between"
            >
              <div>
                <div className="aspect-16/9 w-full overflow-hidden bg-slate-100">
                  <img
                    src={lab.image}
                    alt={lab.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-[#0A2540] group-hover:text-[#00A8B5] transition-colors">
                    {lab.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#667085] mt-2 leading-relaxed">
                    {lab.desc}
                  </p>
                  <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] text-teal-800 font-semibold bg-teal-50/60 p-2.5 rounded-lg">
                    Equipment: {lab.specs}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Hospital Rotation Network */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="bg-white rounded-2xl border border-[#E5EAF0] p-8 sm:p-12 shadow-xs">
          <div className="max-w-3xl mb-8">
            <span className="text-xs font-bold text-[#00A8B5] uppercase tracking-wider">Hospital Placements</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A2540] mt-1">
              Regional Teaching Hospital Network
            </h2>
            <p className="text-sm text-[#667085] mt-2">
              Fortune College has formal clinical training affiliations with premier tertiary and regional healthcare systems.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {hospitalPartners.map((hospital, idx) => (
              <div
                key={idx}
                className="p-5 rounded-xl bg-[#F5F8FA] border border-[#E5EAF0] hover:border-[#00A8B5]/40 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-sm text-[#0A2540]">{hospital.name}</h4>
                  <span className="text-[10px] font-mono text-slate-500 bg-white px-2 py-0.5 rounded border border-slate-200">
                    {hospital.beds}
                  </span>
                </div>
                <div className="text-xs text-[#00A8B5] font-medium mt-1">{hospital.type}</div>
                <div className="mt-3 text-[11px] text-slate-600">
                  <span className="font-semibold text-slate-700">Rotations: </span>
                  {hospital.rotations}
                </div>
              </div>
            ))}
          </div>

          {/* Action Bar */}
          <div className="mt-10 pt-6 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="font-bold text-sm text-[#0A2540]">Are you a Clinical Supervisor or Preceptor?</div>
              <div className="text-xs text-slate-500">Access the Clinical Instructor Portal to review student logbooks &amp; sign off OSCEs.</div>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={onOpenInstructorPortal}
                className="bg-[#0A2540] hover:bg-[#00A8B5] text-white px-5 py-2.5 rounded-xl text-xs font-bold transition-all shadow-xs cursor-pointer"
              >
                Open Clinical Instructor Portal
              </button>
              <button
                onClick={onOpenApply}
                className="bg-[#00A8B5] hover:bg-[#00929e] text-white px-5 py-2.5 rounded-xl text-xs font-bold transition-all shadow-xs cursor-pointer"
              >
                Apply for Clinical Degree
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
