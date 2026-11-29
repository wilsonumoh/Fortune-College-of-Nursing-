import React from 'react';
import {
  Home,
  HeartHandshake,
  HeartPulse,
  Activity,
  Coffee,
  ShieldCheck,
  CheckCircle2,
  Users,
  Sparkles,
  ArrowRight,
} from 'lucide-react';

import { FirebaseService } from '../../services/firebaseService';

interface CampusLifePageProps {
  onOpenPortal: (portalType: string) => void;
}

export const CampusLifePage: React.FC<CampusLifePageProps> = ({ onOpenPortal }) => {
  const siteImages = FirebaseService.getSiteImages();

  const halls = [
    {
      name: 'Florence Nightingale Hall',
      type: 'Female Residential Hall',
      capacity: '240 Students',
      features: 'En-suite bathrooms, study reading lounge, 24/7 solar backup power, laundry suites, biometric security.',
      image: siteImages.campusLifeNightingale || 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=700&q=80',
    },
    {
      name: 'Mary Seacole Hall',
      type: 'Female & Post-Basic Residential Wing',
      capacity: '180 Students',
      features: 'Quiet study carrels, high-speed fiber Wi-Fi, air-conditioned rooms, kitchenettes on every floor.',
      image: siteImages.campusLifeMarySeacole || 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=700&q=80',
    },
    {
      name: 'Clara Barton Hall',
      type: 'Male Nursing Residential Hall',
      capacity: '120 Students',
      features: 'Spacious double-occupancy rooms, recreational common room, campus security patrol, dedicated study hall.',
      image: siteImages.campusLifeClaraBarton || 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=700&q=80',
    },
  ];

  const amenities = [
    { title: 'Campus Health & Wellness Center', desc: 'Full-time nursing staff and attending physician providing triage, routine checkups, immunization, and emergency response.', icon: <HeartPulse className="w-5 h-5 text-[#00A8B5]" /> },
    { title: 'Nursing Student Association (NUNSA)', desc: 'Vibrant student government organizing clinical outreach health fairs, academic study circles, mentorship, and social galas.', icon: <Users className="w-5 h-5 text-[#00A8B5]" /> },
    { title: 'Healthy Dining & College Cafeteria', desc: 'Nutritious balanced meals tailored for students on busy lecture schedules and clinical ward shifts.', icon: <Coffee className="w-5 h-5 text-[#00A8B5]" /> },
    { title: 'Sports & Recreational Complex', desc: 'Badminton and tennis courts, indoor gymnasium, jogging tracks, and wellness yoga sessions to promote mental health.', icon: <Activity className="w-5 h-5 text-[#00A8B5]" /> },
    { title: 'Counseling & Mental Well-being Unit', desc: 'Confidential clinical psychologist and academic advising support for handling clinical stress and exam preparation.', icon: <HeartHandshake className="w-5 h-5 text-[#00A8B5]" /> },
    { title: '24/7 Security & Campus Shuttle', desc: 'Secure gated perimeter, electronic access cards, and dedicated hospital clinical rotation shuttle buses.', icon: <ShieldCheck className="w-5 h-5 text-[#00A8B5]" /> },
  ];

  return (
    <div className="min-h-screen bg-[#F5F8FA] pb-20">
      {/* Header */}
      <section className="bg-[#0A2540] text-white py-16 sm:py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#00A8B5]/20 text-[#00A8B5] border border-[#00A8B5]/30 mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              Student Life &amp; Residence
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
              A Supportive, Thriving Campus Community
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
              Experience comfortable on-campus residences, health services, sports, student leadership,
              and a close-knit cohort of future nursing colleagues.
            </p>
          </div>
        </div>
      </section>

      {/* Residential Living Halls */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
        <div className="bg-white rounded-2xl p-8 sm:p-10 border border-[#E5EAF0] shadow-md">
          <div className="max-w-2xl mb-8">
            <span className="text-xs font-bold text-[#00A8B5] uppercase tracking-wider">Accommodation</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A2540] mt-1">
              On-Campus Student Halls of Residence
            </h2>
            <p className="text-xs sm:text-sm text-[#667085] mt-1">
              Safe, serene, and fully-equipped residential housing within walking distance of lecture theatres and simulation suites.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {halls.map((hall, i) => (
              <div
                key={i}
                className="bg-[#F5F8FA] rounded-2xl border border-[#E5EAF0] overflow-hidden flex flex-col justify-between hover:border-[#00A8B5]/50 transition-all"
              >
                <div>
                  <div className="aspect-16/10 w-full overflow-hidden bg-slate-200">
                    <img src={hall.image} alt={hall.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-5">
                    <span className="text-[11px] font-semibold text-[#00A8B5] uppercase">{hall.type}</span>
                    <h3 className="text-base font-bold text-[#0A2540] mt-1">{hall.name}</h3>
                    <p className="text-xs text-[#667085] mt-2 leading-relaxed">{hall.features}</p>
                  </div>
                </div>
                <div className="p-5 pt-0">
                  <div className="pt-3 border-t border-slate-200 text-[11px] font-mono text-slate-500 flex justify-between">
                    <span>Capacity:</span>
                    <span className="font-bold text-[#0A2540]">{hall.capacity}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
            <span className="text-xs text-slate-600">
              Hostel allocations are managed transparently through the Student Affairs Division.
            </span>
            <button
              onClick={() => onOpenPortal('student_affairs')}
              className="bg-[#0A2540] hover:bg-[#00A8B5] text-white px-5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer"
            >
              <span>Open Student Affairs Portal</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* Campus Amenities Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold text-[#00A8B5] uppercase tracking-wider">Holistic Well-being</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A2540] mt-1">
            Student Services &amp; Campus Facilities
          </h2>
          <p className="text-sm text-[#667085] mt-2">
            Every resource you need to maintain balance, health, and academic excellence during nursing school.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {amenities.map((item, idx) => (
            <div
              key={idx}
              className="bg-white p-6 rounded-2xl border border-[#E5EAF0] shadow-xs hover:border-[#00A8B5]/40 transition-colors"
            >
              <div className="w-10 h-10 rounded-xl bg-teal-50 flex items-center justify-center mb-4">
                {item.icon}
              </div>
              <h3 className="text-base font-bold text-[#0A2540]">{item.title}</h3>
              <p className="text-xs sm:text-sm text-[#667085] mt-2 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
