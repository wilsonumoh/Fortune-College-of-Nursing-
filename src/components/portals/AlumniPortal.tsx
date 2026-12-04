import React, { useState } from 'react';
import {
  Users,
  Search,
  Award,
  Globe,
  CheckCircle2,
  FileCheck,
  ArrowLeft,
  HeartHandshake,
  ExternalLink,
  Sparkles,
} from 'lucide-react';
import { AlumniProfile } from '../../types';
import { FirebaseService } from '../../services/firebaseService';

interface AlumniPortalProps {
  onBackToSite: () => void;
}

export const AlumniPortal: React.FC<AlumniPortalProps> = ({ onBackToSite }) => {
  const [alumni, setAlumni] = useState<AlumniProfile[]>(FirebaseService.getAlumni());
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'directory' | 'transcripts' | 'mentorship'>('directory');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleRequestVerification = () => {
    triggerToast('Official CGFNS / International Board verification request recorded! Registrar processing.');
  };

  const filtered = alumni.filter(
    (a) =>
      a.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.currentRole.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.employerHospital.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.country.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#F5F8FA] pb-20">
      {/* Header */}
      <div className="bg-[#0A2540] text-white py-6 px-4 sm:px-8 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={onBackToSite}
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              title="Return to Public Site"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div>
              <span className="text-[11px] font-bold text-[#00A8B5] uppercase tracking-wider">
                Fortune Alumni Global Network
              </span>
              <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight">
                Alumni Association &amp; Career Hub
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs bg-teal-500/20 text-teal-300 px-3 py-1 rounded-full border border-teal-500/30 font-semibold">
              Over 3,400 Practicing Nurses Worldwide
            </span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white border-b border-[#E5EAF0] sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 flex gap-5 sm:gap-8 overflow-x-auto whitespace-nowrap">
          {[
            { id: 'directory', label: `Alumni Directory (${alumni.length})` },
            { id: 'transcripts', label: 'CGFNS / International Board Verification' },
            { id: 'mentorship', label: 'Student Mentorship Program' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`py-4 text-xs sm:text-sm font-bold border-b-2 transition-all cursor-pointer shrink-0 ${
                activeTab === tab.id
                  ? 'border-[#00A8B5] text-[#00A8B5]'
                  : 'border-transparent text-[#667085] hover:text-[#0A2540]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {toastMessage && (
        <div className="max-w-xl mx-auto mt-4 px-4">
          <div className="bg-[#00A8B5] text-white p-3 rounded-xl text-xs font-bold shadow-md text-center">
            {toastMessage}
          </div>
        </div>
      )}

      {/* TAB 1: DIRECTORY */}
      {activeTab === 'directory' && (
        <div className="max-w-7xl mx-auto px-4 sm:px-8 mt-8">
          <div className="bg-white p-4 sm:p-6 rounded-2xl border border-[#E5EAF0] shadow-xs">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-[#E5EAF0]">
              <div className="relative w-full md:w-80">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search alumni by name, role, hospital, country..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-[#E5EAF0] rounded-xl text-xs"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mt-6">
              {filtered.map((a) => (
                <div key={a.id} className="p-4 sm:p-5 rounded-2xl bg-[#F5F8FA] border border-[#E5EAF0] flex flex-col justify-between min-w-0">
                  <div>
                    <div className="flex items-center gap-3">
                      <img src={a.avatarUrl} alt={a.name} className="w-12 h-12 rounded-full object-cover border border-[#00A8B5] shrink-0" />
                      <div className="min-w-0">
                        <h4 className="font-bold text-[#0A2540] truncate">{a.name}</h4>
                        <span className="text-[11px] text-[#00A8B5] font-semibold">Class of {a.graduationYear}</span>
                      </div>
                    </div>
                    <div className="mt-4 space-y-1 text-xs text-slate-600">
                      <div><strong>Role:</strong> {a.currentRole}</div>
                      <div><strong>Hospital:</strong> {a.employerHospital}</div>
                      <div className="flex items-center gap-1 text-slate-500">
                        <Globe className="w-3.5 h-3.5 text-[#00A8B5]" />
                        <span>{a.country}</span>
                      </div>
                    </div>
                    {a.quote && (
                      <p className="mt-3 text-xs italic text-slate-500 bg-white p-2.5 rounded-lg border border-slate-200">
                        "{a.quote}"
                      </p>
                    )}
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-200 flex flex-wrap justify-between items-center gap-2 text-[10px]">
                    <span className="text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded">
                      {a.licensingStatus}
                    </span>
                    <span className="text-slate-500">Verified Alumnus</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: TRANSCRIPTS */}
      {activeTab === 'transcripts' && (
        <div className="max-w-3xl mx-auto px-4 sm:px-8 mt-8">
          <div className="bg-white p-4 sm:p-8 rounded-2xl border border-[#E5EAF0] shadow-xs space-y-6">
            <h3 className="text-base font-bold text-[#0A2540]">International Credential Verification Service (ICVS)</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Fortune College provides direct electronic transcript transmission to international licensing bodies, including the Commission on Graduates of Foreign Nursing Schools (CGFNS USA), Nursing and Midwifery Council (NMC UK), and National Nursing Assessment Service (NNAS Canada).
            </p>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-3">
              <div><strong>Processing Window:</strong> 3 – 5 Business Days</div>
              <div><strong>Direct Verification Fee:</strong> $80 / ₦75,000 per board destination</div>
              <div><strong>Digital Sealed Courier:</strong> Secure Registrar Portal API transmission</div>
            </div>
            <button
              onClick={handleRequestVerification}
              className="w-full bg-[#00A8B5] hover:bg-[#00929e] text-white py-3 rounded-xl text-xs font-bold transition-all shadow-sm cursor-pointer"
            >
              Submit New Board Verification Request
            </button>
          </div>
        </div>
      )}

      {/* TAB 3: MENTORSHIP */}
      {activeTab === 'mentorship' && (
        <div className="max-w-7xl mx-auto px-4 sm:px-8 mt-8">
          <div className="bg-white p-4 sm:p-6 rounded-2xl border border-[#E5EAF0] shadow-xs">
            <h3 className="text-base font-bold text-[#0A2540] mb-2">Alumni-Student Mentorship Initiative</h3>
            <p className="text-xs text-slate-500 mb-6">Pairing final-year collegiate nurses with international alumni practitioners for NCLEX and specialty transition advice.</p>
            <div className="p-4 rounded-xl bg-teal-50 border border-teal-200 text-xs text-teal-900 leading-relaxed">
              Over 180 practicing alumni have mentored undergraduate nurses in the past two cohorts. Current active cohorts meet bi-weekly via video calls to review NCLEX-RN test-taking strategies and critical care bedside scenarios.
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
