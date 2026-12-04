import React, { useState } from 'react';
import {
  FileCheck,
  Award,
  Search,
  CheckCircle2,
  AlertCircle,
  ArrowLeft,
  Printer,
  Sparkles,
  Download,
  ShieldCheck,
} from 'lucide-react';
import { ExamRecord } from '../../types';
import { FirebaseService } from '../../services/firebaseService';

interface ExaminationOfficerPortalProps {
  onBackToSite: () => void;
}

export const ExaminationOfficerPortal: React.FC<ExaminationOfficerPortalProps> = ({ onBackToSite }) => {
  const [activeTab, setActiveTab] = useState<'moderation' | 'audit' | 'transcript' | 'licensure'>('moderation');
  const [records, setRecords] = useState<ExamRecord[]>(FirebaseService.getExamRecords());
  const [searchQuery, setSearchQuery] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleApproveSenate = (id: string) => {
    FirebaseService.updateExamRecord(id, { status: 'Senate Approved' });
    setRecords(FirebaseService.getExamRecords());
    triggerToast('Grade officially confirmed & signed off by Academic Senate!');
  };

  const handleApproveAll = () => {
    records.forEach((r) => {
      FirebaseService.updateExamRecord(r.id, { status: 'Senate Approved' });
    });
    setRecords(FirebaseService.getExamRecords());
    triggerToast('All pending moderated grades approved by Senate resolution!');
  };

  const filtered = records.filter(
    (r) =>
      r.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.studentId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.courseCode.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#F5F8FA] pb-20">
      {/* Top Header */}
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
                Office of the Academic Registrar
              </span>
              <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight">
                Examination &amp; Senate Moderation Board
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleApproveAll}
              className="bg-[#00A8B5] hover:bg-[#00929e] text-white px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shadow-sm cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Approve All for Senate</span>
            </button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white border-b border-[#E5EAF0] sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 flex gap-5 sm:gap-8 overflow-x-auto whitespace-nowrap">
          {[
            { id: 'moderation', label: 'Semester Exam Moderation Sheet' },
            { id: 'audit', label: 'CGPA & Academic Standing Audit' },
            { id: 'transcript', label: 'Official Collegiate Transcript' },
            { id: 'licensure', label: 'Council Exam Eligibility Clearance' },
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
          <div className="bg-emerald-600 text-white p-3 rounded-xl text-xs font-bold shadow-md text-center">
            {toastMessage}
          </div>
        </div>
      )}

      {/* TAB 1: MODERATION SHEET */}
      {activeTab === 'moderation' && (
        <div className="max-w-7xl mx-auto px-4 sm:px-8 mt-8">
          <div className="bg-white p-4 sm:p-6 rounded-2xl border border-[#E5EAF0] shadow-xs">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-[#E5EAF0]">
              <div>
                <h3 className="text-base font-bold text-[#0A2540]">Grade Moderation Master Ledger</h3>
                <p className="text-xs text-slate-500 mt-0.5">Faculty CA scores verified against paper scripts and optical mark readers.</p>
              </div>

              <div className="relative w-full md:w-72">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Filter by student, course, or ID..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-[#E5EAF0] rounded-xl text-xs"
                />
              </div>
            </div>

            <div className="overflow-x-auto mt-6">
              <table className="w-full min-w-[740px] text-left text-xs sm:text-sm">
                <thead className="bg-[#F5F8FA] text-slate-600 uppercase text-[10px] font-bold tracking-wider">
                  <tr>
                    <th className="py-3 px-4">Student ID &amp; Name</th>
                    <th className="py-3 px-4">Course</th>
                    <th className="py-3 px-4">CA (/30)</th>
                    <th className="py-3 px-4">Exam (/70)</th>
                    <th className="py-3 px-4">Total (/100)</th>
                    <th className="py-3 px-4">Grade</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4 text-right">Senate Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5EAF0]">
                  {filtered.map((r) => (
                    <tr key={r.id} className="hover:bg-slate-50">
                      <td className="py-3.5 px-4 font-bold text-[#0A2540]">
                        <div>{r.studentName}</div>
                        <div className="text-[11px] text-slate-500 font-mono">{r.studentId}</div>
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="font-semibold text-slate-800">{r.courseCode}</span>
                        <div className="text-[11px] text-slate-500">{r.courseTitle}</div>
                      </td>
                      <td className="py-3.5 px-4 font-mono">{r.continuousAssessment}</td>
                      <td className="py-3.5 px-4 font-mono">{r.examScore}</td>
                      <td className="py-3.5 px-4 font-mono font-bold text-teal-900">{r.totalScore}</td>
                      <td className="py-3.5 px-4 font-bold">
                        <span className="bg-teal-50 text-[#00A8B5] px-2 py-0.5 rounded text-xs">
                          {r.grade} ({r.gradePoint.toFixed(1)})
                        </span>
                      </td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            r.status === 'Senate Approved'
                              ? 'bg-emerald-50 text-emerald-700'
                              : 'bg-amber-50 text-amber-700'
                          }`}
                        >
                          {r.status}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right whitespace-nowrap">
                        {r.status !== 'Senate Approved' ? (
                          <button
                            onClick={() => handleApproveSenate(r.id)}
                            className="bg-[#00A8B5] hover:bg-[#00929e] text-white px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer"
                          >
                            Approve Grade
                          </button>
                        ) : (
                          <span className="text-[11px] text-emerald-600 font-semibold flex items-center justify-end gap-1">
                            <CheckCircle2 className="w-3.5 h-3.5" /> Approved
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: CGPA AUDIT */}
      {activeTab === 'audit' && (
        <div className="max-w-7xl mx-auto px-4 sm:px-8 mt-8">
          <div className="bg-white p-6 rounded-2xl border border-[#E5EAF0] shadow-xs">
            <h3 className="text-base font-bold text-[#0A2540] mb-2">Cohort Academic Standing &amp; Honors Audit</h3>
            <p className="text-xs text-slate-500 mb-6">Computed cumulative grade point averages (CGPA) based on official 5.0 scale.</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { name: 'Sarah Jenkins', id: 'FCN-2024-089', cgpa: '3.82', standing: 'First Class / Dean’s Honors', credits: 96 },
                { name: 'David Adebayo', id: 'APP-2026-1044', cgpa: '3.65', standing: 'Second Class Upper Division', credits: 92 },
                { name: 'Grace Okafor', id: 'FCN-2024-112', cgpa: '3.91', standing: 'First Class / Top 2%', credits: 98 },
              ].map((s, i) => (
                <div key={i} className="p-5 rounded-2xl bg-[#F5F8FA] border border-[#E5EAF0]">
                  <div className="font-bold text-sm text-[#0A2540]">{s.name}</div>
                  <div className="text-xs text-slate-500 font-mono">{s.id}</div>
                  <div className="mt-4 pt-3 border-t border-slate-200">
                    <div className="text-2xl font-black text-teal-800">{s.cgpa}</div>
                    <div className="text-xs font-bold text-emerald-700 mt-0.5">{s.standing}</div>
                    <div className="text-[11px] text-slate-500 mt-1">{s.credits} Credits Completed</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: OFFICIAL TRANSCRIPT */}
      {activeTab === 'transcript' && (
        <div className="max-w-4xl mx-auto px-4 sm:px-8 mt-8">
          <div className="bg-white p-4 sm:p-8 rounded-2xl border-2 border-slate-300 shadow-lg relative print:m-0 print:border-none">
            {/* Watermark */}
            <div className="border-b-2 border-[#0A2540] pb-4 mb-6 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg sm:text-xl font-black text-[#0A2540]">FORTUNE COLLEGE OF NURSING</h2>
                <div className="text-xs text-[#00A8B5] font-bold">OFFICIAL ACADEMIC TRANSCRIPT OF RECORD</div>
                <div className="text-[10px] text-slate-500">Accredited by National Nursing Council &amp; Collegiate Universities Commission</div>
              </div>
              <div className="sm:text-right font-mono text-xs text-slate-600">
                <div>Document No: TRN-2026-9081</div>
                <div>Date Issued: {new Date().toLocaleDateString()}</div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 text-xs mb-6 p-4 rounded-xl bg-slate-50 border border-slate-200">
              <div><strong>Student Name:</strong> Sarah Jenkins</div>
              <div><strong>Matriculation No:</strong> FCN-2024-089</div>
              <div><strong>Degree Programme:</strong> Bachelor of Nursing Science (B.N.Sc.)</div>
              <div><strong>Current Cumulative GPA:</strong> 3.82 / 5.00 (First Class Honors)</div>
            </div>

            <div className="overflow-x-auto mb-8">
              <table className="w-full min-w-[520px] text-left text-xs">
                <thead className="bg-[#0A2540] text-white uppercase text-[10px]">
                  <tr>
                    <th className="py-2 px-3">Code</th>
                    <th className="py-2 px-3">Course Title</th>
                    <th className="py-2 px-3">Credits</th>
                    <th className="py-2 px-3">Score</th>
                    <th className="py-2 px-3">Grade</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {records.map((r) => (
                    <tr key={r.id}>
                      <td className="py-2 px-3 font-mono font-bold whitespace-nowrap">{r.courseCode}</td>
                      <td className="py-2 px-3">{r.courseTitle}</td>
                      <td className="py-2 px-3">4</td>
                      <td className="py-2 px-3 font-mono">{r.totalScore}</td>
                      <td className="py-2 px-3 font-bold text-teal-800">{r.grade}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="pt-6 border-t-2 border-slate-300 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600">
              <div>
                <div className="font-bold text-[#0A2540]">Dr. Alistair Finch, Ph.D.</div>
                <div>Academic Registrar &amp; Secretary to Senate</div>
              </div>
              <div className="sm:text-right">
                <span className="text-[10px] bg-teal-50 text-[#00A8B5] border border-teal-200 px-3 py-1 rounded font-mono font-bold inline-block">
                  OFFICIAL DIGITAL REGISTRY SEAL
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: LICENSURE CLEARANCE */}
      {activeTab === 'licensure' && (
        <div className="max-w-7xl mx-auto px-4 sm:px-8 mt-8">
          <div className="bg-white p-6 rounded-2xl border border-[#E5EAF0] shadow-xs">
            <h3 className="text-base font-bold text-[#0A2540] mb-2">National Nursing &amp; Midwifery Council Exam Clearance</h3>
            <p className="text-xs text-slate-500 mb-6">Candidate verification list submitted for national Registered Nurse (RN) licensure indexing.</p>
            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs">
              All 48 graduating Year 4 nursing candidates have completed &gt; 1,400 clinical rotation hours, logged 10 certified OSCE competencies, and passed collegiate comprehensive mock exams. 100% eligibility confirmed.
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
