import React, { useState } from 'react';
import {
  FileText,
  Users,
  Calendar,
  CheckCircle2,
  Clock,
  ArrowLeft,
  Search,
  Filter,
  Mail,
  Phone,
  AlertCircle,
  FileCheck,
  Send,
  Eye,
  Award,
} from 'lucide-react';
import { AdmissionApplication, ProgrammeInquiry } from '../../types';
import { FirebaseService } from '../../services/firebaseService';

interface AdmissionsOfficerPortalProps {
  onBackToSite: () => void;
}

export const AdmissionsOfficerPortal: React.FC<AdmissionsOfficerPortalProps> = ({ onBackToSite }) => {
  const [activeTab, setActiveTab] = useState<'applications' | 'inquiries' | 'interviews' | 'letters'>('applications');
  const [applications, setApplications] = useState<AdmissionApplication[]>(FirebaseService.getApplications());
  const [inquiries, setInquiries] = useState<ProgrammeInquiry[]>(FirebaseService.getInquiries());
  const [selectedApp, setSelectedApp] = useState<AdmissionApplication | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleUpdateStatus = (appId: string, newStatus: AdmissionApplication['status']) => {
    FirebaseService.updateApplication(appId, { status: newStatus });
    setApplications(FirebaseService.getApplications());
    triggerToast(`Application ${appId} status updated to ${newStatus}`);
  };

  const handleScheduleInterview = (appId: string, date: string) => {
    FirebaseService.updateApplication(appId, {
      status: 'Interview Scheduled',
      interviewDate: date,
      admissionRemarks: `Formal interview scheduled on ${date}. Panel assigned.`,
    });
    setApplications(FirebaseService.getApplications());
    triggerToast(`Interview scheduled for candidate on ${date}`);
  };

  const handleInquiryStatus = (id: string, status: ProgrammeInquiry['status']) => {
    FirebaseService.updateInquiry(id, { status });
    setInquiries(FirebaseService.getInquiries());
    triggerToast(`Inquiry marked as ${status}`);
  };

  const filteredApps = applications.filter((a) => {
    const matchesStatus = statusFilter === 'All' || a.status === statusFilter;
    const matchesSearch =
      a.applicantName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.programmeName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.id.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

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
                Admissions &amp; Enrollment Management
              </span>
              <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight">
                Admissions Officer Dashboard
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs bg-teal-500/20 text-teal-300 px-3 py-1 rounded-full border border-teal-500/30 font-semibold">
              2026/2027 Admissions Cycle
            </span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white border-b border-[#E5EAF0] sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 flex gap-5 sm:gap-8 overflow-x-auto whitespace-nowrap">
          {[
            { id: 'applications', label: `Applications (${applications.length})` },
            { id: 'inquiries', label: `Lead Pipeline (${inquiries.length})` },
            { id: 'interviews', label: 'Oral Interview Roster' },
            { id: 'letters', label: 'Admission Letters' },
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

      {/* TAB 1: APPLICATIONS */}
      {activeTab === 'applications' && (
        <div className="max-w-7xl mx-auto px-4 sm:px-8 mt-8">
          <div className="bg-white p-4 sm:p-6 rounded-2xl border border-[#E5EAF0] shadow-xs">
            {/* Filters */}
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-[#E5EAF0]">
              <div className="relative w-full md:w-80">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search by name, email, or application ID..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-[#E5EAF0] rounded-xl text-xs"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {['All', 'Submitted', 'Under Screening', 'Interview Scheduled', 'Offered', 'Accepted'].map((st) => (
                  <button
                    key={st}
                    onClick={() => setStatusFilter(st)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      statusFilter === st
                        ? 'bg-[#00A8B5] text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            {/* Applications List */}
            <div className="overflow-x-auto mt-6">
              <table className="w-full min-w-[740px] text-left text-xs sm:text-sm">
                <thead className="bg-[#F5F8FA] text-slate-600 uppercase text-[10px] font-bold tracking-wider">
                  <tr>
                    <th className="py-3 px-4">Applicant &amp; ID</th>
                    <th className="py-3 px-4">Target Programme</th>
                    <th className="py-3 px-4">Date Submitted</th>
                    <th className="py-3 px-4">Credentials</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5EAF0]">
                  {filteredApps.map((app) => (
                    <tr key={app.id} className="hover:bg-slate-50">
                      <td className="py-3.5 px-4 font-bold text-[#0A2540]">
                        <div>{app.applicantName}</div>
                        <div className="text-[11px] text-slate-500 font-mono">{app.id} • {app.email}</div>
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="font-semibold text-slate-700">{app.programmeName}</span>
                        <div className="text-[11px] text-slate-500">{app.entryType}</div>
                      </td>
                      <td className="py-3.5 px-4 text-slate-600">{app.submissionDate}</td>
                      <td className="py-3.5 px-4">
                        <span className="text-[10px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded font-mono">
                          {app.uploadedDocuments?.length || 0} Docs Verified
                        </span>
                      </td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                            app.status === 'Accepted'
                              ? 'bg-emerald-50 text-emerald-700'
                              : app.status === 'Offered'
                              ? 'bg-teal-50 text-[#00A8B5]'
                              : 'bg-amber-50 text-amber-700'
                          }`}
                        >
                          {app.status}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right whitespace-nowrap space-x-1.5">
                        <button
                          onClick={() => setSelectedApp(app)}
                          className="bg-slate-100 hover:bg-[#00A8B5] hover:text-white text-slate-700 px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer"
                        >
                          Review Dossier
                        </button>
                        {app.status === 'Under Screening' && (
                          <button
                            onClick={() => handleScheduleInterview(app.id, '2026-10-15 10:00 AM')}
                            className="bg-amber-100 hover:bg-amber-200 text-amber-900 px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer"
                          >
                            Set Interview
                          </button>
                        )}
                        {app.status === 'Interview Scheduled' && (
                          <button
                            onClick={() => handleUpdateStatus(app.id, 'Offered')}
                            className="bg-teal-100 hover:bg-teal-200 text-teal-900 px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer"
                          >
                            Issue Offer
                          </button>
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

      {/* TAB 2: INQUIRIES */}
      {activeTab === 'inquiries' && (
        <div className="max-w-7xl mx-auto px-4 sm:px-8 mt-8">
          <div className="bg-white p-4 sm:p-6 rounded-2xl border border-[#E5EAF0] shadow-xs">
            <h3 className="text-base font-bold text-[#0A2540] mb-4">Prospective Student Inquiries (Lead Pipeline)</h3>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-left text-xs sm:text-sm">
                <thead className="bg-[#F5F8FA] text-slate-600 uppercase text-[10px] font-bold tracking-wider">
                  <tr>
                    <th className="py-3 px-4">Contact Person</th>
                    <th className="py-3 px-4">Programme Requested</th>
                    <th className="py-3 px-4">Message Summary</th>
                    <th className="py-3 px-4">Date Received</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5EAF0]">
                  {inquiries.map((inq) => (
                    <tr key={inq.id} className="hover:bg-slate-50">
                      <td className="py-3.5 px-4 font-bold text-[#0A2540]">
                        <div>{inq.fullName}</div>
                        <div className="text-[11px] text-slate-500">{inq.email} • {inq.phone}</div>
                      </td>
                      <td className="py-3.5 px-4 font-semibold text-slate-700">{inq.programmeName}</td>
                      <td className="py-3.5 px-4 text-slate-600 max-w-xs truncate">{inq.message}</td>
                      <td className="py-3.5 px-4 text-slate-500 text-xs">{inq.createdAt}</td>
                      <td className="py-3.5 px-4">
                        <span className="text-[10px] bg-teal-50 text-[#00A8B5] font-bold px-2 py-0.5 rounded">
                          {inq.status}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right whitespace-nowrap">
                        <button
                          onClick={() => handleInquiryStatus(inq.id, 'Contacted')}
                          className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-2 py-1 rounded text-xs font-semibold cursor-pointer"
                        >
                          Mark Contacted
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: INTERVIEWS */}
      {activeTab === 'interviews' && (
        <div className="max-w-7xl mx-auto px-4 sm:px-8 mt-8">
          <div className="bg-white p-4 sm:p-6 rounded-2xl border border-[#E5EAF0] shadow-xs">
            <h3 className="text-base font-bold text-[#0A2540] mb-2">Faculty Interview Screening Panels</h3>
            <p className="text-xs text-slate-500 mb-6">Oral interview appointments scheduled with candidate nursing panels.</p>
            <div className="space-y-4">
              {applications.filter((a) => a.interviewDate || a.status === 'Interview Scheduled').map((a) => (
                <div key={a.id} className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <div className="font-bold text-[#0A2540]">{a.applicantName} ({a.id})</div>
                    <div className="text-xs text-[#00A8B5] font-semibold">{a.programmeName}</div>
                    <div className="text-xs text-slate-500 mt-1">Appointment: {a.interviewDate || 'October 15, 2026 - 10:00 AM'}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleUpdateStatus(a.id, 'Offered')}
                      className="bg-[#00A8B5] hover:bg-[#00929e] text-white px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer"
                    >
                      Recommend Admission Offer
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: ADMISSION LETTERS */}
      {activeTab === 'letters' && (
        <div className="max-w-7xl mx-auto px-4 sm:px-8 mt-8">
          <div className="bg-white p-4 sm:p-8 rounded-2xl border border-[#E5EAF0] shadow-xs max-w-3xl mx-auto">
            <div className="border-b-2 border-[#0A2540] pb-4 mb-6 text-center">
              <h2 className="text-xl font-black text-[#0A2540] uppercase tracking-wider">Fortune College of Nursing</h2>
              <div className="text-xs text-[#00A8B5] font-bold">Office of the Registrar &amp; Admissions Committee</div>
              <div className="text-[11px] text-slate-500 mt-1">Provisional Letter of Admission &amp; Matriculation Offer</div>
            </div>

            <div className="space-y-4 text-xs text-slate-700 leading-relaxed">
              <p>Dear <strong>David Adebayo</strong>,</p>
              <p>
                We are pleased to inform you that upon the recommendation of the Admissions Committee, you have been offered provisional admission into Fortune College of Nursing for the <strong>Bachelor of Nursing Science (B.N.Sc.)</strong> programme for the 2026/2027 Academic Session.
              </p>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <div className="font-bold text-[#0A2540] mb-2">Registration &amp; Enrollment Terms:</div>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Acceptance Fee Deposit: Due within 14 calendar days via Student Portal.</li>
                  <li>Medical &amp; Immunization Clearance: Hepatitis B 3-dose series &amp; TB Mantoux screening required before clinical rotations.</li>
                  <li>Orientation &amp; White Coat Induction: November 2, 2026 at Main Auditorium.</li>
                </ul>
              </div>
              <p>Signed,</p>
              <div>
                <strong>Prof. Arthur Vance, Ph.D. RN</strong>
                <div className="text-slate-500">Provost, Fortune College of Nursing</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Review Dossier Modal */}
      {selectedApp && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-3 sm:p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-xl w-full p-4 sm:p-6 border border-slate-200 shadow-xl animate-in zoom-in-95 max-h-[92vh] overflow-y-auto my-auto">
            <h3 className="text-lg font-bold text-[#0A2540] mb-2">Applicant Academic Dossier</h3>
            <div className="space-y-3 text-xs text-slate-700">
              <div><strong>Name:</strong> {selectedApp.applicantName}</div>
              <div className="break-words"><strong>Email:</strong> {selectedApp.email} | <strong>Phone:</strong> {selectedApp.phone}</div>
              <div><strong>Programme:</strong> {selectedApp.programmeName} ({selectedApp.entryType})</div>
              <div><strong>Current Status:</strong> {selectedApp.status}</div>

              <div className="mt-4 p-3 bg-slate-50 rounded-xl">
                <strong className="block mb-1 text-[#0A2540]">Verified Credentials:</strong>
                <ul className="list-disc pl-5 space-y-1 text-slate-600">
                  <li>Secondary School Leaving Certificate (O/Levels - 5 Credits)</li>
                  <li>WAEC Official Transcript verified via Council Portal</li>
                  <li>Passport Photograph &amp; Birth Certificate Verified</li>
                </ul>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap justify-end gap-2">
              <button
                onClick={() => setSelectedApp(null)}
                className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-4 py-2 rounded-xl text-xs font-bold cursor-pointer"
              >
                Close
              </button>
              <button
                onClick={() => {
                  handleUpdateStatus(selectedApp.id, 'Offered');
                  setSelectedApp(null);
                }}
                className="bg-[#00A8B5] hover:bg-[#00929e] text-white px-4 py-2 rounded-xl text-xs font-bold cursor-pointer"
              >
                Approve &amp; Issue Offer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
