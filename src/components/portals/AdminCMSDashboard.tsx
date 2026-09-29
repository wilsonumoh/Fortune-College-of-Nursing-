import React, { useState } from 'react';
import {
  ShieldCheck,
  Settings,
  FileText,
  Users,
  Award,
  Layers,
  Save,
  CheckCircle2,
  Trash2,
  Plus,
  ArrowLeft,
  Mail,
  Phone,
  Clock,
  MapPin,
  ExternalLink,
} from 'lucide-react';
import {
  InstitutionSettings,
  HeroConfig,
  Programme,
  ProgrammeInquiry,
  AdmissionApplication,
  MetricStat,
} from '../../types';
import { InsForgeService } from '../../services/insforge';

interface AdminCMSDashboardProps {
  onBackToSite: () => void;
  onRefreshGlobalData: () => void;
}

export const AdminCMSDashboard: React.FC<AdminCMSDashboardProps> = ({
  onBackToSite,
  onRefreshGlobalData,
}) => {
  const [activeTab, setActiveTab] = useState<'enquiries' | 'applications' | 'settings' | 'hero' | 'programmes' | 'metrics'>('enquiries');

  // State
  const [settings, setSettings] = useState<InstitutionSettings>(InsForgeService.getSettings());
  const [heroConfig, setHeroConfig] = useState<HeroConfig>(InsForgeService.getHeroConfig());
  const [inquiries, setInquiries] = useState<ProgrammeInquiry[]>(InsForgeService.getInquiries());
  const [applications, setApplications] = useState<AdmissionApplication[]>(InsForgeService.getApplications());
  const [programmes, setProgrammes] = useState<Programme[]>(InsForgeService.getProgrammes());
  const [metrics, setMetrics] = useState<MetricStat[]>(InsForgeService.getMetrics());

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Handlers
  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    InsForgeService.updateSettings(settings);
    onRefreshGlobalData();
    showToast('Institution settings and contact info saved successfully!');
  };

  const handleSaveHero = (e: React.FormEvent) => {
    e.preventDefault();
    InsForgeService.updateHeroConfig(heroConfig);
    onRefreshGlobalData();
    showToast('Homepage hero content updated successfully!');
  };

  const handleUpdateInquiryStatus = (id: string, status: ProgrammeInquiry['status']) => {
    InsForgeService.updateInquiryStatus(id, status);
    setInquiries(InsForgeService.getInquiries());
    showToast(`Inquiry status updated to ${status}`);
  };

  const handleUpdateApplicationStatus = (id: string, status: AdmissionApplication['status']) => {
    InsForgeService.updateApplication(id, { status });
    setApplications(InsForgeService.getApplications());
    showToast(`Application status updated to ${status}`);
  };

  const handleSaveMetrics = () => {
    InsForgeService.updateMetrics(metrics);
    onRefreshGlobalData();
    showToast('Campus statistics and metric badges updated!');
  };

  return (
    <div className="min-h-screen bg-[#F5F8FA] pb-20">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#0A2540] text-white px-5 py-3 rounded-xl shadow-xl border border-teal-500/40 text-xs font-semibold flex items-center gap-2 animate-in slide-in-from-bottom-2">
          <CheckCircle2 className="w-4 h-4 text-[#00A8B5]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Admin Top Bar */}
      <div className="bg-[#0A2540] text-white py-6 px-4 sm:px-8 border-b border-slate-800">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-4">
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
                Institutional Control &amp; CMS
              </span>
              <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight">
                Fortune College Central Administration
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs text-slate-300">
              Admin: <strong className="text-white">Prof. Arthur Vance (Provost)</strong>
            </span>
            <button
              onClick={onBackToSite}
              className="bg-[#00A8B5] hover:bg-[#00929e] text-white text-xs font-semibold px-4 py-2 rounded-lg flex items-center gap-1.5"
            >
              <span>View Live Website</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Admin Tabs */}
      <div className="bg-white border-b border-[#E5EAF0] px-4 sm:px-8 sticky top-0 z-20">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-4 sm:gap-6 text-xs sm:text-sm font-semibold">
          {[
            { id: 'enquiries', label: `Lead Enquiries (${inquiries.length})` },
            { id: 'applications', label: `Admissions Applications (${applications.length})` },
            { id: 'settings', label: 'Settings & Top Bar' },
            { id: 'hero', label: 'Hero Section CMS' },
            { id: 'programmes', label: `Programmes (${programmes.length})` },
            { id: 'metrics', label: 'College Statistics' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`py-3.5 border-b-2 transition-all cursor-pointer ${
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
        
        {/* TAB 1: PROGRAMME ENQUIRIES (Submitted from Lead Form) */}
        {activeTab === 'enquiries' && (
          <div className="bg-white rounded-2xl p-6 border border-[#E5EAF0] shadow-xs space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-[#E5EAF0]">
              <div>
                <span className="text-xs font-bold text-[#00A8B5] uppercase">
                  Admissions Office → Programme Enquiries
                </span>
                <h2 className="text-xl font-bold text-[#0A2540] mt-0.5">
                  Prospective Student Information Requests
                </h2>
                <p className="text-xs text-slate-500">
                  Real submissions captured live from the homepage "Request Programme Information" card.
                </p>
              </div>
              <span className="text-xs bg-teal-50 text-[#00A8B5] font-bold px-3 py-1 rounded-full border border-teal-200">
                {inquiries.length} Inquiries Logged
              </span>
            </div>

            <div className="divide-y divide-slate-100">
              {inquiries.map((inq) => (
                <div key={inq.id} className="py-4 space-y-2 text-xs">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="font-bold text-sm text-[#0A2540]">{inq.fullName}</span>
                      <span className="text-slate-400 ml-2">({inq.createdAt})</span>
                      <div className="text-slate-500 mt-0.5">
                        <strong>Email:</strong> {inq.email} · <strong>Phone:</strong> {inq.phone}
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <select
                        value={inq.status}
                        onChange={(e) =>
                          handleUpdateInquiryStatus(inq.id, e.target.value as any)
                        }
                        className={`text-xs font-bold px-3 py-1.5 rounded-lg border ${
                          inq.status === 'New'
                            ? 'bg-amber-50 text-amber-800 border-amber-300'
                            : inq.status === 'Contacted'
                            ? 'bg-teal-50 text-teal-800 border-teal-300'
                            : 'bg-emerald-50 text-emerald-800 border-emerald-300'
                        }`}
                      >
                        <option value="New">New</option>
                        <option value="Contacted">Contacted</option>
                        <option value="Scheduled Interview">Scheduled Interview</option>
                        <option value="Closed">Closed</option>
                      </select>
                    </div>
                  </div>

                  <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 space-y-1">
                    <div>
                      <strong className="text-slate-700">Programme:</strong> {inq.programmeName} (
                      {inq.entryType})
                    </div>
                    <div>
                      <strong className="text-slate-700">Session:</strong> {inq.academicSession}
                    </div>
                    {inq.message && (
                      <div className="text-slate-600 italic">"{inq.message}"</div>
                    )}
                    {inq.notes && (
                      <div className="text-teal-800 text-[11px] pt-1">
                        <strong>Admin Note:</strong> {inq.notes}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: ADMISSIONS APPLICATIONS */}
        {activeTab === 'applications' && (
          <div className="bg-white rounded-2xl p-6 border border-[#E5EAF0] shadow-xs space-y-6">
            <div>
              <h2 className="text-xl font-bold text-[#0A2540]">
                Standardized Admissions Dossiers
              </h2>
              <p className="text-xs text-slate-500">
                Formal candidate applications submitted online.
              </p>
            </div>

            <div className="space-y-4">
              {applications.map((app) => (
                <div
                  key={app.id}
                  className="p-5 rounded-xl border border-slate-200 bg-slate-50 space-y-3 text-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="font-mono text-[11px] text-[#00A8B5] font-bold">
                        {app.id}
                      </span>
                      <h3 className="font-bold text-sm text-[#0A2540]">{app.applicantName}</h3>
                      <div className="text-slate-500">
                        {app.programmeName} · Submitted: {app.submissionDate} · {app.email}
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <select
                        value={app.status}
                        onChange={(e) =>
                          handleUpdateApplicationStatus(app.id, e.target.value as any)
                        }
                        className="text-xs font-bold px-3 py-1.5 rounded-lg border bg-white border-slate-300"
                      >
                        <option value="Submitted">Submitted</option>
                        <option value="Under Screening">Under Screening</option>
                        <option value="Interview Scheduled">Interview Scheduled</option>
                        <option value="Offered">Offered Admission</option>
                        <option value="Accepted">Accepted Offer</option>
                        <option value="Enrolled">Fully Enrolled</option>
                      </select>
                    </div>
                  </div>

                  <div className="bg-white p-3 rounded-lg border border-slate-200 flex flex-wrap items-center justify-between gap-2">
                    <span className="text-slate-600">
                      <strong>Documents Attached:</strong>{' '}
                      {app.uploadedDocuments.map((d) => d.name).join(', ')}
                    </span>
                    <span className="text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded">
                      Verified Credentials
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: SETTINGS & TOP BAR */}
        {activeTab === 'settings' && (
          <form
            onSubmit={handleSaveSettings}
            className="bg-white rounded-2xl p-6 sm:p-8 border border-[#E5EAF0] shadow-xs space-y-6"
          >
            <div>
              <h2 className="text-xl font-bold text-[#0A2540]">
                Institutional Configuration &amp; Contact Bar
              </h2>
              <p className="text-xs text-slate-500">
                Updating these fields immediately syncs the dark navy top-bar, footer, and institutional copy.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Institution Name</label>
                <input
                  type="text"
                  value={settings.name}
                  onChange={(e) => setSettings({ ...settings, name: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Motto / Tagline</label>
                <input
                  type="text"
                  value={settings.motto}
                  onChange={(e) => setSettings({ ...settings, motto: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Campus Address</label>
                <input
                  type="text"
                  value={settings.address}
                  onChange={(e) => setSettings({ ...settings, address: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Official Phone</label>
                <input
                  type="text"
                  value={settings.phone}
                  onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Admissions Email</label>
                <input
                  type="email"
                  value={settings.admissionsEmail}
                  onChange={(e) => setSettings({ ...settings, admissionsEmail: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Office Hours</label>
                <input
                  type="text"
                  value={settings.officeHours}
                  onChange={(e) => setSettings({ ...settings, officeHours: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block font-semibold text-slate-700 mb-1">Accreditation Statement</label>
                <input
                  type="text"
                  value={settings.accreditationText}
                  onChange={(e) => setSettings({ ...settings, accreditationText: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex justify-end">
              <button
                type="submit"
                className="bg-[#00A8B5] hover:bg-[#00929e] text-white text-xs font-bold px-6 py-2.5 rounded-lg flex items-center gap-2 shadow-sm"
              >
                <Save className="w-4 h-4" />
                <span>Save Institution Settings</span>
              </button>
            </div>
          </form>
        )}

        {/* TAB 4: HERO CMS */}
        {activeTab === 'hero' && (
          <form
            onSubmit={handleSaveHero}
            className="bg-white rounded-2xl p-6 sm:p-8 border border-[#E5EAF0] shadow-xs space-y-6"
          >
            <div>
              <h2 className="text-xl font-bold text-[#0A2540]">Homepage Hero Content Management</h2>
              <p className="text-xs text-slate-500">
                Configure primary headline, subheadline, badge, and the three feature cards.
              </p>
            </div>

            <div className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Hero Badge Text</label>
                <input
                  type="text"
                  value={heroConfig.badge}
                  onChange={(e) => setHeroConfig({ ...heroConfig, badge: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Main Headline</label>
                <input
                  type="text"
                  value={heroConfig.headline}
                  onChange={(e) => setHeroConfig({ ...heroConfig, headline: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 font-bold"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Supporting Copy / Subheadline</label>
                <textarea
                  rows={3}
                  value={heroConfig.subheadline}
                  onChange={(e) => setHeroConfig({ ...heroConfig, subheadline: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                  <span className="font-bold text-[#00A8B5] block mb-1">Feature 1</span>
                  <input
                    type="text"
                    value={heroConfig.feature1Title}
                    onChange={(e) =>
                      setHeroConfig({ ...heroConfig, feature1Title: e.target.value })
                    }
                    className="w-full px-2 py-1 mb-1 rounded border border-slate-200 font-semibold"
                  />
                  <textarea
                    rows={2}
                    value={heroConfig.feature1Desc}
                    onChange={(e) =>
                      setHeroConfig({ ...heroConfig, feature1Desc: e.target.value })
                    }
                    className="w-full px-2 py-1 rounded border border-slate-200"
                  />
                </div>

                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                  <span className="font-bold text-[#00A8B5] block mb-1">Feature 2</span>
                  <input
                    type="text"
                    value={heroConfig.feature2Title}
                    onChange={(e) =>
                      setHeroConfig({ ...heroConfig, feature2Title: e.target.value })
                    }
                    className="w-full px-2 py-1 mb-1 rounded border border-slate-200 font-semibold"
                  />
                  <textarea
                    rows={2}
                    value={heroConfig.feature2Desc}
                    onChange={(e) =>
                      setHeroConfig({ ...heroConfig, feature2Desc: e.target.value })
                    }
                    className="w-full px-2 py-1 rounded border border-slate-200"
                  />
                </div>

                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                  <span className="font-bold text-[#00A8B5] block mb-1">Feature 3</span>
                  <input
                    type="text"
                    value={heroConfig.feature3Title}
                    onChange={(e) =>
                      setHeroConfig({ ...heroConfig, feature3Title: e.target.value })
                    }
                    className="w-full px-2 py-1 mb-1 rounded border border-slate-200 font-semibold"
                  />
                  <textarea
                    rows={2}
                    value={heroConfig.feature3Desc}
                    onChange={(e) =>
                      setHeroConfig({ ...heroConfig, feature3Desc: e.target.value })
                    }
                    className="w-full px-2 py-1 rounded border border-slate-200"
                  />
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex justify-end">
              <button
                type="submit"
                className="bg-[#00A8B5] hover:bg-[#00929e] text-white text-xs font-bold px-6 py-2.5 rounded-lg flex items-center gap-2 shadow-sm"
              >
                <Save className="w-4 h-4" />
                <span>Save Hero Section</span>
              </button>
            </div>
          </form>
        )}

        {/* TAB 5: PROGRAMMES */}
        {activeTab === 'programmes' && (
          <div className="bg-white rounded-2xl p-6 border border-[#E5EAF0] shadow-xs space-y-6">
            <div>
              <h2 className="text-xl font-bold text-[#0A2540]">Curriculum &amp; Academic Programmes</h2>
              <p className="text-xs text-slate-500">
                Inspect institutional programmes displayed dynamically in the public catalogue.
              </p>
            </div>

            <div className="divide-y divide-slate-100">
              {programmes.map((p) => (
                <div key={p.id} className="py-4 flex flex-wrap items-center justify-between gap-4 text-xs">
                  <div>
                    <span className="bg-teal-50 text-[#00A8B5] font-semibold px-2 py-0.5 rounded">
                      {p.category}
                    </span>
                    <h3 className="font-bold text-sm text-[#0A2540] mt-1">{p.name}</h3>
                    <div className="text-slate-500">
                      {p.duration} · {p.clinicalHours} Hours · {p.department}
                    </div>
                  </div>
                  <span className="text-slate-500 font-mono text-[11px] bg-slate-100 px-2 py-1 rounded">
                    /{p.slug}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 6: STATISTICS & METRICS */}
        {activeTab === 'metrics' && (
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#E5EAF0] shadow-xs space-y-6">
            <div>
              <h2 className="text-xl font-bold text-[#0A2540]">2x2 Metric Grid Configuration</h2>
              <p className="text-xs text-slate-500">
                Edit the 4 institutional achievements displayed in the "Why Choose Fortune" section.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              {metrics.map((m, idx) => (
                <div key={m.id} className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-[#00A8B5]">Metric 0{idx + 1}</span>
                  </div>
                  <div>
                    <label className="block text-slate-600 font-semibold mb-1">Display Value</label>
                    <input
                      type="text"
                      value={m.value}
                      onChange={(e) => {
                        const copy = [...metrics];
                        copy[idx].value = e.target.value;
                        setMetrics(copy);
                      }}
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-200 bg-white font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-600 font-semibold mb-1">Label</label>
                    <input
                      type="text"
                      value={m.label}
                      onChange={(e) => {
                        const copy = [...metrics];
                        copy[idx].label = e.target.value;
                        setMetrics(copy);
                      }}
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-200 bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-600 font-semibold mb-1">Sublabel</label>
                    <input
                      type="text"
                      value={m.sublabel}
                      onChange={(e) => {
                        const copy = [...metrics];
                        copy[idx].sublabel = e.target.value;
                        setMetrics(copy);
                      }}
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-200 bg-white"
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-slate-100 flex justify-end">
              <button
                onClick={handleSaveMetrics}
                className="bg-[#00A8B5] hover:bg-[#00929e] text-white text-xs font-bold px-6 py-2.5 rounded-lg flex items-center gap-2 shadow-sm"
              >
                <Save className="w-4 h-4" />
                <span>Save Metrics Grid</span>
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
