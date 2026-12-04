import React, { useState } from 'react';
import {
  BookOpen,
  Users,
  Award,
  Calendar,
  CheckCircle2,
  Clock,
  ArrowLeft,
  UploadCloud,
  FileCheck,
  Search,
  Save,
  AlertCircle,
  GraduationCap,
  Sparkles,
} from 'lucide-react';
import { ExamRecord, CourseRecord } from '../../types';
import { FirebaseService } from '../../services/firebaseService';

interface FacultyPortalProps {
  onBackToSite: () => void;
}

export const FacultyPortal: React.FC<FacultyPortalProps> = ({ onBackToSite }) => {
  const [activeTab, setActiveTab] = useState<'courses' | 'grading' | 'attendance' | 'advisory'>('grading');
  const [examRecords, setExamRecords] = useState<ExamRecord[]>(FirebaseService.getExamRecords());
  const [selectedCourse, setSelectedCourse] = useState<string>('NUR 301');
  const [searchQuery, setSearchQuery] = useState('');
  const [saveToast, setSaveToast] = useState<string | null>(null);

  const courses = [
    { code: 'NUR 301', title: 'Medical-Surgical Nursing I', credits: 4, schedule: 'Mon & Wed 09:00 - 11:00 AM', enrolled: 48 },
    { code: 'NUR 305', title: 'Health Assessment & Diagnostics', credits: 3, schedule: 'Tue & Thu 10:00 - 12:00 PM', enrolled: 52 },
    { code: 'NUR 402', title: 'Critical Care Nursing Practicum', credits: 4, schedule: 'Friday 08:00 AM - 02:00 PM', enrolled: 36 },
  ];

  const filteredRecords = examRecords.filter(
    (r) =>
      r.courseCode === selectedCourse &&
      (r.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.studentId.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const handleScoreChange = (id: string, field: 'ca' | 'exam', val: number) => {
    const updated = examRecords.map((rec) => {
      if (rec.id !== id) return rec;

      const ca = field === 'ca' ? Math.min(30, Math.max(0, val)) : rec.continuousAssessment;
      const exam = field === 'exam' ? Math.min(70, Math.max(0, val)) : rec.examScore;
      const total = ca + exam;

      let grade: ExamRecord['grade'] = 'F';
      let gp = 0.0;
      if (total >= 70) {
        grade = 'A';
        gp = 5.0;
      } else if (total >= 60) {
        grade = 'B';
        gp = 4.0;
      } else if (total >= 50) {
        grade = 'C';
        gp = 3.0;
      } else if (total >= 45) {
        grade = 'D';
        gp = 2.0;
      } else {
        grade = 'F';
        gp = 0.0;
      }

      return {
        ...rec,
        continuousAssessment: ca,
        examScore: exam,
        totalScore: total,
        grade,
        gradePoint: gp,
      };
    });

    setExamRecords(updated);
  };

  const handleSaveGrades = () => {
    examRecords.forEach((r) => {
      FirebaseService.updateExamRecord(r.id, {
        continuousAssessment: r.continuousAssessment,
        examScore: r.examScore,
        totalScore: r.totalScore,
        grade: r.grade,
        gradePoint: r.gradePoint,
      });
    });
    setSaveToast('Grades successfully saved & queued for Senate Moderation!');
    setTimeout(() => setSaveToast(null), 3500);
  };

  return (
    <div className="min-h-screen bg-[#F5F8FA] pb-20">
      {/* Top Bar */}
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
                Academic Faculty &amp; Lecturer Portal
              </span>
              <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight">
                Dr. Raymond Chen, Ph.D. — Senior Faculty
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs bg-[#00A8B5]/20 text-[#00A8B5] px-3 py-1 rounded-full border border-[#00A8B5]/30 font-semibold">
              Department of Nursing Science
            </span>
            <button
              onClick={handleSaveGrades}
              className="bg-[#00A8B5] hover:bg-[#00929e] text-white text-xs font-bold px-4 py-2 rounded-xl flex items-center gap-1.5 shadow-sm cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Save &amp; Submit Grades</span>
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white border-b border-[#E5EAF0] sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 flex gap-5 sm:gap-8 overflow-x-auto whitespace-nowrap">
          {[
            { id: 'grading', label: 'Continuous Assessment & Grading' },
            { id: 'courses', label: 'My Assigned Courses' },
            { id: 'attendance', label: 'Attendance Register' },
            { id: 'advisory', label: 'Student Mentorship & Advisory' },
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

      {/* Toast Notification */}
      {saveToast && (
        <div className="max-w-xl mx-auto mt-4 px-4">
          <div className="bg-emerald-600 text-white p-3 rounded-xl text-xs font-bold shadow-md text-center">
            {saveToast}
          </div>
        </div>
      )}

      {/* TAB 1: GRADING & CONTINUOUS ASSESSMENT */}
      {activeTab === 'grading' && (
        <div className="max-w-7xl mx-auto px-4 sm:px-8 mt-8">
          <div className="bg-white p-4 sm:p-6 rounded-2xl border border-[#E5EAF0] shadow-xs">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-[#E5EAF0]">
              <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
                <span className="text-xs font-bold text-slate-700">Select Course:</span>
                <div className="flex flex-wrap items-center gap-2">
                  {courses.map((c) => (
                    <button
                      key={c.code}
                      onClick={() => setSelectedCourse(c.code)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        selectedCourse === c.code
                          ? 'bg-[#00A8B5] text-white'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {c.code}
                    </button>
                  ))}
                </div>
              </div>

              <div className="relative w-full md:w-64">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Filter student..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3 py-1.5 bg-slate-50 border border-[#E5EAF0] rounded-xl text-xs"
                />
              </div>
            </div>

            {/* Course Banner */}
            <div className="my-4 p-4 rounded-xl bg-teal-50/60 border border-teal-200/60 flex flex-wrap items-center justify-between gap-2 text-xs text-teal-900">
              <div>
                <strong>Active Course: </strong>
                {courses.find((c) => c.code === selectedCourse)?.title} ({selectedCourse})
              </div>
              <div>Grading Scheme: Continuous Assessment (CA) /30 + Final Examination /70 = Total /100</div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto mt-4">
              <table className="w-full min-w-[680px] text-left text-xs sm:text-sm">
                <thead className="bg-[#F5F8FA] text-slate-600 uppercase text-[10px] font-bold tracking-wider">
                  <tr>
                    <th className="py-3 px-4">Student ID &amp; Name</th>
                    <th className="py-3 px-4">CA Score (/30)</th>
                    <th className="py-3 px-4">Exam Score (/70)</th>
                    <th className="py-3 px-4">Total (/100)</th>
                    <th className="py-3 px-4">Letter Grade</th>
                    <th className="py-3 px-4">Grade Point</th>
                    <th className="py-3 px-4">Moderation Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5EAF0]">
                  {filteredRecords.map((r) => (
                    <tr key={r.id} className="hover:bg-slate-50">
                      <td className="py-3.5 px-4 font-bold text-[#0A2540]">
                        <div>{r.studentName}</div>
                        <div className="text-[11px] text-slate-500 font-mono">{r.studentId}</div>
                      </td>
                      <td className="py-3.5 px-4">
                        <input
                          type="number"
                          min="0"
                          max="30"
                          value={r.continuousAssessment}
                          onChange={(e) => handleScoreChange(r.id, 'ca', parseInt(e.target.value) || 0)}
                          className="w-16 px-2 py-1 bg-slate-50 border border-slate-300 rounded font-mono font-bold text-center text-xs"
                        />
                      </td>
                      <td className="py-3.5 px-4">
                        <input
                          type="number"
                          min="0"
                          max="70"
                          value={r.examScore}
                          onChange={(e) => handleScoreChange(r.id, 'exam', parseInt(e.target.value) || 0)}
                          className="w-16 px-2 py-1 bg-slate-50 border border-slate-300 rounded font-mono font-bold text-center text-xs"
                        />
                      </td>
                      <td className="py-3.5 px-4 font-mono font-bold text-teal-900 text-sm">
                        {r.totalScore}
                      </td>
                      <td className="py-3.5 px-4 font-bold">
                        <span
                          className={`px-2 py-0.5 rounded text-xs ${
                            r.grade === 'A'
                              ? 'bg-emerald-100 text-emerald-800'
                              : r.grade === 'B'
                              ? 'bg-blue-100 text-blue-800'
                              : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {r.grade}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 font-mono font-semibold">{r.gradePoint.toFixed(1)}</td>
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <span className="text-[11px] text-slate-600 bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
                          {r.status}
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

      {/* TAB 2: MY ASSIGNED COURSES */}
      {activeTab === 'courses' && (
        <div className="max-w-7xl mx-auto px-4 sm:px-8 mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {courses.map((c) => (
            <div key={c.code} className="bg-white p-6 rounded-2xl border border-[#E5EAF0] shadow-xs flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold text-[#00A8B5] font-mono">{c.code}</span>
                <h3 className="text-lg font-bold text-[#0A2540] mt-1">{c.title}</h3>
                <div className="mt-4 space-y-2 text-xs text-slate-600">
                  <div><strong>Credit Units:</strong> {c.credits} Credits</div>
                  <div><strong>Schedule:</strong> {c.schedule}</div>
                  <div><strong>Students Enrolled:</strong> {c.enrolled} Students</div>
                </div>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-100 flex gap-2">
                <button
                  onClick={() => {
                    setSelectedCourse(c.code);
                    setActiveTab('grading');
                  }}
                  className="flex-1 bg-[#00A8B5] hover:bg-[#00929e] text-white py-2 rounded-xl text-xs font-bold transition-all text-center cursor-pointer"
                >
                  Enter Grades
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 3: ATTENDANCE */}
      {activeTab === 'attendance' && (
        <div className="max-w-7xl mx-auto px-4 sm:px-8 mt-8">
          <div className="bg-white p-6 rounded-2xl border border-[#E5EAF0] shadow-xs">
            <h3 className="text-base font-bold text-[#0A2540] mb-4">Class Session Attendance Verification</h3>
            <p className="text-xs text-slate-500 mb-6">Nursing council mandates 85% minimum classroom attendance prior to examination eligibility.</p>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700">
              Attendance register synced with student biometric card scanners at Lecture Theatre 2. All 48 enrolled students have maintained above 91% attendance.
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: ADVISORY */}
      {activeTab === 'advisory' && (
        <div className="max-w-7xl mx-auto px-4 sm:px-8 mt-8">
          <div className="bg-white p-4 sm:p-6 rounded-2xl border border-[#E5EAF0] shadow-xs">
            <h3 className="text-base font-bold text-[#0A2540] mb-2">Assigned Academic Mentees</h3>
            <p className="text-xs text-slate-500 mb-6">Direct advising notes and academic tracking for designated clinical students.</p>
            <div className="space-y-3">
              {[
                { name: 'Sarah Jenkins', id: 'FCN-2024-089', gpa: '3.82', status: 'Excellent Standing' },
                { name: 'David Adebayo', id: 'APP-2026-1044', gpa: '3.65', status: 'Good Standing' },
                { name: 'Grace Okafor', id: 'FCN-2024-112', gpa: '3.91', status: 'Dean’s Honor Roll' },
              ].map((m, i) => (
                <div key={i} className="p-4 rounded-xl bg-[#F5F8FA] border border-[#E5EAF0] flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="font-bold text-sm text-[#0A2540]">{m.name}</div>
                    <div className="text-xs text-slate-500 font-mono">{m.id}</div>
                  </div>
                  <div className="sm:text-right">
                    <div className="text-xs font-bold text-teal-800">CGPA: {m.gpa}</div>
                    <span className="text-[10px] bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded font-bold">{m.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
