import React, { useState } from 'react';
import { Mail, ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { FirebaseService } from '../services/firebaseService';
import { useSiteCards, findSiteCard } from '../lib/useSiteCards';

export const NewsletterBanner: React.FC = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [message, setMessage] = useState('');
  const homeCards = useSiteCards('home');
  const bannerCard = findSiteCard(homeCards, 'home-newsletter-card', {
    page: 'home',
    section: 'newsletter',
    badge: 'Collegiate Newsletter & Admission Advisories',
    title: 'Stay Updated With Campus News',
    subtitle: 'Zero spam. Unsubscribe at any time.',
    content:
      'Subscribe to receive academic deadline alerts, clinical symposium invitations, and licensing examination schedules.',
  });

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) return;

    setStatus('submitting');
    setTimeout(() => {
      const res = FirebaseService.subscribeNewsletter(email);
      setStatus('success');
      setMessage(res.message);
      setEmail('');
    }, 500);
  };

  return (
    <section className="bg-[#00A8B5] text-white py-12 px-4 sm:px-6 lg:px-8 shadow-inner relative overflow-hidden">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 relative z-10">
        
        {/* Left Copy */}
        <div className="max-w-xl text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-2 text-teal-100 text-xs font-semibold mb-1">
            <Mail className="w-4 h-4" />
            <span>{bannerCard.badge || 'Collegiate Newsletter & Admission Advisories'}</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
            {bannerCard.title}
          </h3>
          <p className="text-xs sm:text-sm text-teal-50 mt-2 leading-relaxed">
            {bannerCard.content}
          </p>
        </div>

        {/* Right Input Form */}
        <div className="w-full md:w-full md:max-w-md lg:w-auto lg:min-w-[360px]">
          {status === 'success' ? (
            <div className="bg-white/15 backdrop-blur-md p-4 rounded-xl border border-white/30 text-white text-xs flex items-center gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-teal-200 shrink-0" />
              <span>{message}</span>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="email"
                  required
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="px-4 py-3 rounded-lg text-sm bg-white text-[#172B4D] placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-[#0A2540] flex-1 shadow-xs"
                />
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="bg-[#0A2540] hover:bg-[#123659] text-white font-bold text-xs sm:text-sm px-6 py-3 rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-md shrink-0"
                >
                  <span>Subscribe</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
              <div className="flex items-center gap-1.5 text-[11px] text-teal-100 justify-center md:justify-start">
                <ShieldCheck className="w-3.5 h-3.5 text-teal-200" />
                <span>{bannerCard.subtitle || 'Zero spam. Unsubscribe at any time.'}</span>
              </div>
            </form>
          )}
        </div>

      </div>
    </section>
  );
};
