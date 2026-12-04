import React, { useState } from 'react';
import {
  Users,
  GraduationCap,
  Calendar,
  CheckCircle2,
  DollarSign,
  ArrowLeft,
  FileCheck,
  ShieldCheck,
  Award,
} from 'lucide-react';

interface ParentPortalProps {
  onBackToSite: () => void;
}

export const ParentPortal: React.FC<ParentPortalProps> = ({ onBackToSite }) => {
  const [activeTab, setActiveTab] = useState<'academic' | 'clinical' | 'fees' | 'notices'>('academic');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const studentInfo = {
    name: 'Sarah Jenkins',
    matricNo: 'FCN-2024-089',
    programme: 'Bachelor of Nursing Science (B.N.Sc.)',
    level: 'Year 3, First Semester',
    advisor: 'Dr. Raymond Chen, Ph.D.',
    cgpa: '3.82 / 5.00',
    attendance: '94.2%',
    clinicalHours: '428 / 1,400 Hours',
  };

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
                Family &amp; Guardian Advisory Network
              </span>
              <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight">
                Parent &amp; Guardian Portal
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs bg-teal-500/20 text-teal-300 px-3 py-1 rounded-full border border-teal-500/30 font-semibold">
              Ward: {studentInfo.name} ({studentInfo.matricNo})
            </span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white border-b border-[#E5EAF0] sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 flex gap-5 sm:gap-8 overflow-x-auto whitespace-nowrap">
          {[
            { id: 'academic', label: 'Academic Standing & Grades' },
            { id: 'clinical', label: 'Clinical Hours & Rotations' },
            { id: 'fees', label: 'Tuition & Fee Balance' },
            { id: 'notices', label: 'College Circulars & Notices' },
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

      {/* Ward Snapshot Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 mt-8">
        <div className="bg-white p-4 sm:p-6 rounded-2xl border border-[#E5EAF0] shadow-xs grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <div>
            <span className="text-[11px] font-bold text-slate-500 uppercase">Student Name</span>
            <div className="text-base font-bold text-[#0A2540]">{studentInfo.name}</div>
            <div className="text-xs text-slate-500 font-mono">{studentInfo.matricNo}</div>
          </div>
          <div>
            <span className="text-[11px] font-bold text-slate-500 uppercase">Cumulative CGPA</span>
            <div className="text-xl font-black text-teal-800">{studentInfo.cgpa}</div>
            <div className="text-xs text-emerald-700 font-bold">First Class Standing</div>
          </div>
          <div>
            <span className="text-[11px] font-bold text-slate-500 uppercase">Classroom Attendance</span>
            <div className="text-xl font-black text-[#0A2540]">{studentInfo.attendance}</div>
            <div className="text-xs text-emerald-600 font-semibold">Exceeds 85% requirement</div>
          </div>
          <div>
            <span className="text-[11px] font-bold text-slate-500 uppercase">Hospital Clinical Practicum</span>
            <div className="text-xl font-black text-[#00A8B5]">{studentInfo.clinicalHours}</div>
            <div className="text-xs text-slate-500">Metropolitan General Hospital</div>
          </div>
        </div>
      </div>

      {/* TAB 1: ACADEMIC */}
      {activeTab === 'academic' && (
        <div className="max-w-7xl mx-auto px-4 sm:px-8 mt-8">
          <div className="bg-white p-4 sm:p-6 rounded-2xl border border-[#E5EAF0] shadow-xs">
            <h3 className="text-base font-bold text-[#0A2540] mb-4">Current Semester Examination Results</h3>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[580px] text-left text-xs sm:text-sm">
                <thead className="bg-[#F5F8FA] text-slate-600 uppercase text-[10px] font-bold tracking-wider">
                  <tr>
                    <th className="py-3 px-4">Course Code &amp; Title</th>
                    <th className="py-3 px-4">CA Score (/30)</th>
                    <th className="py-3 px-4">Exam (/70)</th>
                    <th className="py-3 px-4">Total (/100)</th>
                    <th className="py-3 px-4">Grade</th>
                    <th className="py-3 px-4">Standing</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5EAF0]">
                  {[
                    { code: 'NUR 301', title: 'Medical-Surgical Nursing I', ca: 28, exam: 61, total: 89, grade: 'A', status: 'Excellent' },
                    { code: 'NUR 305', title: 'Health Assessment & Diagnostics', ca: 27, exam: 58, total: 85, grade: 'A', status: 'Excellent' },
                    { code: 'NUR 402', title: 'Critical Care Practicum', ca: 26, exam: 56, total: 82, grade: 'A', status: 'Excellent' },
                  ].map((row, idx) => (
                    <tr key={idx} className="hover:bg-slate-50">
                      <td className="py-3.5 px-4 font-bold text-[#0A2540]">
                        <div>{row.code}</div>
                        <div className="text-[11px] text-slate-500 font-normal">{row.title}</div>
                      </td>
                      <td className="py-3.5 px-4 font-mono">{row.ca}</td>
                      <td className="py-3.5 px-4 font-mono">{row.exam}</td>
                      <td className="py-3.5 px-4 font-mono font-bold text-teal-800">{row.total}</td>
                      <td className="py-3.5 px-4 font-bold text-emerald-700">{row.grade}</td>
                      <td className="py-3.5 px-4">
                        <span className="bg-emerald-50 text-emerald-700 font-bold px-2 py-0.5 rounded text-[10px]">
                          {row.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: CLINICAL */}
      {activeTab === 'clinical' && (
        <div className="max-w-7xl mx-auto px-4 sm:px-8 mt-8">
          <div className="bg-white p-6 rounded-2xl border border-[#E5EAF0] shadow-xs">
            <h3 className="text-base font-bold text-[#0A2540] mb-2">Hospital Rotation Attendance &amp; Safety Compliance</h3>
            <p className="text-xs text-slate-500 mb-6">Real-time logbook verification signed by Clinical Preceptor Dr. Linda Morris.</p>
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs">
                <strong>Current Clinical Placement:</strong> Metropolitan General Hospital — ICU &amp; Trauma Ward (8-hour shifts, Tuesdays &amp; Thursdays). All PPE and clinical conduct guidelines fully observed.
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: FEES */}
      {activeTab === 'fees' && (
        <div className="max-w-7xl mx-auto px-4 sm:px-8 mt-8">
          <div className="bg-white p-4 sm:p-6 rounded-2xl border border-[#E5EAF0] shadow-xs">
            <h3 className="text-base font-bold text-[#0A2540] mb-2">Bursary Account &amp; Fee Ledger</h3>
            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs flex flex-wrap items-center justify-between gap-3">
              <div>
                <strong>Account Status: 100% Cleared</strong>
                <p className="mt-0.5">All 2026/2027 tuition and laboratory fees have been fully paid. No outstanding charges.</p>
              </div>
              <span className="bg-emerald-600 text-white font-bold px-3 py-1 rounded-lg text-xs shrink-0">Cleared</span>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: NOTICES */}
      {activeTab === 'notices' && (
        <div className="max-w-7xl mx-auto px-4 sm:px-8 mt-8">
          <div className="bg-white p-6 rounded-2xl border border-[#E5EAF0] shadow-xs">
            <h3 className="text-base font-bold text-[#0A2540] mb-4">Official College Circulars for Parents</h3>
            <div className="space-y-3">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs">
                <div className="font-bold text-[#0A2540]">Annual Parents &amp; Faculty Consultation Day</div>
                <div className="text-slate-500 text-[11px] mt-0.5">Date: November 14, 2026 • College Auditorium &amp; Zoom</div>
                <p className="mt-2 text-slate-600">Review student clinical milestones, hospital preceptor reports, and licensing preparation timelines.</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
