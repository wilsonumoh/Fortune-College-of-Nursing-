import React from 'react';
import { Info, X, MessageCircle, FileText, ArrowRight, ExternalLink } from 'lucide-react';
import { InstitutionSettings } from '../types';

interface AdmissionsClosedModalProps {
  isOpen: boolean;
  settings: InstitutionSettings;
  onClose: () => void;
  onGoToInquiryForm: () => void;
}

export const AdmissionsClosedModal: React.FC<AdmissionsClosedModalProps> = ({
  isOpen,
  settings,
  onClose,
  onGoToInquiryForm,
}) => {
  if (!isOpen) return null;

  const rawWa = settings.whatsappNumber || settings.phone || '2348034593220';
  const waDigits = rawWa.replace(/\D/g, '') || '2348034593220';
  const waMessage = encodeURIComponent(
    `Hello ${settings.name}! I noticed online admissions are currently closed and would like to ask about upcoming admission dates and programme requirements.`
  );
  const waLink = `https://wa.me/${waDigits}?text=${waMessage}`;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="admissions-closed-title"
    >
      <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl border border-[#E5EAF0] overflow-hidden max-h-[92vh] overflow-y-auto my-auto animate-in fade-in zoom-in-95">
        {/* Top Banner */}
        <div className="bg-[#0A2540] text-white px-4 sm:px-6 py-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-amber-300">
              <Info className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[10px] font-bold uppercase tracking-wider text-[#00A8B5]">
                Admissions Information Notice
              </div>
              <h3 id="admissions-closed-title" className="font-bold text-base leading-tight">
                {settings.name}
              </h3>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close admissions notice"
            className="p-1.5 text-slate-300 hover:text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Information Box Body */}
        <div className="p-4 sm:p-6 space-y-5">
          <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 flex items-start gap-3">
            <Info className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div className="space-y-1.5 min-w-0">
              <p className="text-sm font-bold text-[#0A2540]">
                Admission into the College is not ongoing presently.
              </p>
              <p className="text-xs text-slate-600 leading-relaxed">
                Online admission applications are currently paused. To speak directly with our Admissions Desk or receive updates when the next intake opens, please choose either option below:
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {/* Option 1: WhatsApp */}
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
              className="w-full p-3.5 sm:p-4 rounded-xl bg-[#25D366] hover:bg-[#1fb858] text-white transition-all shadow-sm hover:shadow-md flex items-center justify-between gap-3 group"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-lg bg-white/20 flex items-center justify-center shrink-0">
                  <MessageCircle className="w-5 h-5 text-white" />
                </div>
                <div className="text-left min-w-0">
                  <div className="font-bold text-sm">Chat via WhatsApp</div>
                  <div className="text-[11px] text-emerald-50 break-words">
                    Direct Admissions Hotline ({settings.whatsappNumber || settings.phone})
                  </div>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 shrink-0 opacity-90 group-hover:translate-x-0.5 transition-transform" />
            </a>

            {/* Option 2: Request Programme Information Form */}
            <button
              type="button"
              onClick={() => {
                onClose();
                onGoToInquiryForm();
              }}
              className="w-full p-3.5 sm:p-4 rounded-xl bg-[#00A8B5] hover:bg-[#00929e] text-white transition-all shadow-sm hover:shadow-md flex items-center justify-between gap-3 cursor-pointer group"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-lg bg-white/20 flex items-center justify-center shrink-0">
                  <FileText className="w-5 h-5 text-white" />
                </div>
                <div className="text-left min-w-0">
                  <div className="font-bold text-sm leading-snug">
                    Complete Request Programme Information Form
                  </div>
                  <div className="text-[11px] text-teal-50">
                    Submit your details to receive prospectus &amp; next intake alerts
                  </div>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 shrink-0 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>

          <div className="pt-2 border-t border-slate-100 flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
