import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  Building,
  AlertCircle,
  CheckCircle2,
  Sparkles,
  ExternalLink,
} from 'lucide-react';
import { InstitutionSettings } from '../../types';
import { FirebaseService } from '../../services/firebaseService';

interface ContactPageProps {
  settings: InstitutionSettings;
}

export const ContactPage: React.FC<ContactPageProps> = ({ settings }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    department: 'Admissions Office',
    subject: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    FirebaseService.sendContactMessage({
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      department: formData.department,
      subject: formData.subject || 'General Inquiry',
      message: formData.message,
    });

    setSubmitted(true);
    setFormData({
      name: '',
      email: '',
      phone: '',
      department: 'Admissions Office',
      subject: '',
      message: '',
    });
  };

  const offices = [
    { name: 'Admissions & Student Recruitment', email: settings.admissionsEmail, phone: settings.phone, location: 'Administrative Complex, Ground Floor, Room 102' },
    { name: 'Registrar & Academic Affairs', email: settings.supportEmail, phone: '+234 803 459 3221', location: 'Administrative Complex, 2nd Floor, Room 215' },
    { name: 'Bursary & Student Accounts', email: 'bursar@fortunecollege.edu.ng', phone: '+234 803 459 3225', location: 'Finance Wing, Suite 104' },
    { name: 'Clinical Placements & Preceptorship', email: 'clinical@fortunecollege.edu.ng', phone: '+234 803 459 3230', location: 'Advanced Simulation Hospital, 3rd Floor' },
    { name: 'Student Affairs & Housing Office', email: 'housing@fortunecollege.edu.ng', phone: '+234 803 459 3240', location: 'Florence Nightingale Hall, Wing A' },
    { name: 'Emergency Campus Clinic', email: 'clinic@fortunecollege.edu.ng', phone: settings.emergencyContact, location: 'Health Sciences Complex, 24/7 Gate 2' },
  ];

  return (
    <div className="min-h-screen bg-[#F5F8FA] pb-20">
      {/* Header */}
      <section className="bg-[#0A2540] text-white py-16 sm:py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#00A8B5]/20 text-[#00A8B5] border border-[#00A8B5]/30 mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              Contact &amp; Campus Directory
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
              Get in Touch With Fortune College
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
              We welcome prospective nursing candidates, healthcare partners, and clinical educators.
              Reach out to our academic departments or visit our medical campus.
            </p>
          </div>
        </div>
      </section>

      {/* Main Grid: Form + Key Contact Info */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Form (7 cols) */}
          <div className="lg:col-span-7 bg-white rounded-2xl p-8 sm:p-10 border border-[#E5EAF0] shadow-md">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0A2540]">
              Send an Official Message
            </h2>
            <p className="text-xs sm:text-sm text-[#667085] mt-1 mb-6">
              Our admissions and administrative officers respond within one business day.
            </p>

            {submitted && (
              <div className="mb-6 p-4 rounded-xl bg-teal-50 border border-teal-200 text-teal-900 text-xs flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#00A8B5] shrink-0" />
                <div>
                  <strong>Message Transmitted Successfully!</strong>
                  <p className="mt-0.5">Your inquiry has been recorded and routed to the requested department.</p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Dr. Jennifer Davis"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-[#E5EAF0] rounded-xl text-xs sm:text-sm focus:outline-hidden focus:border-[#00A8B5]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="jennifer@example.com"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-[#E5EAF0] rounded-xl text-xs sm:text-sm focus:outline-hidden focus:border-[#00A8B5]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Phone Number</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+1 (555) 000-0000"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-[#E5EAF0] rounded-xl text-xs sm:text-sm focus:outline-hidden focus:border-[#00A8B5]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Target Department</label>
                  <select
                    value={formData.department}
                    onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-[#E5EAF0] rounded-xl text-xs sm:text-sm focus:outline-hidden focus:border-[#00A8B5]"
                  >
                    <option value="Admissions Office">Admissions Office</option>
                    <option value="Clinical Education">Clinical Education &amp; Placements</option>
                    <option value="Registrar">Registrar &amp; Records</option>
                    <option value="Bursary">Bursary &amp; Tuition</option>
                    <option value="Student Affairs">Student Affairs &amp; Housing</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Subject</label>
                <input
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="e.g. Inquiring about B.N.Sc. direct entry requirements"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-[#E5EAF0] rounded-xl text-xs sm:text-sm focus:outline-hidden focus:border-[#00A8B5]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Message *</label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Write your question or request in detail..."
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-[#E5EAF0] rounded-xl text-xs sm:text-sm focus:outline-hidden focus:border-[#00A8B5]"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-[#00A8B5] hover:bg-[#00929e] text-white py-3 rounded-xl font-bold text-xs sm:text-sm transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Send Message</span>
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>

          {/* Right Info Box (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#0A2540] text-white rounded-2xl p-8 border border-slate-800 shadow-md">
              <h3 className="text-lg font-bold mb-4">Campus Headquarters</h3>
              
              <div className="space-y-4 text-xs sm:text-sm text-slate-300">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#00A8B5] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block">Main Campus Address</strong>
                    <span>{settings.address}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#00A8B5] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block">General Inquiries Line</strong>
                    <span>{settings.phone}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#00A8B5] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block">Official Email</strong>
                    <span>{settings.admissionsEmail}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#00A8B5] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block">Office Working Hours</strong>
                    <span>{settings.officeHours}</span>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 bg-emerald-950/40 rounded-xl border border-emerald-500/30">
                  <div className="w-8 h-8 rounded-full bg-[#25D366] text-white flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs">
                    WA
                  </div>
                  <div>
                    <strong className="text-emerald-300 block font-bold">Official WhatsApp Admissions Desk</strong>
                    <span className="text-slate-300 block text-xs">Instant chat with our student admissions counsellors</span>
                    <a
                      href={`https://wa.me/${(settings.whatsappNumber || settings.phone || '2348034593220').replace(/\D/g, '')}?text=Hello%20Fortune%20College%20of%20Nursing!%20I%20am%20inquiring%20about%20admissions.`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 mt-2 px-3 py-1.5 rounded-lg bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold text-xs transition-colors shadow-xs"
                    >
                      <span>Chat on WhatsApp: {settings.whatsappNumber || settings.phone}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-slate-700/80">
                <div className="text-[11px] uppercase tracking-wider text-rose-300 font-bold mb-1">
                  Emergency Medical / Urgent Contact:
                </div>
                <div className="text-xs text-white font-mono">{settings.emergencyContact}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Campus Offices Directory */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold text-[#00A8B5] uppercase tracking-wider">Directory</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A2540] mt-1">
            Departmental Offices Directory
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {offices.map((off, idx) => (
            <div key={idx} className="bg-white p-5 rounded-2xl border border-[#E5EAF0] shadow-2xs">
              <h4 className="font-bold text-sm text-[#0A2540]">{off.name}</h4>
              <div className="mt-3 space-y-1 text-xs text-slate-600">
                <div><strong>Email:</strong> {off.email}</div>
                <div><strong>Phone:</strong> {off.phone}</div>
                <div className="text-slate-500 text-[11px] mt-1"><strong>Location:</strong> {off.location}</div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
