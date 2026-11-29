import React from 'react';
import {
  ShieldCheck,
  Award,
  BookOpen,
  HeartPulse,
  Users,
  Building,
  Target,
  CheckCircle2,
  GraduationCap,
  Calendar,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import { InstitutionSettings } from '../../types';
import { FirebaseService } from '../../services/firebaseService';

interface AboutPageProps {
  settings: InstitutionSettings;
  onOpenApply: () => void;
  onNavigatePage: (page: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({
  settings,
  onOpenApply,
  onNavigatePage,
}) => {
  const siteImages = FirebaseService.getSiteImages();

  const leadership = [
    {
      name: 'Prof. Arthur Vance, Ph.D., RN, FAAN',
      role: 'Provost & Chief Executive Officer',
      credentials: 'Ph.D. Nursing Sciences (Edinburgh), M.Sc. Nursing Education, RN, RM',
      bio: 'Over 28 years in academic nursing leadership, clinical research in maternal-child health, and curriculum reform across international healthcare institutions.',
      image: siteImages.aboutProvostPhoto || 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=600&q=80',
    },
    {
      name: 'Dr. Evelyn Montgomery, DNP, APRN, FNP-BC',
      role: 'Dean of Nursing & Clinical Sciences',
      credentials: 'Doctor of Nursing Practice (Johns Hopkins), Family Nurse Practitioner',
      bio: 'Pioneered advanced patient simulation protocols, active member of the National Nursing Accreditation Council, and published author in critical care nursing ethics.',
      image: siteImages.aboutDeanPhoto || 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80',
    },
    {
      name: 'Dr. Linda Morris, RN, MSN, CCRN',
      role: 'Director of Clinical Affiliations & Preceptorship',
      credentials: 'MSN Nursing Education (King’s College), Certified Critical Care Registered Nurse',
      bio: 'Manages hospital rotation placements across 18 regional tertiary hospital centers with over 15 years as an intensive care head preceptor.',
      image: siteImages.aboutAffiliationsDirectorPhoto || 'https://images.unsplash.com/photo-1594824813576-96bca5e3cfa0?auto=format&fit=crop&w=600&q=80',
    },
    {
      name: 'Dr. Raymond Chen, Ph.D., MPH',
      role: 'Director of Academic Research & Community Health',
      credentials: 'Ph.D. Epidemiology & Community Health, MPH (Harvard T.H. Chan)',
      bio: 'Directs community nursing outreach programs, epidemiologic surveillance studies, and interprofessional healthcare collaborative initiatives.',
      image: siteImages.aboutResearchDirectorPhoto || 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80',
    },
  ];

  const milestones = [
    { year: '1999', title: 'Founding of the College', desc: 'Established with an initial cohort of 40 diploma nursing students and 4 clinical faculty.' },
    { year: '2006', title: 'National Accreditation', desc: 'Earned maximum 5-year full accreditation status from the National Nursing & Midwifery Council.' },
    { year: '2014', title: 'Advanced Simulation Center Opening', desc: 'Unveiled the 12-bed High-Fidelity ICU, Maternal, and Trauma Simulation Suites.' },
    { year: '2020', title: 'Collegiate Degree Transition', desc: 'Introduced the comprehensive 4-Year Bachelor of Nursing Science (B.N.Sc.) degree.' },
    { year: '2025', title: 'Global Nursing Partnership', desc: 'Established exchange affiliations with NHS Trust hospitals and international nursing boards.' },
  ];

  return (
    <div className="min-h-screen bg-[#F5F8FA]">
      {/* Hero Banner */}
      <section className="bg-[#0A2540] text-white py-16 sm:py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#00A8B5_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#00A8B5]/20 text-[#00A8B5] border border-[#00A8B5]/30 mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              About Our Institution
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
              Shaping the Future of Compassionate, Evidence-Based Healthcare
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
              Founded on principles of clinical excellence, ethical integrity, and technological innovation,
              Fortune College of Nursing has prepared over 3,400 practicing nurses serving across premier hospitals worldwide.
            </p>
          </div>
        </div>
      </section>

      {/* Mission, Vision & Core Values */}
      <section className="py-16 bg-white border-b border-[#E5EAF0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl bg-[#F5F8FA] border border-[#E5EAF0] relative">
              <div className="w-12 h-12 rounded-xl bg-[#00A8B5]/10 text-[#00A8B5] flex items-center justify-center mb-6">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-[#0A2540] mb-3">Our Mission</h3>
              <p className="text-sm text-[#667085] leading-relaxed">
                To educate and empower visionary nursing leaders through rigorous biomedical scholarship,
                intensive clinical immersion, and a relentless dedication to compassionate patient care.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-[#F5F8FA] border border-[#E5EAF0] relative">
              <div className="w-12 h-12 rounded-xl bg-[#0A2540]/10 text-[#0A2540] flex items-center justify-center mb-6">
                <HeartPulse className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-[#0A2540] mb-3">Our Vision</h3>
              <p className="text-sm text-[#667085] leading-relaxed">
                To be the premier collegiate institution for nursing education recognized globally for clinical competence,
                cutting-edge simulation pedagogy, and research-driven healthcare outcomes.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-[#F5F8FA] border border-[#E5EAF0] relative">
              <div className="w-12 h-12 rounded-xl bg-[#00A8B5]/10 text-[#00A8B5] flex items-center justify-center mb-6">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-[#0A2540] mb-3">Core Values</h3>
              <ul className="text-sm text-[#667085] space-y-2">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#00A8B5] shrink-0" />
                  <span>Clinical Competence & Precision</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#00A8B5] shrink-0" />
                  <span>Patient-Centered Compassion & Empathy</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#00A8B5] shrink-0" />
                  <span>Bioethical Integrity & Professionalism</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#00A8B5] shrink-0" />
                  <span>Innovation in Simulation & Technology</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Institutional Provost Address */}
      <section className="py-16 sm:py-20 bg-[#F5F8FA] border-b border-[#E5EAF0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl border border-[#E5EAF0] p-8 sm:p-12 shadow-xs grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-4">
              <div className="relative rounded-2xl overflow-hidden shadow-md aspect-4/5">
                <img
                  src={siteImages.aboutProvostMessageImage || siteImages.aboutProvostPhoto || "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=700&q=80"}
                  alt="Prof. Arthur Vance"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A2540]/80 via-transparent to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <div className="font-bold text-base">Prof. Arthur Vance, Ph.D., RN</div>
                  <div className="text-xs text-teal-200">Provost & CEO, Fortune College</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-4">
              <span className="text-xs font-bold text-[#00A8B5] uppercase tracking-wider">Welcome Message</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A2540]">
                "Nursing is Not Just a Profession — It is a Sacred Clinical Commitment"
              </h2>
              <div className="text-sm sm:text-base text-[#667085] space-y-4 leading-relaxed">
                <p>
                  At Fortune College of Nursing, our philosophy is anchored in one truth: the hospital bed is where theory meets human dignity. Every lecture, every anatomy dissection, and every simulation session is engineered to build nurses who can respond with absolute confidence and heartfelt empathy in moments of acute medical crisis.
                </p>
                <p>
                  Our graduates are celebrated across intensive care units, emergency departments, surgical theatres, and community health centers worldwide because they train with high-fidelity technologies and complete over 1,400 hours of direct supervised hospital rotations.
                </p>
                <p>
                  I invite you to explore our campus, tour our state-of-the-art simulation hospital, and take the first step toward a distinguished nursing calling.
                </p>
              </div>
              <div className="pt-4 flex flex-wrap gap-4">
                <button
                  onClick={onOpenApply}
                  className="bg-[#00A8B5] hover:bg-[#00929e] text-white px-6 py-2.5 rounded-lg text-sm font-bold transition-all shadow-sm flex items-center gap-2 cursor-pointer"
                >
                  <span>Apply for 2026 Admissions</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => onNavigatePage('clinical-training')}
                  className="bg-slate-100 hover:bg-slate-200 text-[#0A2540] px-5 py-2.5 rounded-lg text-sm font-bold transition-all border border-[#E5EAF0] cursor-pointer"
                >
                  Explore Clinical Training
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* College Leadership Team */}
      <section className="py-16 sm:py-20 bg-white border-b border-[#E5EAF0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold text-[#00A8B5] uppercase tracking-wider">Academic Governance</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A2540] mt-1">
              Collegiate Leadership &amp; Deans
            </h2>
            <p className="text-sm text-[#667085] mt-2">
              Distinguished clinical scholars and nurse leaders steering our academic mission and accreditation standards.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {leadership.map((leader, i) => (
              <div
                key={i}
                className="bg-[#F5F8FA] rounded-2xl border border-[#E5EAF0] overflow-hidden hover:shadow-lg transition-all duration-300 group hover:border-[#00A8B5]/50 flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-4/3 w-full overflow-hidden bg-slate-200 relative">
                    <img
                      src={leader.image}
                      alt={leader.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="text-base font-bold text-[#0A2540] group-hover:text-[#00A8B5] transition-colors">
                      {leader.name}
                    </h3>
                    <div className="text-xs font-semibold text-[#00A8B5] mt-0.5">{leader.role}</div>
                    <div className="text-[11px] text-slate-500 font-mono mt-1">{leader.credentials}</div>
                    <p className="text-xs text-[#667085] mt-3 leading-relaxed">{leader.bio}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Institutional Timeline */}
      <section className="py-16 sm:py-20 bg-[#F5F8FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold text-[#00A8B5] uppercase tracking-wider">Our Heritage</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A2540] mt-1">
              A Quarter Century of Clinical Distinction
            </h2>
            <p className="text-sm text-[#667085] mt-2">
              Key milestones marking our journey from foundation to national leadership in healthcare education.
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-6">
            {milestones.map((m, idx) => (
              <div
                key={idx}
                className="flex items-start gap-4 p-5 rounded-2xl bg-white border border-[#E5EAF0] shadow-2xs hover:border-[#00A8B5]/40 transition-colors"
              >
                <div className="w-16 h-12 rounded-xl bg-[#0A2540] text-teal-300 font-mono font-bold text-base flex items-center justify-center shrink-0">
                  {m.year}
                </div>
                <div>
                  <h4 className="text-base font-bold text-[#0A2540]">{m.title}</h4>
                  <p className="text-xs sm:text-sm text-[#667085] mt-1 leading-relaxed">{m.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
