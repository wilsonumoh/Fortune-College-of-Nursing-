import React, { useState } from 'react';
import {
  X,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  UploadCloud,
  FileCheck,
  ShieldCheck,
  Award,
  Sparkles,
} from 'lucide-react';
import { Programme, AdmissionApplication } from '../../types';
import { FirebaseService } from '../../services/firebaseService';

interface ApplicationFlowModalProps {
  isOpen: boolean;
  onClose: () => void;
  programmes: Programme[];
  initialProgramme?: Programme | null;
  onApplicationCreated: (app: AdmissionApplication) => void;
}

export const ApplicationFlowModal: React.FC<ApplicationFlowModalProps> = ({
  isOpen,
  onClose,
  programmes,
  initialProgramme,
  onApplicationCreated,
}) => {
  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [completedApp, setCompletedApp] = useState<AdmissionApplication | null>(null);

  // Form Fields
  const [personal, setPersonal] = useState({
    fullName: '',
    email: '',
    phone: '',
    dob: '2004-05-14',
    address: '',
    emergencyContact: '',
  });

  const [academic, setAcademic] = useState({
    programmeId: initialProgramme?.id || programmes[0]?.id || 'prog-1',
    entryType: 'Direct Entry / High School Diploma',
    session: '2026/2027 Fall',
    highSchool: 'Central Science Academy',
    gpa: '3.75',
    graduationYear: '2025',
  });

  const [documents, setDocuments] = useState<
    {
      name: string;
      type: string;
      fileUrl?: string;
      fileKey?: string;
      status: 'Pending' | 'Verified';
    }[]
  >([
    { name: 'Senior_Secondary_Science_Transcript.pdf', type: 'Transcript', status: 'Pending' },
    { name: 'Birth_Certificate_Identification.pdf', type: 'ID Proof', status: 'Pending' },
    { name: 'Immunization_HepatitisB_Tetanus.pdf', type: 'Medical Report', status: 'Pending' },
  ]);
  const [stepError, setStepError] = useState<string | null>(null);
  const [uploadingDocIdx, setUploadingDocIdx] = useState<number | null>(null);

  if (!isOpen) return null;

  const handleFinalSubmit = () => {
    setSubmitting(true);
    const prog = programmes.find((p) => p.id === academic.programmeId);

    setTimeout(() => {
      const created = FirebaseService.createApplication({
        applicantName: personal.fullName || 'Prospective Nursing Applicant',
        email: personal.email,
        phone: personal.phone,
        programmeId: academic.programmeId,
        programmeName: prog ? prog.name : 'Bachelor of Nursing Science (B.N.Sc.)',
        entryType: academic.entryType,
        educationHistory: [
          {
            institution: academic.highSchool,
            qualification: `Secondary Diploma (GPA ${academic.gpa})`,
            yearCompleted: academic.graduationYear,
          },
        ],
        uploadedDocuments: documents.map((d) => ({
          name: d.name,
          type: d.type,
          fileUrl: d.fileUrl,
          fileKey: d.fileKey,
          uploadedAt: 'Today',
          status: 'Pending',
        })),
      });

      setSubmitting(false);
      setCompletedApp(created);
      onApplicationCreated(created);
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/65 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-in fade-in">
      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-[#E5EAF0] overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="bg-[#0A2540] text-white p-4 sm:p-5 sm:px-6 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <span className="text-[11px] font-bold text-[#00A8B5] uppercase tracking-wider">
              Admissions Application Portal
            </span>
            <h3 className="font-bold text-sm sm:text-lg leading-snug">
              Fortune College Official Application (2026/2027)
            </h3>
          </div>
          <button
            onClick={onClose}
            aria-label="Close application form"
            className="text-slate-300 hover:text-white p-1.5 rounded-lg bg-white/10 hover:bg-white/20 shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step Progress Bar */}
        {!completedApp && (
          <div className="bg-slate-50 border-b border-[#E5EAF0] px-4 sm:px-6 py-3 flex items-center justify-between gap-2 text-xs">
            {['Personal Profile', 'Programme Selection', 'Academic Records', 'Review & Submit'].map(
              (label, i) => {
                const s = i + 1;
                return (
                  <div key={s} className="flex items-center gap-2">
                    <span
                      className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs shrink-0 ${
                        step === s
                          ? 'bg-[#00A8B5] text-white'
                          : step > s
                          ? 'bg-teal-100 text-[#00A8B5]'
                          : 'bg-slate-200 text-slate-500'
                      }`}
                    >
                      {step > s ? '✓' : s}
                    </span>
                    <span className="hidden sm:inline font-medium text-slate-700">{label}</span>
                  </div>
                );
              }
            )}
          </div>
        )}

        {/* Content Body */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1">
          {completedApp ? (
            /* Submission Success State */
            <div className="text-center py-6 space-y-4">
              <div className="w-16 h-16 bg-teal-50 text-[#00A8B5] rounded-full flex items-center justify-center mx-auto border-2 border-teal-200">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-bold text-[#0A2540]">Application Successfully Submitted!</h3>
              <p className="text-xs sm:text-sm text-[#667085] max-w-md mx-auto">
                Your admission dossier has been generated and logged with the Admissions Committee. You can track screening and document verification in the Applicant Portal.
              </p>

              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-left max-w-md mx-auto text-xs space-y-2">
                <div className="flex flex-wrap justify-between gap-2 pb-2 border-b border-slate-200">
                  <span className="text-slate-500">Tracking Reference:</span>
                  <span className="font-mono font-bold text-[#00A8B5]">{completedApp.id}</span>
                </div>
                <div className="flex flex-wrap justify-between gap-2">
                  <span className="text-slate-500">Applicant:</span>
                  <span className="font-semibold text-slate-800">{completedApp.applicantName}</span>
                </div>
                <div className="flex flex-wrap justify-between gap-2">
                  <span className="text-slate-500">Selected Programme:</span>
                  <span className="font-semibold text-slate-800 sm:text-right">{completedApp.programmeName}</span>
                </div>
                <div className="flex flex-wrap justify-between items-center gap-2">
                  <span className="text-slate-500">Admission Status:</span>
                  <span className="font-semibold text-amber-600 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                    {completedApp.status}
                  </span>
                </div>
              </div>

              <div className="pt-4 flex items-center justify-center gap-3">
                <button
                  onClick={onClose}
                  className="bg-[#00A8B5] hover:bg-[#00929e] text-white px-6 py-2.5 rounded-lg text-xs font-bold"
                >
                  Return to Website
                </button>
              </div>
            </div>
          ) : (
            <div>
              {stepError && (
                <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium">
                  {stepError}
                </div>
              )}
              {/* STEP 1: Personal Profile */}
              {step === 1 && (
                <div className="space-y-4">
                  <h4 className="font-bold text-sm text-[#0A2540]">Step 1: Applicant Demographics &amp; Contact</h4>
                  <div>
                    <label className="block text-xs font-semibold text-[#172B4D] mb-1">
                      Full Legal Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Rachel Elizabeth Miller"
                      value={personal.fullName}
                      onChange={(e) => setPersonal({ ...personal, fullName: e.target.value })}
                      className="w-full px-3 py-2 text-sm bg-slate-50 rounded-lg border border-[#E5EAF0] focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#00A8B5]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-[#172B4D] mb-1">
                        Email Address <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="you@email.com"
                        value={personal.email}
                        onChange={(e) => setPersonal({ ...personal, email: e.target.value })}
                        className="w-full px-3 py-2 text-sm bg-slate-50 rounded-lg border border-[#E5EAF0] focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#00A8B5]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#172B4D] mb-1">
                        Phone Number <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+1 (555) 000-0000"
                        value={personal.phone}
                        onChange={(e) => setPersonal({ ...personal, phone: e.target.value })}
                        className="w-full px-3 py-2 text-sm bg-slate-50 rounded-lg border border-[#E5EAF0] focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#00A8B5]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-[#172B4D] mb-1">
                        Date of Birth
                      </label>
                      <input
                        type="date"
                        value={personal.dob}
                        onChange={(e) => setPersonal({ ...personal, dob: e.target.value })}
                        className="w-full px-3 py-2 text-sm bg-slate-50 rounded-lg border border-[#E5EAF0] focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#00A8B5]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#172B4D] mb-1">
                        Residential Address
                      </label>
                      <input
                        type="text"
                        placeholder="City, State / Province"
                        value={personal.address}
                        onChange={(e) => setPersonal({ ...personal, address: e.target.value })}
                        className="w-full px-3 py-2 text-sm bg-slate-50 rounded-lg border border-[#E5EAF0] focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#00A8B5]"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 2: Programme Selection */}
              {step === 2 && (
                <div className="space-y-4">
                  <h4 className="font-bold text-sm text-[#0A2540]">Step 2: Choose Nursing Programme &amp; Route</h4>
                  <div>
                    <label className="block text-xs font-semibold text-[#172B4D] mb-1">
                      Academic Programme
                    </label>
                    <select
                      value={academic.programmeId}
                      onChange={(e) => setAcademic({ ...academic, programmeId: e.target.value })}
                      className="w-full px-3 py-2 text-sm bg-slate-50 rounded-lg border border-[#E5EAF0] focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#00A8B5]"
                    >
                      {programmes.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name} ({p.duration} — {p.qualification})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-[#172B4D] mb-1">
                        Entry Classification
                      </label>
                      <select
                        value={academic.entryType}
                        onChange={(e) => setAcademic({ ...academic, entryType: e.target.value })}
                        className="w-full px-3 py-2 text-xs bg-slate-50 rounded-lg border border-[#E5EAF0] focus:bg-white focus:outline-hidden"
                      >
                        <option value="Direct Entry / High School Diploma">Direct Entry (High School Graduate)</option>
                        <option value="Post-Basic RN License Holder">Post-Basic Registered Nurse</option>
                        <option value="Collegiate Transfer Student">University Transfer Student</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#172B4D] mb-1">
                        Matriculation Session
                      </label>
                      <select
                        value={academic.session}
                        onChange={(e) => setAcademic({ ...academic, session: e.target.value })}
                        className="w-full px-3 py-2 text-xs bg-slate-50 rounded-lg border border-[#E5EAF0] focus:bg-white focus:outline-hidden"
                      >
                        <option value="2026/2027 Fall (September)">2026/2027 Fall (September Cohort)</option>
                        <option value="2026/2027 Spring (January)">2026/2027 Spring (January Cohort)</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 3: Academic Records & Uploads */}
              {step === 3 && (
                <div className="space-y-4">
                  <h4 className="font-bold text-sm text-[#0A2540]">Step 3: Academic Records &amp; Verified Documents</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold text-[#172B4D] mb-1">
                        Secondary School / College Name
                      </label>
                      <input
                        type="text"
                        value={academic.highSchool}
                        onChange={(e) => setAcademic({ ...academic, highSchool: e.target.value })}
                        className="w-full px-3 py-2 text-xs bg-slate-50 rounded-lg border border-[#E5EAF0]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#172B4D] mb-1">
                        Cumulative GPA / Score
                      </label>
                      <input
                        type="text"
                        value={academic.gpa}
                        onChange={(e) => setAcademic({ ...academic, gpa: e.target.value })}
                        className="w-full px-3 py-2 text-xs bg-slate-50 rounded-lg border border-[#E5EAF0]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#172B4D] mb-2">
                      Dossier Document Attachments (PDF)
                    </label>
                    <div className="space-y-2">
                      {documents.map((doc, idx) => (
                        <div
                          key={idx}
                          className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs"
                        >
                          <div className="flex items-center gap-2 min-w-0 flex-1">
                            <FileCheck className="w-4 h-4 text-[#00A8B5] shrink-0" />
                            <div className="min-w-0">
                              <span className="font-semibold text-slate-800 block break-all">{doc.name}</span>
                              <span className="text-[10px] text-slate-500">{doc.type}</span>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <label className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white hover:bg-teal-50 text-[#0A2540] border border-slate-200 text-[11px] font-semibold cursor-pointer">
                              <UploadCloud className="w-3.5 h-3.5 text-[#00A8B5]" />
                              <span>
                                {uploadingDocIdx === idx
                                  ? 'Uploading...'
                                  : doc.fileKey
                                  ? 'Replace File'
                                  : 'Attach File'}
                              </span>
                              <input
                                type="file"
                                accept=".pdf,image/*"
                                className="hidden"
                                disabled={uploadingDocIdx === idx}
                                onChange={async (e) => {
                                  const file = e.target.files?.[0];
                                  e.target.value = '';
                                  if (!file) return;
                                  setUploadingDocIdx(idx);
                                  const res = await FirebaseService.uploadApplicationDocument(
                                    file,
                                    doc.type.toLowerCase().replace(/\s+/g, '-')
                                  );
                                  setUploadingDocIdx(null);
                                  if (!res.error && res.name) {
                                    setDocuments((prev) =>
                                      prev.map((d, i) =>
                                        i === idx
                                          ? {
                                              ...d,
                                              name: res.name || file.name,
                                              fileUrl: res.url,
                                              fileKey: res.key || (res.url ? 'firestore-inline' : undefined),
                                            }
                                          : d
                                      )
                                    );
                                    return;
                                  }
                                  setDocuments((prev) =>
                                    prev.map((d, i) => (i === idx ? { ...d, name: file.name } : d))
                                  );
                                }}
                              />
                            </label>
                            <span className="text-[11px] text-teal-700 bg-teal-50 px-2 py-0.5 rounded border border-teal-200">
                              {doc.fileUrl || doc.fileKey ? 'Cloud Encrypted' : 'Attached'}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 4: Review & Terms */}
              {step === 4 && (
                <div className="space-y-4 text-xs">
                  <h4 className="font-bold text-sm text-[#0A2540]">Step 4: Confirm Details &amp; Declaration</h4>
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2 text-slate-700">
                    <div><strong>Applicant:</strong> {personal.fullName || 'Prospective Applicant'}</div>
                    <div><strong>Contact:</strong> {personal.email} · {personal.phone}</div>
                    <div><strong>Target Programme:</strong> {programmes.find(p => p.id === academic.programmeId)?.name}</div>
                    <div><strong>Entry Track:</strong> {academic.entryType}</div>
                    <div><strong>Session:</strong> {academic.session}</div>
                    <div><strong>School / GPA:</strong> {academic.highSchool} ({academic.gpa})</div>
                  </div>

                  <div className="p-3 bg-teal-50 border border-teal-200 rounded-xl text-teal-900 leading-relaxed text-[11px] flex items-start gap-2">
                    <ShieldCheck className="w-4 h-4 text-[#00A8B5] shrink-0 mt-0.5" />
                    <span>
                      I solemnly affirm that the information provided is accurate and verifiable. I understand that admission into Fortune College of Nursing is subject to official transcript verification and health screening clearance.
                    </span>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer Navigation Buttons */}
        {!completedApp && (
          <div className="bg-slate-50 border-t border-[#E5EAF0] p-4 px-4 sm:px-6 flex flex-wrap items-center justify-between gap-2">
            {step > 1 ? (
              <button
                onClick={() => setStep(step - 1)}
                className="flex items-center gap-1 text-xs font-semibold text-slate-700 hover:text-slate-900"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Previous Step</span>
              </button>
            ) : (
              <div />
            )}

            {step < 4 ? (
              <button
                onClick={() => {
                  if (step === 1 && (!personal.fullName.trim() || !personal.email.trim())) {
                    setStepError('Please provide your full legal name and email address to continue.');
                    return;
                  }
                  setStepError(null);
                  setStep(step + 1);
                }}
                className="bg-[#00A8B5] hover:bg-[#00929e] text-white text-xs font-bold px-5 py-2.5 rounded-lg flex items-center gap-1.5 cursor-pointer"
              >
                <span>Continue</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                onClick={handleFinalSubmit}
                disabled={submitting}
                className="bg-[#00A8B5] hover:bg-[#00929e] text-white text-xs font-bold px-6 py-2.5 rounded-lg flex items-center gap-1.5 shadow-sm"
              >
                {submitting ? (
                  <span>Submitting to Admissions...</span>
                ) : (
                  <>
                    <span>Submit Formal Application</span>
                    <Sparkles className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
