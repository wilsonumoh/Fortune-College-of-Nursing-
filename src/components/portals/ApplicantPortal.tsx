import React, { useState } from 'react';
import {
  FileText,
  CheckCircle2,
  Clock,
  Calendar,
  UploadCloud,
  FileCheck,
  AlertCircle,
  ArrowLeft,
  Award,
} from 'lucide-react';
import { AdmissionApplication } from '../../types';
import { FirebaseService } from '../../services/firebaseService';

interface ApplicantPortalProps {
  onBackToSite: () => void;
  onOpenApply: () => void;
}

export const ApplicantPortal: React.FC<ApplicantPortalProps> = ({ onBackToSite, onOpenApply }) => {
  const [applications, setApplications] = useState<AdmissionApplication[]>(
    FirebaseService.getApplications()
  );

  const activeApp = applications[0];

  const handleAcceptOffer = (appId: string) => {
    FirebaseService.updateApplication(appId, {
      status: 'Accepted',
      admissionRemarks: 'Offer formally accepted by candidate. Matriculation invoice issued.',
    });
    setApplications(FirebaseService.getApplications());
  };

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
                Admissions Portal
              </span>
              <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight">
                Applicant Tracking &amp; Credential Verification
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs text-slate-300">
              Welcome, <strong className="text-white">{activeApp?.applicantName || 'David Adebayo'}</strong>
            </span>
            <button
              onClick={onOpenApply}
              className="bg-[#00A8B5] hover:bg-[#00929e] text-white text-xs font-semibold px-4 py-2 rounded-lg"
            >
              New Application
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        {activeApp ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Left 2 Cols: Application Details & Journey Status */}
            <div className="lg:col-span-2 space-y-6">
              {/* Application Summary Card */}
              <div className="bg-white rounded-2xl p-4 sm:p-6 border border-[#E5EAF0] shadow-xs">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#E5EAF0]">
                  <div>
                    <span className="text-[11px] font-mono text-slate-500">Ref: {activeApp.id}</span>
                    <h2 className="text-lg font-bold text-[#0A2540] mt-0.5">
                      {activeApp.programmeName}
                    </h2>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold ${
                      activeApp.status === 'Accepted'
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : activeApp.status === 'Offered'
                        ? 'bg-teal-50 text-[#00A8B5] border border-teal-200'
                        : 'bg-amber-50 text-amber-700 border border-amber-200'
                    }`}
                  >
                    Status: {activeApp.status}
                  </span>
                </div>

                {/* Meta Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 text-xs text-slate-600">
                  <div className="min-w-0">
                    <span className="text-slate-400 block text-[11px]">Submission Date</span>
                    <strong className="text-slate-800">{activeApp.submissionDate}</strong>
                  </div>
                  <div className="min-w-0">
                    <span className="text-slate-400 block text-[11px]">Entry Route</span>
                    <strong className="text-slate-800">{activeApp.entryType}</strong>
                  </div>
                  <div className="min-w-0">
                    <span className="text-slate-400 block text-[11px]">Official Email</span>
                    <strong className="text-slate-800 break-all">{activeApp.email}</strong>
                  </div>
                </div>

                {/* Admission Remarks */}
                {activeApp.admissionRemarks && (
                  <div className="mt-5 p-3.5 rounded-xl bg-teal-50/70 border border-teal-100 text-xs text-teal-900 flex items-start gap-2.5">
                    <AlertCircle className="w-4 h-4 text-[#00A8B5] shrink-0 mt-0.5" />
                    <div>
                      <strong className="font-semibold">Committee Notice: </strong>
                      <span>{activeApp.admissionRemarks}</span>
                    </div>
                  </div>
                )}

                {/* Offer Acceptance Action */}
                {activeApp.status === 'Offered' && (
                  <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                    <div className="text-xs text-slate-600 font-medium">
                      Congratulations! You have received a formal offer of admission.
                    </div>
                    <button
                      onClick={() => handleAcceptOffer(activeApp.id)}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-5 py-2.5 rounded-lg shadow-sm"
                    >
                      Accept Offer &amp; Reserve Seat
                    </button>
                  </div>
                )}
              </div>

              {/* Uploaded Documents Tracker */}
              <div className="bg-white rounded-2xl p-4 sm:p-6 border border-[#E5EAF0] shadow-xs">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <h3 className="font-bold text-base text-[#0A2540] flex items-center gap-2">
                    <FileCheck className="w-5 h-5 text-[#00A8B5] shrink-0" />
                    <span>Uploaded Credentials &amp; Verification</span>
                  </h3>
                  <span className="text-xs text-slate-500">
                    {activeApp.uploadedDocuments.filter((d) => d.status === 'Verified').length} /{' '}
                    {activeApp.uploadedDocuments.length} Verified
                  </span>
                </div>

                <div className="space-y-3">
                  {activeApp.uploadedDocuments.map((doc, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs"
                    >
                      <div className="flex items-center gap-3 min-w-0 flex-1">
                        <div className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-slate-500 shrink-0">
                          <FileText className="w-4 h-4 text-[#00A8B5]" />
                        </div>
                        <div className="min-w-0">
                          <div className="font-semibold text-slate-800 break-all">{doc.name}</div>
                          <div className="text-[11px] text-slate-400">
                            Type: {doc.type} · Uploaded: {doc.uploadedAt}
                          </div>
                        </div>
                      </div>

                      <span
                        className={`px-2.5 py-1 rounded-md text-[11px] font-semibold shrink-0 ${
                          doc.status === 'Verified'
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : 'bg-amber-50 text-amber-700 border border-amber-200'
                        }`}
                      >
                        {doc.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Col: Screening & Timeline */}
            <div className="space-y-6">
              {/* Screening Card */}
              <div className="bg-white rounded-2xl p-6 border border-[#E5EAF0] shadow-xs">
                <div className="flex items-center gap-2 text-xs font-bold text-[#00A8B5] uppercase mb-2">
                  <Calendar className="w-4 h-4" />
                  <span>Screening Appointment</span>
                </div>
                <h4 className="font-bold text-sm text-[#0A2540]">
                  Oral Aptitude &amp; Vocational Interview
                </h4>
                <div className="mt-3 p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs space-y-1.5 text-slate-600">
                  <div>
                    <strong>Date &amp; Time:</strong>{' '}
                    {activeApp.interviewDate || 'To be communicated via email'}
                  </div>
                  <div>
                    <strong>Venue:</strong> Room 204, Nursing Science Complex / Virtual
                  </div>
                  <div>
                    <strong>Format:</strong> 25-minute panel interview on biological sciences &amp; ethics
                  </div>
                </div>
              </div>

              {/* Admissions Support Helpbox */}
              <div className="bg-gradient-to-br from-[#0A2540] to-[#123659] text-white p-6 rounded-2xl shadow-sm space-y-3 text-xs">
                <div className="font-bold text-sm text-[#00A8B5]">Need Guidance with Your Dossier?</div>
                <p className="text-slate-300 leading-relaxed">
                  Admissions counselors are available Monday–Friday to review prerequisite credits and provide financial aid counseling.
                </p>
                <div className="pt-2 text-slate-200">
                  <div className="break-all"><strong>Email:</strong> admissions@fortunecollege.edu.ng</div>
                  <div><strong>Hotline:</strong> +234 803 459 3220</div>
                </div>
              </div>
            </div>

          </div>
        ) : (
          <div className="bg-white p-12 rounded-2xl text-center border border-[#E5EAF0]">
            <h3 className="text-lg font-bold text-[#0A2540]">No Active Applications Found</h3>
            <p className="text-xs text-slate-500 mt-1">Start a fresh admission application for the 2026/2027 cohort.</p>
            <button
              onClick={onOpenApply}
              className="mt-4 bg-[#00A8B5] text-white px-5 py-2.5 rounded-lg text-xs font-bold"
            >
              Start Online Application
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
