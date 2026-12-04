import React, { useState } from 'react';
import {
  GraduationCap,
  BookOpen,
  Calendar,
  Stethoscope,
  Award,
  Clock,
  Plus,
  CheckCircle2,
  AlertCircle,
  ArrowLeft,
  FileCheck,
  User,
} from 'lucide-react';
import { ClinicalLogbookEntry, ClinicalCompetency, CourseRecord } from '../../types';
import { FirebaseService } from '../../services/firebaseService';

interface StudentPortalProps {
  onBackToSite: () => void;
}

export const StudentPortal: React.FC<StudentPortalProps> = ({ onBackToSite }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'logbook' | 'competencies' | 'courses'>('overview');
  
  const [logbookEntries, setLogbookEntries] = useState<ClinicalLogbookEntry[]>(
    FirebaseService.getLogbookEntries()
  );
  const [competencies, setCompetencies] = useState<ClinicalCompetency[]>(
    FirebaseService.getCompetencies()
  );
  const courses: CourseRecord[] = FirebaseService.getStudentCourses();

  // New Log Entry Modal
  const [showLogModal, setShowLogModal] = useState(false);
  const [newLog, setNewLog] = useState({
    clinicalSite: 'Metropolitan General Hospital',
    wardUnit: 'Medical-Surgical Ward 4B',
    date: new Date().toISOString().split('T')[0],
    hoursSpent: 8,
    procedurePerformed: '',
    patientCategory: 'Adult' as const,
    reflections: '',
    supervisorName: 'Dr. Linda Morris, RN MSN',
  });

  const handleAddLog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLog.procedurePerformed || !newLog.reflections) return;

    const added = FirebaseService.addLogbookEntry({
      studentId: 'STU-2024-001',
      studentName: 'Sarah Jenkins',
      clinicalSite: newLog.clinicalSite,
      wardUnit: newLog.wardUnit,
      date: newLog.date,
      hoursSpent: Number(newLog.hoursSpent),
      procedurePerformed: newLog.procedurePerformed,
      patientCategory: newLog.patientCategory,
      reflections: newLog.reflections,
      supervisorName: newLog.supervisorName,
    });

    setLogbookEntries(FirebaseService.getLogbookEntries());
    setShowLogModal(false);
    setNewLog({
      clinicalSite: 'Metropolitan General Hospital',
      wardUnit: 'Medical-Surgical Ward 4B',
      date: new Date().toISOString().split('T')[0],
      hoursSpent: 8,
      procedurePerformed: '',
      patientCategory: 'Adult',
      reflections: '',
      supervisorName: 'Dr. Linda Morris, RN MSN',
    });
  };

  const totalClinicalHours = logbookEntries.reduce((sum, item) => sum + item.hoursSpent, 0);

  return (
    <div className="min-h-screen bg-[#F5F8FA] pb-16">
      {/* Portal Top Bar */}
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
                Student Academic &amp; Clinical Portal
              </span>
              <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight">
                Sarah Jenkins — Year 3 B.N.Sc.
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs bg-teal-900/60 border border-teal-500/40 text-teal-200 px-3 py-1.5 rounded-lg">
              Matriculation ID: <strong>FCN-2024-089</strong>
            </span>
            <button
              onClick={() => setShowLogModal(true)}
              className="bg-[#00A8B5] hover:bg-[#00929e] text-white text-xs font-semibold px-4 py-2 rounded-lg flex items-center gap-1.5 shadow-sm cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Record Clinical Log</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Tab Navigation */}
      <div className="bg-white border-b border-[#E5EAF0] px-4 sm:px-8 sticky top-0 z-20">
        <div className="max-w-6xl mx-auto flex gap-5 sm:gap-6 text-xs sm:text-sm font-semibold overflow-x-auto whitespace-nowrap">
          {[
            { id: 'overview', label: 'Dashboard & Progress' },
            { id: 'logbook', label: `Clinical Logbook (${logbookEntries.length})` },
            { id: 'competencies', label: 'OSCE Competency Checklist' },
            { id: 'courses', label: 'Semester Courses & Timetable' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`py-3.5 border-b-2 transition-all cursor-pointer shrink-0 ${
                activeTab === tab.id
                  ? 'border-[#00A8B5] text-[#00A8B5]'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        
        {/* TAB 1: OVERVIEW */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Quick Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white p-5 rounded-2xl border border-[#E5EAF0] shadow-2xs">
                <span className="text-xs text-slate-400 font-medium">Logged Clinical Hours</span>
                <div className="text-2xl font-extrabold text-[#0A2540] mt-1">{totalClinicalHours} hrs</div>
                <span className="text-[11px] text-teal-700 font-medium">Target: 1,400 Hours</span>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-[#E5EAF0] shadow-2xs">
                <span className="text-xs text-slate-400 font-medium">Cumulative GPA</span>
                <div className="text-2xl font-extrabold text-[#0A2540] mt-1">3.82 / 4.00</div>
                <span className="text-[11px] text-emerald-700 font-medium">First Class Standing</span>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-[#E5EAF0] shadow-2xs">
                <span className="text-xs text-slate-400 font-medium">Verified Competencies</span>
                <div className="text-2xl font-extrabold text-[#0A2540] mt-1">
                  {competencies.filter((c) => c.status === 'Competent').length} / {competencies.length}
                </div>
                <span className="text-[11px] text-teal-700 font-medium">Clinical Sign-offs</span>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-[#E5EAF0] shadow-2xs">
                <span className="text-xs text-slate-400 font-medium">Tuition &amp; Fees Ledger</span>
                <div className="text-2xl font-extrabold text-emerald-600 mt-1">Cleared</div>
                <span className="text-[11px] text-slate-500">Receipt: FCN-RCP-2026</span>
              </div>
            </div>

            {/* Current Active Posting */}
            <div className="bg-white rounded-2xl p-4 sm:p-6 border border-[#E5EAF0] shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#E5EAF0]">
                <div>
                  <span className="text-xs font-bold text-[#00A8B5] uppercase">Current Rotation</span>
                  <h3 className="text-lg font-bold text-[#0A2540] mt-0.5">
                    Pediatric Acute &amp; Neonatal Care Attachment
                  </h3>
                </div>
                <span className="text-xs bg-teal-50 text-[#00A8B5] font-bold px-3 py-1 rounded-full border border-teal-200 shrink-0">
                  Week 3 of 6
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 text-xs text-slate-600">
                <div>
                  <span className="text-slate-400 block">Host Facility</span>
                  <strong>Children Specialized Teaching Hospital</strong>
                </div>
                <div>
                  <span className="text-slate-400 block">Assigned Clinical Preceptor</span>
                  <strong>Dr. Linda Morris, RN MSN</strong>
                </div>
                <div>
                  <span className="text-slate-400 block">Shift Timing</span>
                  <strong>07:00 – 15:30 (Morning Ward Rounds)</strong>
                </div>
              </div>
            </div>

            {/* Recent Logbook Submissions */}
            <div className="bg-white rounded-2xl p-4 sm:p-6 border border-[#E5EAF0] shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <h3 className="font-bold text-base text-[#0A2540]">Recent Clinical Procedures Logged</h3>
                <button
                  onClick={() => setActiveTab('logbook')}
                  className="text-xs font-semibold text-[#00A8B5] hover:underline"
                >
                  View All Logbook Records →
                </button>
              </div>
              <div className="space-y-3">
                {logbookEntries.slice(0, 3).map((item) => (
                  <div
                    key={item.id}
                    className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs"
                  >
                    <div>
                      <div className="font-bold text-slate-800">{item.procedurePerformed}</div>
                      <div className="text-[11px] text-slate-500 mt-0.5">
                        {item.clinicalSite} · {item.wardUnit} · {item.hoursSpent} Hours on {item.date}
                      </div>
                    </div>
                    <span
                      className={`px-2.5 py-1 rounded-md text-[11px] font-semibold ${
                        item.verificationStatus === 'Verified'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : 'bg-amber-50 text-amber-700 border border-amber-200'
                      }`}
                    >
                      {item.verificationStatus}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: CLINICAL LOGBOOK */}
        {activeTab === 'logbook' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold text-[#0A2540]">Digital Clinical Practicum Logbook</h2>
                <p className="text-xs text-slate-500">
                  Every entry is routed directly to your clinical instructor for verification.
                </p>
              </div>
              <button
                onClick={() => setShowLogModal(true)}
                className="bg-[#00A8B5] hover:bg-[#00929e] text-white text-xs font-semibold px-4 py-2 rounded-lg flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" />
                <span>Add Log Entry</span>
              </button>
            </div>

            <div className="space-y-4">
              {logbookEntries.map((log) => (
                <div
                  key={log.id}
                  className="bg-white rounded-2xl p-5 sm:p-6 border border-[#E5EAF0] shadow-2xs space-y-3"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-bold text-[#00A8B5] uppercase bg-teal-50 px-2 py-0.5 rounded">
                          {log.patientCategory} Patient
                        </span>
                        <span className="text-xs text-slate-400">{log.date}</span>
                      </div>
                      <h3 className="text-base font-bold text-[#0A2540] mt-1">
                        {log.procedurePerformed}
                      </h3>
                      <div className="text-xs text-slate-500 mt-0.5">
                        {log.clinicalSite} · {log.wardUnit} · {log.hoursSpent} Hours Logged
                      </div>
                    </div>

                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold ${
                        log.verificationStatus === 'Verified'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : 'bg-amber-50 text-amber-700 border border-amber-200'
                      }`}
                    >
                      {log.verificationStatus}
                    </span>
                  </div>

                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs text-slate-700">
                    <strong className="block text-slate-500 mb-0.5">Clinical Case Reflection:</strong>
                    {log.reflections}
                  </div>

                  {log.instructorFeedback && (
                    <div className="bg-teal-50/70 p-3 rounded-xl border border-teal-200 text-xs text-teal-900">
                      <strong>Preceptor Feedback ({log.supervisorName}):</strong>{' '}
                      {log.instructorFeedback}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: COMPETENCY CHECKLIST */}
        {activeTab === 'competencies' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-bold text-[#0A2540]">OSCE Clinical Competency Checklist</h2>
              <p className="text-xs text-slate-500">
                Mandatory procedural skills required by national nursing council regulations before graduation.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {competencies.map((comp) => (
                <div
                  key={comp.id}
                  className="bg-white p-5 rounded-2xl border border-[#E5EAF0] shadow-2xs space-y-3"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono font-bold text-slate-400">{comp.code}</span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full font-semibold ${
                        comp.status === 'Competent'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : 'bg-amber-50 text-amber-700 border border-amber-200'
                      }`}
                    >
                      {comp.status}
                    </span>
                  </div>

                  <h3 className="font-bold text-sm text-[#0A2540]">{comp.title}</h3>

                  <div>
                    <div className="flex justify-between text-xs text-slate-500 mb-1">
                      <span>Procedures Logged</span>
                      <span className="font-bold text-slate-800">
                        {comp.completedCount} / {comp.requiredCount}
                      </span>
                    </div>
                    <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#00A8B5]"
                        style={{
                          width: `${Math.min(100, (comp.completedCount / comp.requiredCount) * 100)}%`,
                        }}
                      />
                    </div>
                  </div>

                  {comp.verifiedBy && (
                    <div className="text-[11px] text-slate-400 pt-1 border-t border-slate-100">
                      Verified by: {comp.verifiedBy} on {comp.verifiedDate}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: COURSES */}
        {activeTab === 'courses' && (
          <div className="bg-white rounded-2xl p-4 sm:p-6 border border-[#E5EAF0] shadow-xs space-y-4">
            <h2 className="text-xl font-bold text-[#0A2540]">Enrolled Semester Courses</h2>
            <div className="divide-y divide-slate-100">
              {courses.map((course, idx) => (
                <div key={idx} className="py-3.5 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
                  <div className="min-w-0">
                    <div className="font-bold text-[#0A2540]">
                      {course.code}: {course.title}
                    </div>
                    <div className="text-xs text-slate-400 mt-0.5">
                      {course.creditUnits} Credit Units · {course.semester}
                    </div>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-md text-xs font-bold shrink-0 ${
                      course.status === 'Passed'
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : 'bg-teal-50 text-[#00A8B5] border border-teal-200'
                    }`}
                  >
                    {course.grade ? `Grade: ${course.grade}` : course.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

      {/* Add Logbook Entry Modal */}
      {showLogModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
          <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl border border-[#E5EAF0] p-4 sm:p-6 space-y-4 animate-in fade-in max-h-[92vh] overflow-y-auto my-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-bold text-base text-[#0A2540]">Record Bedside Clinical Procedure</h3>
              <button onClick={() => setShowLogModal(false)} className="text-slate-400 hover:text-slate-700">
                ✕
              </button>
            </div>

            <form onSubmit={handleAddLog} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Procedure Performed</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Wound Debridement & Sterile Dressing"
                  value={newLog.procedurePerformed}
                  onChange={(e) => setNewLog({ ...newLog, procedurePerformed: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Hospital / Site</label>
                  <input
                    type="text"
                    required
                    value={newLog.clinicalSite}
                    onChange={(e) => setNewLog({ ...newLog, clinicalSite: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Ward / Unit</label>
                  <input
                    type="text"
                    required
                    value={newLog.wardUnit}
                    onChange={(e) => setNewLog({ ...newLog, wardUnit: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Patient Classification</label>
                  <select
                    value={newLog.patientCategory}
                    onChange={(e) => setNewLog({ ...newLog, patientCategory: e.target.value as any })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200"
                  >
                    <option value="Adult">Adult Medical-Surgical</option>
                    <option value="Pediatric">Pediatric</option>
                    <option value="Obstetric">Obstetric / Maternal</option>
                    <option value="Geriatric">Geriatric</option>
                    <option value="Trauma">Trauma &amp; Emergency</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Clinical Hours</label>
                  <input
                    type="number"
                    min={1}
                    max={16}
                    value={newLog.hoursSpent}
                    onChange={(e) => setNewLog({ ...newLog, hoursSpent: Number(e.target.value) })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Clinical Reflection &amp; Outcome</label>
                <textarea
                  rows={3}
                  required
                  placeholder="Describe your assessment, patient reaction, aseptic adherence, and insights..."
                  value={newLog.reflections}
                  onChange={(e) => setNewLog({ ...newLog, reflections: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 resize-none"
                />
              </div>

              <div className="pt-2 flex flex-wrap justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowLogModal(false)}
                  className="px-4 py-2 border border-slate-200 rounded-lg font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-[#00A8B5] hover:bg-[#00929e] text-white px-5 py-2 rounded-lg font-bold"
                >
                  Submit for Preceptor Sign-off
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
