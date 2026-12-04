import React, { useState } from 'react';
import {
  Stethoscope,
  CheckCircle2,
  AlertCircle,
  Users,
  Building2,
  Calendar,
  Clock,
  ArrowLeft,
  Check,
  X,
  FileCheck,
  MessageSquare,
} from 'lucide-react';
import { ClinicalLogbookEntry, ClinicalCompetency } from '../../types';
import { FirebaseService } from '../../services/firebaseService';

interface ClinicalInstructorPortalProps {
  onBackToSite: () => void;
}

export const ClinicalInstructorPortal: React.FC<ClinicalInstructorPortalProps> = ({
  onBackToSite,
}) => {
  const [entries, setEntries] = useState<ClinicalLogbookEntry[]>(
    FirebaseService.getLogbookEntries()
  );
  const [competencies, setCompetencies] = useState<ClinicalCompetency[]>(
    FirebaseService.getCompetencies()
  );

  const [feedbackDraft, setFeedbackDraft] = useState<Record<string, string>>({});

  const handleVerify = (id: string, approved: boolean) => {
    const feedback = feedbackDraft[id] || (approved ? 'Skill verified at satisfactory level.' : 'Needs re-demonstration in simulation lab.');
    FirebaseService.verifyLogbookEntry(id, approved ? 'Verified' : 'Needs Revision', feedback);
    setEntries(FirebaseService.getLogbookEntries());
  };

  const handleSignOffCompetency = (compId: string) => {
    FirebaseService.updateCompetency(compId, {
      status: 'Competent',
      completedCount: competencies.find((c) => c.id === compId)?.requiredCount || 20,
      verifiedDate: new Date().toISOString().split('T')[0],
      verifiedBy: 'Dr. Linda Morris, RN MSN',
    });
    setCompetencies(FirebaseService.getCompetencies());
  };

  const pendingCount = entries.filter((e) => e.verificationStatus === 'Pending Review').length;

  return (
    <div className="min-h-screen bg-[#F5F8FA] pb-16">
      {/* Top Header */}
      <div className="bg-[#0A2540] text-white py-6 px-4 sm:px-8 border-b border-slate-800">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={onBackToSite}
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
              title="Return to Public Site"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div>
              <span className="text-[11px] font-bold text-[#00A8B5] uppercase tracking-wider">
                Clinical Preceptor &amp; Evaluation Suite
              </span>
              <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight">
                Dr. Linda Morris, RN MSN — Lead Preceptor
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs bg-amber-500/20 border border-amber-400/40 text-amber-200 px-3 py-1.5 rounded-lg">
              Pending Logbook Approvals: <strong>{pendingCount}</strong>
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-8">
        
        {/* Quick Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-[#E5EAF0] shadow-2xs">
            <span className="text-xs text-slate-400 font-medium">Assigned Student Cohort</span>
            <div className="text-2xl font-extrabold text-[#0A2540] mt-1">14 Students</div>
            <span className="text-[11px] text-teal-700 font-medium">Metropolitan General Ward 4B</span>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-[#E5EAF0] shadow-2xs">
            <span className="text-xs text-slate-400 font-medium">Pending Logbook Submissions</span>
            <div className="text-2xl font-extrabold text-amber-600 mt-1">{pendingCount} Entries</div>
            <span className="text-[11px] text-slate-500">Requires preceptor sign-off</span>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-[#E5EAF0] shadow-2xs">
            <span className="text-xs text-slate-400 font-medium">Active Rotation Phase</span>
            <div className="text-2xl font-extrabold text-[#00A8B5] mt-1">Pediatric &amp; Acute</div>
            <span className="text-[11px] text-slate-500">Week 3 / 6 Completed</span>
          </div>
        </div>

        {/* Section 1: Pending Student Logbook Submissions */}
        <div className="bg-white rounded-2xl p-4 sm:p-6 border border-[#E5EAF0] shadow-xs space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E5EAF0]">
            <div>
              <h2 className="text-lg font-bold text-[#0A2540]">
                Student Bedside Logbook Submissions
              </h2>
              <p className="text-xs text-slate-500">
                Review procedural technique, patient safety compliance, and approve direct clinical hours.
              </p>
            </div>
            <span className="text-xs bg-slate-100 text-slate-700 px-3 py-1 rounded-full font-semibold shrink-0">
              Total Logs: {entries.length}
            </span>
          </div>

          <div className="space-y-4">
            {entries.map((item) => (
              <div
                key={item.id}
                className="p-4 sm:p-5 rounded-xl border border-slate-200 bg-slate-50 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="text-xs font-bold text-[#00A8B5]">{item.studentName}</span>
                    <span className="text-xs text-slate-400 ml-2">({item.studentId})</span>
                    <h3 className="text-base font-bold text-[#0A2540] mt-0.5">
                      {item.procedurePerformed}
                    </h3>
                    <div className="text-xs text-slate-500">
                      {item.clinicalSite} · {item.wardUnit} · {item.hoursSpent} Hours · {item.date}
                    </div>
                  </div>

                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold ${
                      item.verificationStatus === 'Verified'
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : item.verificationStatus === 'Needs Revision'
                        ? 'bg-rose-50 text-rose-700 border border-rose-200'
                        : 'bg-amber-50 text-amber-700 border border-amber-200'
                    }`}
                  >
                    {item.verificationStatus}
                  </span>
                </div>

                <div className="bg-white p-3 rounded-lg border border-slate-200 text-xs text-slate-700">
                  <span className="font-semibold text-slate-500 block mb-1">Student Reflection:</span>
                  {item.reflections}
                </div>

                {item.verificationStatus === 'Pending Review' ? (
                  <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                    <input
                      type="text"
                      placeholder="Add instructor feedback (e.g. Excellent sterile technique maintained)..."
                      value={feedbackDraft[item.id] || ''}
                      onChange={(e) =>
                        setFeedbackDraft({ ...feedbackDraft, [item.id]: e.target.value })
                      }
                      className="w-full sm:flex-1 text-xs px-3 py-2 bg-white rounded-lg border border-slate-300"
                    />
                    <div className="flex flex-wrap gap-2 w-full sm:w-auto">
                      <button
                        onClick={() => handleVerify(item.id, true)}
                        className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-4 py-2 rounded-lg flex items-center gap-1 shrink-0"
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>Approve &amp; Sign</span>
                      </button>
                      <button
                        onClick={() => handleVerify(item.id, false)}
                        className="bg-rose-100 hover:bg-rose-200 text-rose-800 text-xs font-bold px-3 py-2 rounded-lg shrink-0"
                      >
                        Flag Revision
                      </button>
                    </div>
                  </div>
                ) : (
                  item.instructorFeedback && (
                    <div className="text-xs text-slate-600 bg-teal-50/50 p-2 rounded-lg border border-teal-100">
                      <strong>Instructor Sign-off Remark:</strong> {item.instructorFeedback}
                    </div>
                  )
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Section 2: OSCE Clinical Competency Sign-off Matrix */}
        <div className="bg-white rounded-2xl p-4 sm:p-6 border border-[#E5EAF0] shadow-xs space-y-4">
          <div>
            <h2 className="text-lg font-bold text-[#0A2540]">
              OSCE Competency Evaluation &amp; Council Clearance
            </h2>
            <p className="text-xs text-slate-500">
              Formally endorse clinical competencies for board examination licensing eligibility.
            </p>
          </div>

          <div className="divide-y divide-slate-100">
            {competencies.map((c) => (
              <div key={c.id} className="py-3.5 flex flex-wrap items-center justify-between gap-3 text-xs">
                <div>
                  <div className="font-bold text-[#0A2540]">{c.title}</div>
                  <div className="text-slate-400 text-[11px]">
                    Category: {c.category} · Target: {c.requiredCount} procedures
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span
                    className={`px-2.5 py-0.5 rounded-full font-semibold ${
                      c.status === 'Competent'
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : 'bg-amber-50 text-amber-700 border border-amber-200'
                    }`}
                  >
                    {c.status}
                  </span>
                  {c.status !== 'Competent' && (
                    <button
                      onClick={() => handleSignOffCompetency(c.id)}
                      className="bg-[#00A8B5] hover:bg-[#00929e] text-white text-[11px] font-bold px-3 py-1.5 rounded-lg"
                    >
                      Sign Off Competency
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
