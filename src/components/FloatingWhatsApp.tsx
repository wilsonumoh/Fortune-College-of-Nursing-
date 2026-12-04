import React, { useState } from 'react';
import { MessageSquare, X, Send, Sparkles, ExternalLink, Clock, ShieldCheck, HeartPulse } from 'lucide-react';
import { FirebaseService } from '../services/firebaseService';

export const FloatingWhatsApp: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const settings = FirebaseService.getSettings();

  // Clean phone number for wa.me format (e.g. "+234 803 459 3220" -> "2348034593220")
  const rawPhone = settings.whatsappNumber || settings.phone || '+234 803 459 3220';
  const cleanPhone = rawPhone.replace(/\D/g, '') || '2348034593220';

  const defaultGreeting = `Hello Fortune College of Nursing! I am interested in learning more about your nursing programmes and admissions at the Uyo campus.`;

  const quickPrompts = [
    '🎓 2026/2027 Admissions & Cut-off Marks',
    '💰 Tuition Fees & Payment Installments',
    '🏥 Clinical Simulation Lab & Hospital Postings',
    '📍 Campus Visit (#6 Udo Usoro Lane, Uyo)',
  ];

  const handleSendWhatsApp = (customText?: string) => {
    const textToSend = customText || message.trim() || defaultGreeting;
    const url = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(textToSend)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end">
      {/* WhatsApp Chat Popup Box */}
      {isOpen && (
        <div
          role="dialog"
          aria-labelledby="whatsapp-chat-title"
          className="mb-3 w-[min(calc(100vw-2rem),360px)] sm:w-[380px] bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col animate-in fade-in slide-in-from-bottom-5 duration-200"
        >
          {/* Header styled with official WhatsApp deep green */}
          <div className="bg-[#075E54] text-white p-4 relative">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative">
                  {settings.logoUrl ? (
                    <img
                      src={settings.logoUrl}
                      alt={settings.name}
                      className="w-10 h-10 rounded-full object-cover bg-white p-0.5 border border-white/20 shadow-xs"
                    />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-[#25D366] border border-white/20">
                      <HeartPulse className="w-5 h-5 text-emerald-400" />
                    </div>
                  )}
                  <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-[#25D366] border-2 border-[#075E54]"></span>
                </div>
                <div>
                  <h3 id="whatsapp-chat-title" className="font-bold text-sm flex items-center gap-1.5">
                    Fortune College Admissions
                    <span className="w-3.5 h-3.5 rounded-full bg-emerald-400/20 text-emerald-300 flex items-center justify-center text-[10px]" title="Verified Official Line">
                      ✓
                    </span>
                  </h3>
                  <div className="text-[11px] text-emerald-100 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                    Online · Official WhatsApp Desk
                  </div>
                </div>
              </div>

              <button
                onClick={() => setIsOpen(false)}
                className="w-8 h-8 rounded-full hover:bg-white/10 flex items-center justify-center text-white/80 hover:text-white transition-colors cursor-pointer"
                aria-label="Close WhatsApp chat popup"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Sub-header info */}
            <div className="mt-2.5 pt-2 border-t border-white/10 text-[11px] text-emerald-100/90 flex flex-wrap items-center justify-between gap-1">
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3 text-emerald-300" /> Mon - Fri: 8am - 5pm WAT
              </span>
              <span className="font-mono text-emerald-200 font-semibold">{rawPhone}</span>
            </div>
          </div>

          {/* Chat Body (Patterned WhatsApp background) */}
          <div className="p-4 bg-[#EFEAE2] flex-1 max-h-[360px] overflow-y-auto space-y-3 text-xs">
            {/* Timestamp */}
            <div className="text-center">
              <span className="bg-white/80 px-2.5 py-0.5 rounded-full text-[10px] text-slate-500 font-medium shadow-2xs">
                TODAY
              </span>
            </div>

            {/* Official Greeting Bubble */}
            <div className="bg-white rounded-2xl rounded-tl-xs p-3.5 shadow-sm text-slate-800 space-y-2 max-w-[90%] border border-slate-100">
              <p className="font-semibold text-[#075E54] flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                Admissions &amp; Enquiries Office
              </p>
              <p className="leading-relaxed text-slate-700">
                Welcome to <strong>Fortune College of Nursing</strong>, Uyo. Akwa Ibom State! 👋
              </p>
              <p className="leading-relaxed text-slate-600 text-[11px]">
                Our counsellors are ready to help with B.N.Sc., Midwifery, RN Diploma admissions, clinical simulation tours, and tuition guidance.
              </p>
              <div className="text-[9px] text-slate-400 text-right">Just now</div>
            </div>

            {/* Quick Prompt Chips */}
            <div className="space-y-1.5 pt-1">
              <div className="text-[10px] font-bold text-slate-600 uppercase tracking-wider">
                Quick Inquiries:
              </div>
              <div className="flex flex-col gap-1.5">
                {quickPrompts.map((prompt, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSendWhatsApp(prompt)}
                    className="text-left px-3 py-2 rounded-xl bg-white hover:bg-emerald-50 text-slate-700 hover:text-[#075E54] border border-slate-200 hover:border-emerald-300 transition-all font-medium flex items-center justify-between group shadow-2xs cursor-pointer text-[11px]"
                  >
                    <span>{prompt}</span>
                    <Send className="w-3 h-3 text-slate-400 group-hover:text-[#25D366] shrink-0 ml-2" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Chat Footer Input */}
          <div className="p-3 bg-white border-t border-slate-200">
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    handleSendWhatsApp();
                  }
                }}
                placeholder="Type your question here..."
                className="flex-1 px-3 py-2 rounded-xl border border-slate-300 text-xs focus:outline-none focus:border-[#25D366] focus:ring-1 focus:ring-[#25D366]"
              />
              <button
                onClick={() => handleSendWhatsApp()}
                className="w-9 h-9 rounded-xl bg-[#25D366] hover:bg-[#20ba5a] active:scale-95 text-white flex items-center justify-center transition-all shadow-sm cursor-pointer shrink-0"
                title="Send message to official WhatsApp"
                aria-label="Send message to WhatsApp"
              >
                <Send className="w-4 h-4 ml-0.5" />
              </button>
            </div>

            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-1.5 text-[10px] text-slate-500">
              <a
                href={`https://wa.me/${cleanPhone}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#075E54] underline flex items-center gap-1 font-medium"
              >
                Direct link: {rawPhone} <ExternalLink className="w-2.5 h-2.5" />
              </a>
              <span className="flex items-center gap-1 text-slate-400">
                <ShieldCheck className="w-3 h-3 text-emerald-500" /> End-to-end encrypted
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Floating Action Button */}
      <div className="relative group">
        {/* Pulsing radar ring */}
        <span className="absolute -inset-1 rounded-full bg-[#25D366]/40 animate-ping pointer-events-none"></span>

        {/* Hover Tooltip (when closed) */}
        {!isOpen && (
          <div className="absolute right-full mr-3 top-1/2 -translate-y-1/2 hidden sm:flex items-center pointer-events-none transition-all">
            <div className="bg-[#0A2540] text-white px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap shadow-xl flex items-center gap-2 border border-slate-700">
              <span className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse"></span>
              CHAT WITH US
            </div>
            <div className="w-2 h-2 bg-[#0A2540] rotate-45 -ml-1 border-r border-t border-slate-700"></div>
          </div>
        )}

        {/* The Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? 'Close WhatsApp chat' : 'Open official WhatsApp chat'}
          className="relative w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#20ba5a] text-white flex items-center justify-center shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer focus:outline-none focus:ring-4 focus:ring-[#25D366]/40"
        >
          {isOpen ? (
            <X className="w-6 h-6 stroke-[2.5]" />
          ) : (
            <svg
              className="w-7 h-7 fill-white"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
          )}

          {/* Unread indicator */}
          {!isOpen && (
            <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-red-500 text-white font-bold text-[10px] flex items-center justify-center border-2 border-white shadow-xs">
              1
            </span>
          )}
        </button>
      </div>
    </div>
  );
};
