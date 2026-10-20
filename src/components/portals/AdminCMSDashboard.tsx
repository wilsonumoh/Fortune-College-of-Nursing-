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
  Search,
  Filter,
  Edit,
  Eye,
  UserPlus,
  BookOpen,
  Newspaper,
  Image as ImageIcon,
  HeartPulse,
  GraduationCap,
  X,
  RefreshCw,
} from 'lucide-react';
import {
  InstitutionSettings,
  HeroConfig,
  Programme,
  ProgrammeInquiry,
  AdmissionApplication,
  MetricStat,
  User,
  UserRole,
  NewsEventItem,
  GalleryItem,
} from '../../types';
import { InsForgeService } from '../../services/insforge';

interface AdminCMSDashboardProps {
  onBackToSite: () => void;
  onRefreshGlobalData: () => void;
  onImpersonateUser?: (user: User) => void;
  onNavigatePageView?: (view: string) => void;
}

export const AdminCMSDashboard: React.FC<AdminCMSDashboardProps> = ({
  onBackToSite,
  onRefreshGlobalData,
  onImpersonateUser,
  onNavigatePageView,
}) => {
  const [activeTab, setActiveTab] = useState<
    'users' | 'pages' | 'enquiries' | 'applications' | 'settings' | 'metrics'
  >('users');

  // Sub-tab for pages CMS
  const [activePageSection, setActivePageSection] = useState<
    'hero' | 'about' | 'programmes' | 'news' | 'gallery'
  >('hero');

  // State
  const [users, setUsers] = useState<User[]>(InsForgeService.getUsers());
  const [settings, setSettings] = useState<InstitutionSettings>(InsForgeService.getSettings());
  const [heroConfig, setHeroConfig] = useState<HeroConfig>(InsForgeService.getHeroConfig());
  const [inquiries, setInquiries] = useState<ProgrammeInquiry[]>(InsForgeService.getInquiries());
  const [applications, setApplications] = useState<AdmissionApplication[]>(
    InsForgeService.getApplications()
  );
  const [programmes, setProgrammes] = useState<Programme[]>(InsForgeService.getProgrammes());
  const [metrics, setMetrics] = useState<MetricStat[]>(InsForgeService.getMetrics());
  const [newsEvents, setNewsEvents] = useState<NewsEventItem[]>(InsForgeService.getNewsAndEvents());
  const [gallery, setGallery] = useState<GalleryItem[]>(InsForgeService.getGallery());

  // User Filter & Search
  const [userSearch, setUserSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState<string>('all');

  // User Modal State
  const [userModalOpen, setUserModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [userFormData, setUserFormData] = useState<Partial<User>>({
    name: '',
    email: '',
    role: 'student',
    title: '',
    department: 'Department of Nursing Science',
    studentId: '',
    applicantId: '',
    status: 'Active',
  });

  // Programme Modal State
  const [progModalOpen, setProgModalOpen] = useState(false);
  const [progFormData, setProgFormData] = useState<Partial<Programme>>({
    name: '',
    code: '',
    qualification: 'B.N.Sc.',
    duration: '4 Years',
    category: 'Undergraduate',
    clinicalHours: 1200,
    department: 'Department of Nursing Science',
    tuition: '$4,200 / ₦3,800,000 per session',
    description: '',
    entryType: 'Direct Entry / UTME',
  });

  // News Modal State
  const [newsModalOpen, setNewsModalOpen] = useState(false);
  const [newsFormData, setNewsFormData] = useState<Partial<NewsEventItem>>({
    title: '',
    category: 'Academics',
    date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
    summary: '',
    content: '',
    imageUrl: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=800',
    featured: false,
  });

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // --- Handlers: Settings & Content ---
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

  const handleUpdateApplicationStatus = (
    id: string,
    status: AdmissionApplication['status']
  ) => {
    InsForgeService.updateApplication(id, { status });
    setApplications(InsForgeService.getApplications());
    showToast(`Application status updated to ${status}`);
  };

  const handleSaveMetrics = () => {
    InsForgeService.updateMetrics(metrics);
    onRefreshGlobalData();
    showToast('Campus statistics and metric badges updated!');
  };

  // --- Handlers: User Management ---
  const handleOpenAddUser = () => {
    setEditingUser(null);
    setUserFormData({
      name: '',
      email: '',
      role: 'student',
      title: 'Nursing Student',
      department: 'Department of Nursing Science',
      studentId: `FCN-2026-${Math.floor(100 + Math.random() * 900)}`,
      status: 'Active',
      joinedDate: new Date().toISOString().split('T')[0],
      avatar: `https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200`,
    });
    setUserModalOpen(true);
  };

  const handleOpenEditUser = (user: User) => {
    setEditingUser(user);
    setUserFormData({ ...user });
    setUserModalOpen(true);
  };

  const handleSaveUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userFormData.name || !userFormData.email || !userFormData.role) return;

    const userToSave: User = {
      id: editingUser ? editingUser.id : `usr-${Date.now()}`,
      name: userFormData.name,
      email: userFormData.email,
      role: userFormData.role as UserRole,
      title: userFormData.title || '',
      department: userFormData.department || 'Department of Nursing Science',
      studentId: userFormData.studentId,
      applicantId: userFormData.applicantId,
      status: userFormData.status || 'Active',
      joinedDate: userFormData.joinedDate || new Date().toISOString().split('T')[0],
      avatar:
        userFormData.avatar ||
        'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200',
    };

    InsForgeService.saveUser(userToSave);
    setUsers(InsForgeService.getUsers());
    setUserModalOpen(false);
    showToast(editingUser ? 'User profile updated!' : 'New user created successfully!');
  };

  const handleDeleteUser = (userId: string, userName: string) => {
    if (window.confirm(`Are you sure you want to remove user "${userName}"?`)) {
      InsForgeService.deleteUser(userId);
      setUsers(InsForgeService.getUsers());
      showToast(`User ${userName} deleted.`);
    }
  };

  const handleToggleUserStatus = (userId: string) => {
    const updated = InsForgeService.toggleUserStatus(userId);
    if (updated) {
      setUsers(InsForgeService.getUsers());
      showToast(`User status set to ${updated.status}`);
    }
  };

  const handleResetUsers = () => {
    if (window.confirm('Reset all users to default institutional roster?')) {
      const reset = InsForgeService.resetUsers();
      setUsers(reset);
      showToast('User directory reset to default roster.');
    }
  };

  // --- Handlers: Programme Management ---
  const handleSaveProgramme = (e: React.FormEvent) => {
    e.preventDefault();
    if (!progFormData.name) return;

    const newProg: Programme = {
      id: `prog-${Date.now()}`,
      name: progFormData.name,
      code: progFormData.code || 'NUR-GEN',
      slug: progFormData.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      qualification: progFormData.qualification || 'B.N.Sc.',
      duration: progFormData.duration || '4 Years',
      category: (progFormData.category as any) || 'Undergraduate',
      clinicalHours: Number(progFormData.clinicalHours) || 1200,
      department: progFormData.department || 'Department of Nursing Science',
      tuition: progFormData.tuition || '₦3,800,000 per session',
      description: progFormData.description || '',
      certification: 'Registered Nurse (RN) / NMCN Licensure',
      curriculumOverview: [
        'Advanced Anatomy & Physiology',
        'Clinical Pharmacology',
        'Medical-Surgical Nursing I & II',
        'Community Health Practicum',
      ],
      learningOutcomes: [
        'Perform advanced clinical diagnostics',
        'Execute nursing interventions with empathy',
      ],
      entryRequirements: [
        '5 Credit passes in SSCE/WAEC/NECO including English, Math, Biology, Chem, Physics',
      ],
      careerPathways: ['Registered Nurse (RN)', 'Clinical Nurse Specialist', 'Hospital Supervisor'],
      entryType: progFormData.entryType || 'UTME / Direct Entry',
    };

    InsForgeService.saveProgramme(newProg);
    setProgrammes(InsForgeService.getProgrammes());
    setProgModalOpen(false);
    showToast('New academic programme added to public catalogue!');
  };

  const handleDeleteProgramme = (id: string, name: string) => {
    if (window.confirm(`Delete programme "${name}"?`)) {
      InsForgeService.deleteProgramme(id);
      setProgrammes(InsForgeService.getProgrammes());
      showToast(`Programme "${name}" deleted.`);
    }
  };

  // --- Handlers: News Events ---
  const handleSaveNews = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsFormData.title || !newsFormData.summary) return;

    const item: NewsEventItem = {
      id: `news-${Date.now()}`,
      type: 'announcement',
      title: newsFormData.title,
      category: (newsFormData.category as any) || 'Academics',
      date: newsFormData.date || 'Today',
      summary: newsFormData.summary,
      content: newsFormData.content || newsFormData.summary,
      imageUrl:
        newsFormData.imageUrl ||
        'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=800',
      featured: !!newsFormData.featured,
    };

    InsForgeService.saveNewsEvent(item);
    setNewsEvents(InsForgeService.getNewsAndEvents());
    setNewsModalOpen(false);
    showToast('New announcement published to News & Events page!');
  };

  const handleDeleteNews = (id: string) => {
    if (window.confirm('Delete this announcement?')) {
      InsForgeService.deleteNewsEvent(id);
      setNewsEvents(InsForgeService.getNewsAndEvents());
      showToast('Announcement removed.');
    }
  };

  // Filtered Users
  const filteredUsers = users.filter((u) => {
    const matchesRole = roleFilter === 'all' || u.role === roleFilter;
    const matchesSearch =
      u.name.toLowerCase().includes(userSearch.toLowerCase()) ||
      u.email.toLowerCase().includes(userSearch.toLowerCase()) ||
      (u.department && u.department.toLowerCase().includes(userSearch.toLowerCase())) ||
      (u.studentId && u.studentId.toLowerCase().includes(userSearch.toLowerCase())) ||
      (u.title && u.title.toLowerCase().includes(userSearch.toLowerCase()));
    return matchesRole && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#F5F8FA] pb-24">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#0A2540] text-white px-5 py-3 rounded-xl shadow-xl border border-teal-500/40 text-xs font-semibold flex items-center gap-2 animate-in slide-in-from-bottom-2">
          <CheckCircle2 className="w-4 h-4 text-[#00A8B5]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Admin Top Bar */}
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
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#00A8B5]" />
                <h1 className="text-xl sm:text-2xl font-black tracking-tight">
                  Central Administration &amp; CMS
                </h1>
                <span className="text-[10px] bg-teal-500/20 text-teal-300 font-mono px-2 py-0.5 rounded border border-teal-500/30">
                  SUPER ADMIN
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-0.5">
                Fortune College of Nursing · #6 Udo Usoro Lane, Efiat Offot, P.M.B. 1012, Uyo. Akwa Ibom State.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs text-slate-300 hidden md:inline">
              Logged in: <strong className="text-white">Prof. Arthur Vance (Provost)</strong>
            </span>
            <button
              onClick={onBackToSite}
              className="bg-[#00A8B5] hover:bg-[#00929e] text-white text-xs font-semibold px-4 py-2 rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <span>View Live Website</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Quick Website Page Switcher Strip */}
      <div className="bg-[#081C30] text-slate-300 text-xs px-4 sm:px-8 py-2.5 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2 text-[11px] font-semibold text-slate-400">
            <span>PREVIEW PAGES:</span>
            {[
              { id: 'home', label: 'Home' },
              { id: 'about', label: 'About Us' },
              { id: 'programmes', label: 'Programmes' },
              { id: 'clinical-training', label: 'Clinical Hospital' },
              { id: 'admissions', label: 'Admissions' },
              { id: 'faculty', label: 'Faculty' },
              { id: 'news-events', label: 'News & Events' },
              { id: 'campus-life', label: 'Campus Life' },
              { id: 'library', label: 'Medical Library' },
              { id: 'contact', label: 'Contact Us' },
            ].map((p) => (
              <button
                key={p.id}
                onClick={() => onNavigatePageView && onNavigatePageView(p.id)}
                className="hover:text-white px-2 py-0.5 rounded bg-white/5 hover:bg-white/15 transition-colors cursor-pointer"
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="text-[11px] text-[#00A8B5] font-medium flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#00A8B5] animate-pulse"></span>
            CMS Engine Active · Changes Save Directly to Local Persistence
          </div>
        </div>
      </div>

      {/* Main Admin Navigation Tabs */}
      <div className="bg-white border-b border-[#E5EAF0] px-4 sm:px-8 sticky top-0 z-20 shadow-xs">
        <div className="max-w-7xl mx-auto flex flex-wrap gap-2 sm:gap-6 text-xs sm:text-sm font-semibold">
          {[
            { id: 'users', label: `Users & Roles (${users.length})`, icon: Users },
            { id: 'pages', label: 'Website Pages CMS', icon: Layers },
            { id: 'enquiries', label: `Lead Enquiries (${inquiries.length})`, icon: FileText },
            { id: 'applications', label: `Applications (${applications.length})`, icon: Award },
            { id: 'settings', label: 'Institution & Contact Info', icon: Settings },
            { id: 'metrics', label: 'College Statistics', icon: HeartPulse },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`py-3.5 border-b-2 flex items-center gap-2 transition-all cursor-pointer ${
                  activeTab === tab.id
                    ? 'border-[#00A8B5] text-[#00A8B5]'
                    : 'border-transparent text-slate-600 hover:text-slate-900'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        {/* ========================================================= */}
        {/* TAB 1: USERS & ROLE-BASED ACCESS CONTROL                  */}
        {/* ========================================================= */}
        {activeTab === 'users' && (
          <div className="space-y-6">
            {/* Top Toolbar */}
            <div className="bg-white rounded-2xl p-6 border border-[#E5EAF0] shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#E5EAF0]">
                <div>
                  <span className="text-xs font-bold text-[#00A8B5] uppercase">
                    Institutional Identity &amp; Portal Permissions
                  </span>
                  <h2 className="text-xl sm:text-2xl font-black text-[#0A2540] mt-0.5">
                    User Accounts &amp; Role Management
                  </h2>
                  <p className="text-xs text-slate-500 mt-1">
                    Manage students, applicants, lecturers, clinical preceptors, officers, bursars,
                    librarians, parents, and alumni.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={handleResetUsers}
                    className="px-3.5 py-2 text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer"
                    title="Reset to default seed users"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Reset Default Roster</span>
                  </button>

                  <button
                    onClick={handleOpenAddUser}
                    className="px-4 py-2 text-xs font-bold text-white bg-[#00A8B5] hover:bg-[#00929e] rounded-xl flex items-center gap-2 shadow-sm transition-all cursor-pointer"
                  >
                    <UserPlus className="w-4 h-4" />
                    <span>Add New User</span>
                  </button>
                </div>
              </div>

              {/* Filters & Search */}
              <div className="pt-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 flex-1 max-w-md">
                  <div className="relative w-full">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                    <input
                      type="text"
                      placeholder="Search users by name, email, department, matric/applicant ID..."
                      value={userSearch}
                      onChange={(e) => setUserSearch(e.target.value)}
                      className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-[#E5EAF0] rounded-xl text-xs focus:outline-hidden focus:border-[#00A8B5]"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-xs font-semibold text-slate-500">Filter Role:</span>
                  <select
                    value={roleFilter}
                    onChange={(e) => setRoleFilter(e.target.value)}
                    className="px-3 py-2 bg-slate-50 border border-[#E5EAF0] rounded-xl text-xs font-medium focus:outline-hidden focus:border-[#00A8B5]"
                  >
                    <option value="all">All Roles ({users.length})</option>
                    <option value="student">Students</option>
                    <option value="applicant">Applicants</option>
                    <option value="lecturer">Lecturers / Faculty</option>
                    <option value="clinical_instructor">Clinical Instructors</option>
                    <option value="admissions_officer">Admissions Officers</option>
                    <option value="examination_officer">Examination Officers</option>
                    <option value="finance_officer">Finance / Bursary</option>
                    <option value="librarian">Librarians</option>
                    <option value="student_affairs">Student Affairs</option>
                    <option value="parent">Parents / Guardians</option>
                    <option value="alumni">Alumni</option>
                    <option value="admin">Administrators</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Users Table */}
            <div className="bg-white rounded-2xl border border-[#E5EAF0] shadow-xs overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#0A2540] text-white uppercase text-[10px] tracking-wider font-bold">
                    <tr>
                      <th className="py-3 px-4">User</th>
                      <th className="py-3 px-4">Role</th>
                      <th className="py-3 px-4">Department / Title</th>
                      <th className="py-3 px-4">Identifiers</th>
                      <th className="py-3 px-4">Status</th>
                      <th className="py-3 px-4 text-right">Actions &amp; Portal Test</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredUsers.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="text-center py-10 text-slate-400">
                          No users found matching your search criteria.
                        </td>
                      </tr>
                    ) : (
                      filteredUsers.map((user) => (
                        <tr key={user.id} className="hover:bg-slate-50/70 transition-colors">
                          {/* User Name & Email */}
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-3">
                              <img
                                src={
                                  user.avatar ||
                                  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200'
                                }
                                alt={user.name}
                                className="w-9 h-9 rounded-full object-cover border border-slate-200 shrink-0"
                              />
                              <div>
                                <span className="font-bold text-[#0A2540] block">{user.name}</span>
                                <span className="text-slate-400 font-mono text-[11px]">
                                  {user.email || 'No email attached'}
                                </span>
                              </div>
                            </div>
                          </td>

                          {/* Role */}
                          <td className="py-3 px-4">
                            <span
                              className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                                user.role === 'admin'
                                  ? 'bg-purple-100 text-purple-800 border border-purple-200'
                                  : user.role === 'student'
                                  ? 'bg-blue-100 text-blue-800 border border-blue-200'
                                  : user.role === 'lecturer' || user.role === 'clinical_instructor'
                                  ? 'bg-teal-100 text-teal-800 border border-teal-200'
                                  : user.role === 'finance_officer'
                                  ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                                  : 'bg-slate-100 text-slate-800 border border-slate-200'
                              }`}
                            >
                              {user.role.replace('_', ' ')}
                            </span>
                          </td>

                          {/* Department / Title */}
                          <td className="py-3 px-4 text-slate-600">
                            <div className="font-medium text-slate-800">{user.title || 'Staff / Member'}</div>
                            <div className="text-[11px] text-slate-400">{user.department || 'General'}</div>
                          </td>

                          {/* Student/Staff IDs */}
                          <td className="py-3 px-4 font-mono text-[11px] text-slate-600">
                            {user.studentId && <div>Matric: {user.studentId}</div>}
                            {user.applicantId && <div>App: {user.applicantId}</div>}
                            {!user.studentId && !user.applicantId && (
                              <div className="text-slate-400">UID: {user.id.slice(0, 10)}</div>
                            )}
                          </td>

                          {/* Status */}
                          <td className="py-3 px-4">
                            <button
                              onClick={() => handleToggleUserStatus(user.id)}
                              className={`px-2 py-0.5 rounded text-[10px] font-bold transition-colors cursor-pointer ${
                                user.status === 'Suspended'
                                  ? 'bg-rose-100 text-rose-800 hover:bg-rose-200'
                                  : 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                              }`}
                              title="Click to toggle status"
                            >
                              {user.status || 'Active'}
                            </button>
                          </td>

                          {/* Actions */}
                          <td className="py-3 px-4 text-right">
                            <div className="flex items-center justify-end gap-1.5">
                              {/* Impersonate / Test Portal Button */}
                              {onImpersonateUser && user.role !== 'admin' && (
                                <button
                                  onClick={() => onImpersonateUser(user)}
                                  className="px-2.5 py-1 rounded bg-[#00A8B5]/10 hover:bg-[#00A8B5] hover:text-white text-[#00A8B5] font-semibold text-[11px] flex items-center gap-1 transition-colors cursor-pointer"
                                  title={`Open portal as ${user.name}`}
                                >
                                  <Eye className="w-3.5 h-3.5" />
                                  <span>Test Portal</span>
                                </button>
                              )}

                              <button
                                onClick={() => handleOpenEditUser(user)}
                                className="p-1.5 rounded hover:bg-slate-100 text-slate-600 transition-colors cursor-pointer"
                                title="Edit user"
                              >
                                <Edit className="w-3.5 h-3.5" />
                              </button>

                              <button
                                onClick={() => handleDeleteUser(user.id, user.name)}
                                className="p-1.5 rounded hover:bg-rose-50 text-rose-500 transition-colors cursor-pointer"
                                title="Delete user"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 2: WEBSITE PAGES CMS & EDITABLE CONTENT               */}
        {/* ========================================================= */}
        {activeTab === 'pages' && (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-6 border border-[#E5EAF0] shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#E5EAF0]">
                <div>
                  <span className="text-xs font-bold text-[#00A8B5] uppercase">
                    Content Management System
                  </span>
                  <h2 className="text-xl sm:text-2xl font-black text-[#0A2540]">
                    Manage Website Pages Content
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Live editable content for all public-facing pages of Fortune College of Nursing.
                  </p>
                </div>

                {/* Sub-section buttons */}
                <div className="flex flex-wrap gap-2 text-xs font-bold">
                  {[
                    { id: 'hero', label: 'Home Hero & Cards' },
                    { id: 'about', label: 'About Us Content' },
                    { id: 'programmes', label: `Programmes (${programmes.length})` },
                    { id: 'news', label: `News & Announcements (${newsEvents.length})` },
                    { id: 'gallery', label: `Campus Life Gallery (${gallery.length})` },
                  ].map((sec) => (
                    <button
                      key={sec.id}
                      onClick={() => setActivePageSection(sec.id as any)}
                      className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                        activePageSection === sec.id
                          ? 'bg-[#00A8B5] text-white shadow-xs'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {sec.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Sub-section: Hero CMS */}
              {activePageSection === 'hero' && (
                <form onSubmit={handleSaveHero} className="space-y-6 mt-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">
                        Pill Badge Text
                      </label>
                      <input
                        type="text"
                        value={heroConfig.badge}
                        onChange={(e) => setHeroConfig({ ...heroConfig, badge: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg border border-slate-200"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">
                        Primary CTA Button Text
                      </label>
                      <input
                        type="text"
                        value={heroConfig.primaryCtaText}
                        onChange={(e) =>
                          setHeroConfig({ ...heroConfig, primaryCtaText: e.target.value })
                        }
                        className="w-full px-3 py-2 rounded-lg border border-slate-200"
                      />
                    </div>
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
                    <label className="block font-semibold text-slate-700 mb-1">
                      Subheadline / Supporting Narrative
                    </label>
                    <textarea
                      rows={3}
                      value={heroConfig.subheadline}
                      onChange={(e) =>
                        setHeroConfig({ ...heroConfig, subheadline: e.target.value })
                      }
                      className="w-full px-3 py-2 rounded-lg border border-slate-200"
                    />
                  </div>

                  {/* 3 Pillar Cards */}
                  <div className="pt-4 border-t border-slate-100">
                    <h3 className="font-bold text-sm text-[#0A2540] mb-3">
                      Three Hero Pillar Cards
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                      <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
                        <span className="font-bold text-[#00A8B5]">Pillar 1: Curriculum</span>
                        <input
                          type="text"
                          value={heroConfig.feature1Title}
                          onChange={(e) =>
                            setHeroConfig({ ...heroConfig, feature1Title: e.target.value })
                          }
                          className="w-full px-2 py-1 rounded border border-slate-200 font-bold"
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

                      <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
                        <span className="font-bold text-[#00A8B5]">Pillar 2: Simulation Hospital</span>
                        <input
                          type="text"
                          value={heroConfig.feature2Title}
                          onChange={(e) =>
                            setHeroConfig({ ...heroConfig, feature2Title: e.target.value })
                          }
                          className="w-full px-2 py-1 rounded border border-slate-200 font-bold"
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

                      <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
                        <span className="font-bold text-[#00A8B5]">Pillar 3: Clinical Rotations</span>
                        <input
                          type="text"
                          value={heroConfig.feature3Title}
                          onChange={(e) =>
                            setHeroConfig({ ...heroConfig, feature3Title: e.target.value })
                          }
                          className="w-full px-2 py-1 rounded border border-slate-200 font-bold"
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

                  <div className="flex justify-end pt-2">
                    <button
                      type="submit"
                      className="bg-[#00A8B5] hover:bg-[#00929e] text-white text-xs font-bold px-6 py-2.5 rounded-xl flex items-center gap-2 shadow-sm transition-all cursor-pointer"
                    >
                      <Save className="w-4 h-4" />
                      <span>Save Hero Content</span>
                    </button>
                  </div>
                </form>
              )}

              {/* Sub-section: About Page */}
              {activePageSection === 'about' && (
                <div className="space-y-6 mt-6 text-xs">
                  <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 space-y-4">
                    <h3 className="text-sm font-bold text-[#0A2540]">
                      About Fortune College of Nursing · Institutional Narrative
                    </h3>
                    <p className="text-slate-600 leading-relaxed">
                      Founded in 1999 in Uyo, Akwa Ibom State, Fortune College of Nursing is accredited by
                      the Nursing and Midwifery Council of Nigeria (NMCN) and the National Board for Technical
                      Education (NBTE). The college trains clinical nurse leaders equipped with compassionate
                      bedside care and scientific excellence.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                      <div className="p-3 bg-white rounded-lg border border-slate-200">
                        <strong className="block text-[#00A8B5] mb-1">Our Mission</strong>
                        <span>
                          To prepare compassionate, clinically adept nurse leaders through evidence-based
                          education and immersive hospital rotations.
                        </span>
                      </div>
                      <div className="p-3 bg-white rounded-lg border border-slate-200">
                        <strong className="block text-[#00A8B5] mb-1">Our Vision</strong>
                        <span>
                          To be Nigeria and West Africa's leading healthcare nursing institution, renowned
                          for transformative bedside care and scientific scholarship.
                        </span>
                      </div>
                      <div className="p-3 bg-white rounded-lg border border-slate-200">
                        <strong className="block text-[#00A8B5] mb-1">Core Values</strong>
                        <span>
                          Clinical Empathy, Academic Rigor, Professional Integrity, Patient Advocacy, and
                          Lifelong Scholarship.
                        </span>
                      </div>
                    </div>
                    <div className="pt-2">
                      <button
                        onClick={() => onNavigatePageView && onNavigatePageView('about')}
                        className="text-[#00A8B5] hover:underline font-bold flex items-center gap-1 cursor-pointer"
                      >
                        <span>Preview Full About Us Page</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Sub-section: Programmes */}
              {activePageSection === 'programmes' && (
                <div className="space-y-4 mt-6">
                  <div className="flex justify-between items-center">
                    <h3 className="font-bold text-sm text-[#0A2540]">
                      Academic Programmes ({programmes.length})
                    </h3>
                    <button
                      onClick={() => setProgModalOpen(true)}
                      className="px-3.5 py-1.5 text-xs font-bold text-white bg-[#00A8B5] hover:bg-[#00929e] rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Programme</span>
                    </button>
                  </div>

                  <div className="divide-y divide-slate-100 border border-slate-200 rounded-xl overflow-hidden">
                    {programmes.map((p) => (
                      <div
                        key={p.id}
                        className="p-4 bg-white hover:bg-slate-50 flex flex-wrap items-center justify-between gap-4 text-xs transition-colors"
                      >
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="bg-teal-50 text-[#00A8B5] font-bold px-2 py-0.5 rounded text-[10px]">
                              {p.code || p.qualification || 'NUR'}
                            </span>
                            <h4 className="font-bold text-sm text-[#0A2540]">{p.name}</h4>
                          </div>
                          <div className="text-slate-500 mt-1">
                            {p.qualification} · {p.duration} · {p.clinicalHours} Clinical Hours · {p.tuition || 'Accredited Curriculum'}
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleDeleteProgramme(p.id, p.name)}
                            className="p-1.5 rounded hover:bg-rose-50 text-rose-500 transition-colors cursor-pointer"
                            title="Delete Programme"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Sub-section: News & Announcements */}
              {activePageSection === 'news' && (
                <div className="space-y-4 mt-6">
                  <div className="flex justify-between items-center">
                    <h3 className="font-bold text-sm text-[#0A2540]">
                      Published News &amp; Events ({newsEvents.length})
                    </h3>
                    <button
                      onClick={() => setNewsModalOpen(true)}
                      className="px-3.5 py-1.5 text-xs font-bold text-white bg-[#00A8B5] hover:bg-[#00929e] rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Post Announcement</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {newsEvents.map((item) => (
                      <div
                        key={item.id}
                        className="p-4 bg-white rounded-xl border border-slate-200 space-y-2 text-xs"
                      >
                        <div className="flex justify-between items-start">
                          <span className="bg-teal-50 text-[#00A8B5] font-bold px-2 py-0.5 rounded text-[10px]">
                            {item.category}
                          </span>
                          <span className="text-slate-400 text-[11px]">{item.date}</span>
                        </div>
                        <h4 className="font-bold text-sm text-[#0A2540] line-clamp-1">
                          {item.title}
                        </h4>
                        <p className="text-slate-500 line-clamp-2">{item.summary}</p>
                        <div className="pt-2 flex justify-between items-center border-t border-slate-100">
                          <span className="text-[11px] text-slate-400">
                            {item.featured ? 'Featured on Home' : 'Standard Bulletin'}
                          </span>
                          <button
                            onClick={() => handleDeleteNews(item.id)}
                            className="text-rose-500 hover:text-rose-700 font-semibold cursor-pointer"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Sub-section: Gallery */}
              {activePageSection === 'gallery' && (
                <div className="space-y-4 mt-6">
                  <h3 className="font-bold text-sm text-[#0A2540]">
                    Campus Life &amp; Simulation Suite Photography ({gallery.length})
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                    {gallery.map((g) => (
                      <div
                        key={g.id}
                        className="rounded-xl overflow-hidden border border-slate-200 bg-white shadow-xs group"
                      >
                        <div className="aspect-4/3 relative overflow-hidden bg-slate-100">
                          <img
                            src={g.imageUrl}
                            alt={g.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                          />
                        </div>
                        <div className="p-3 text-xs">
                          <span className="text-[10px] text-[#00A8B5] font-bold uppercase block">
                            {g.category}
                          </span>
                          <span className="font-bold text-slate-800 line-clamp-1">{g.title}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 3: LEAD ENQUIRIES                                     */}
        {/* ========================================================= */}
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
                    {inq.message && (
                      <p className="text-slate-600 italic">"{inq.message}"</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 4: ADMISSIONS APPLICATIONS                            */}
        {/* ========================================================= */}
        {activeTab === 'applications' && (
          <div className="bg-white rounded-2xl p-6 border border-[#E5EAF0] shadow-xs space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-[#E5EAF0]">
              <div>
                <span className="text-xs font-bold text-[#00A8B5] uppercase">
                  Registrar &amp; Admissions Board
                </span>
                <h2 className="text-xl font-bold text-[#0A2540] mt-0.5">
                  Admissions Applications Dossiers
                </h2>
                <p className="text-xs text-slate-500">
                  Manage applicant evaluation, interview scheduling, offer letters, and enrollment.
                </p>
              </div>
              <span className="text-xs bg-teal-50 text-[#00A8B5] font-bold px-3 py-1 rounded-full border border-teal-200">
                {applications.length} Active Dossiers
              </span>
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

        {/* ========================================================= */}
        {/* TAB 5: INSTITUTION SETTINGS & CONTACT INFO                */}
        {/* ========================================================= */}
        {activeTab === 'settings' && (
          <form
            onSubmit={handleSaveSettings}
            className="bg-white rounded-2xl p-6 sm:p-8 border border-[#E5EAF0] shadow-xs space-y-6"
          >
            <div>
              <span className="text-xs font-bold text-[#00A8B5] uppercase">
                Campus Contact Bar &amp; Accreditation
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-[#0A2540] mt-0.5">
                Institution Headquarters &amp; Notification Bar
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Updates sync live across the sticky notification bar, footer, and Contact Us page.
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

              <div className="sm:col-span-2">
                <label className="block font-semibold text-slate-700 mb-1">
                  Campus Address (Updated to Uyo, Akwa Ibom State) *
                </label>
                <input
                  type="text"
                  value={settings.address}
                  onChange={(e) => setSettings({ ...settings, address: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-teal-300 bg-teal-50/30 font-semibold text-slate-800"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Official College Phone</label>
                <input
                  type="text"
                  value={settings.phone}
                  onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Admissions Office Email
                </label>
                <input
                  type="email"
                  value={settings.admissionsEmail}
                  onChange={(e) => setSettings({ ...settings, admissionsEmail: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Support &amp; Academic Registrar Email
                </label>
                <input
                  type="email"
                  value={settings.supportEmail}
                  onChange={(e) => setSettings({ ...settings, supportEmail: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Campus Office Working Hours
                </label>
                <input
                  type="text"
                  value={settings.officeHours}
                  onChange={(e) => setSettings({ ...settings, officeHours: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block font-semibold text-slate-700 mb-1">
                  Emergency Medical / Urgent Hotline
                </label>
                <input
                  type="text"
                  value={settings.emergencyContact}
                  onChange={(e) =>
                    setSettings({ ...settings, emergencyContact: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-200"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block font-semibold text-slate-700 mb-1">
                  Official Accreditation Notice
                </label>
                <input
                  type="text"
                  value={settings.accreditationText}
                  onChange={(e) =>
                    setSettings({ ...settings, accreditationText: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-200"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex justify-end">
              <button
                type="submit"
                className="bg-[#00A8B5] hover:bg-[#00929e] text-white text-xs font-bold px-6 py-2.5 rounded-xl flex items-center gap-2 shadow-sm transition-all cursor-pointer"
              >
                <Save className="w-4 h-4" />
                <span>Save Institution Details</span>
              </button>
            </div>
          </form>
        )}

        {/* ========================================================= */}
        {/* TAB 6: STATISTICS & METRICS                               */}
        {/* ========================================================= */}
        {activeTab === 'metrics' && (
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#E5EAF0] shadow-xs space-y-6">
            <div>
              <span className="text-xs font-bold text-[#00A8B5] uppercase">
                Impact &amp; Performance
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-[#0A2540] mt-0.5">
                College Statistics &amp; Key Highlights
              </h2>
              <p className="text-xs text-slate-500 mt-1">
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
                className="bg-[#00A8B5] hover:bg-[#00929e] text-white text-xs font-bold px-6 py-2.5 rounded-xl flex items-center gap-2 shadow-sm transition-all cursor-pointer"
              >
                <Save className="w-4 h-4" />
                <span>Save Metrics Grid</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* ========================================================= */}
      {/* MODAL: ADD / EDIT USER                                    */}
      {/* ========================================================= */}
      {userModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 animate-in fade-in zoom-in-95">
            <div className="flex justify-between items-center pb-4 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <UserPlus className="w-5 h-5 text-[#00A8B5]" />
                <h3 className="font-bold text-base text-[#0A2540]">
                  {editingUser ? 'Edit User Profile' : 'Add New User'}
                </h3>
              </div>
              <button
                onClick={() => setUserModalOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-600 rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveUser} className="space-y-4 mt-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  value={userFormData.name}
                  onChange={(e) => setUserFormData({ ...userFormData, name: e.target.value })}
                  placeholder="e.g. Dr. Jennifer Davis, RN"
                  className="w-full px-3 py-2 rounded-lg border border-slate-200"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Email Address *</label>
                <input
                  type="email"
                  required
                  value={userFormData.email}
                  onChange={(e) => setUserFormData({ ...userFormData, email: e.target.value })}
                  placeholder="jennifer@fortunecollege.edu.ng"
                  className="w-full px-3 py-2 rounded-lg border border-slate-200"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Role *</label>
                  <select
                    value={userFormData.role}
                    onChange={(e) =>
                      setUserFormData({ ...userFormData, role: e.target.value as UserRole })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 font-semibold"
                  >
                    <option value="student">Student</option>
                    <option value="applicant">Applicant</option>
                    <option value="lecturer">Lecturer / Faculty</option>
                    <option value="clinical_instructor">Clinical Instructor</option>
                    <option value="admissions_officer">Admissions Officer</option>
                    <option value="examination_officer">Examination Officer</option>
                    <option value="finance_officer">Finance / Bursar</option>
                    <option value="librarian">Librarian</option>
                    <option value="student_affairs">Student Affairs</option>
                    <option value="parent">Parent / Guardian</option>
                    <option value="alumni">Alumni</option>
                    <option value="admin">Admin</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Account Status</label>
                  <select
                    value={userFormData.status}
                    onChange={(e) =>
                      setUserFormData({ ...userFormData, status: e.target.value as any })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-slate-200"
                  >
                    <option value="Active">Active</option>
                    <option value="Suspended">Suspended</option>
                    <option value="Pending">Pending</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Designation / Academic Title
                </label>
                <input
                  type="text"
                  value={userFormData.title || ''}
                  onChange={(e) => setUserFormData({ ...userFormData, title: e.target.value })}
                  placeholder="e.g. Senior Lecturer in Pharmacology"
                  className="w-full px-3 py-2 rounded-lg border border-slate-200"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Department</label>
                <input
                  type="text"
                  value={userFormData.department || ''}
                  onChange={(e) => setUserFormData({ ...userFormData, department: e.target.value })}
                  placeholder="e.g. Department of Nursing Science"
                  className="w-full px-3 py-2 rounded-lg border border-slate-200"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Matric / Student ID</label>
                  <input
                    type="text"
                    value={userFormData.studentId || ''}
                    onChange={(e) => setUserFormData({ ...userFormData, studentId: e.target.value })}
                    placeholder="FCN-2026-..."
                    className="w-full px-3 py-2 rounded-lg border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Applicant Dossier ID</label>
                  <input
                    type="text"
                    value={userFormData.applicantId || ''}
                    onChange={(e) => setUserFormData({ ...userFormData, applicantId: e.target.value })}
                    placeholder="APP-2026-..."
                    className="w-full px-3 py-2 rounded-lg border border-slate-200"
                  />
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setUserModalOpen(false)}
                  className="px-4 py-2 rounded-lg text-slate-600 bg-slate-100 hover:bg-slate-200 font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-[#00A8B5] hover:bg-[#00929e] text-white font-bold cursor-pointer"
                >
                  {editingUser ? 'Update User' : 'Save User'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* MODAL: ADD PROGRAMME                                      */}
      {/* ========================================================= */}
      {progModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 animate-in fade-in zoom-in-95">
            <div className="flex justify-between items-center pb-4 border-b border-slate-100">
              <h3 className="font-bold text-base text-[#0A2540]">Add Academic Programme</h3>
              <button
                onClick={() => setProgModalOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-600 rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProgramme} className="space-y-4 mt-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Programme Title *</label>
                <input
                  type="text"
                  required
                  value={progFormData.name}
                  onChange={(e) => setProgFormData({ ...progFormData, name: e.target.value })}
                  placeholder="e.g. Master of Science in Nursing Education (M.Sc.)"
                  className="w-full px-3 py-2 rounded-lg border border-slate-200"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Course Code *</label>
                  <input
                    type="text"
                    required
                    value={progFormData.code}
                    onChange={(e) => setProgFormData({ ...progFormData, code: e.target.value })}
                    placeholder="MSN-EDU"
                    className="w-full px-3 py-2 rounded-lg border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Degree / Qualification</label>
                  <input
                    type="text"
                    value={progFormData.qualification}
                    onChange={(e) =>
                      setProgFormData({ ...progFormData, qualification: e.target.value })
                    }
                    placeholder="M.Sc. / B.N.Sc. / RN"
                    className="w-full px-3 py-2 rounded-lg border border-slate-200"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Duration</label>
                  <input
                    type="text"
                    value={progFormData.duration}
                    onChange={(e) => setProgFormData({ ...progFormData, duration: e.target.value })}
                    placeholder="2 Years / 4 Years"
                    className="w-full px-3 py-2 rounded-lg border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Clinical Hours</label>
                  <input
                    type="number"
                    value={progFormData.clinicalHours}
                    onChange={(e) =>
                      setProgFormData({ ...progFormData, clinicalHours: Number(e.target.value) })
                    }
                    placeholder="1200"
                    className="w-full px-3 py-2 rounded-lg border border-slate-200"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Tuition / Levy</label>
                <input
                  type="text"
                  value={progFormData.tuition}
                  onChange={(e) => setProgFormData({ ...progFormData, tuition: e.target.value })}
                  placeholder="₦3,800,000 per academic session"
                  className="w-full px-3 py-2 rounded-lg border border-slate-200"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Overview Description</label>
                <textarea
                  rows={3}
                  value={progFormData.description}
                  onChange={(e) =>
                    setProgFormData({ ...progFormData, description: e.target.value })
                  }
                  placeholder="Brief summary of syllabus and clinical competency outcomes..."
                  className="w-full px-3 py-2 rounded-lg border border-slate-200"
                />
              </div>

              <div className="pt-3 border-t border-slate-100 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setProgModalOpen(false)}
                  className="px-4 py-2 rounded-lg text-slate-600 bg-slate-100 hover:bg-slate-200 font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-[#00A8B5] hover:bg-[#00929e] text-white font-bold cursor-pointer"
                >
                  Save Programme
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* MODAL: POST NEWS / EVENT                                  */}
      {/* ========================================================= */}
      {newsModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 animate-in fade-in zoom-in-95">
            <div className="flex justify-between items-center pb-4 border-b border-slate-100">
              <h3 className="font-bold text-base text-[#0A2540]">Publish News or Announcement</h3>
              <button
                onClick={() => setNewsModalOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-600 rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveNews} className="space-y-4 mt-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Headline *</label>
                <input
                  type="text"
                  required
                  value={newsFormData.title}
                  onChange={(e) => setNewsFormData({ ...newsFormData, title: e.target.value })}
                  placeholder="e.g. 2026/2027 Entrance Examination & Screening Dates Announced"
                  className="w-full px-3 py-2 rounded-lg border border-slate-200"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Category</label>
                  <select
                    value={newsFormData.category}
                    onChange={(e) =>
                      setNewsFormData({ ...newsFormData, category: e.target.value as any })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-slate-200"
                  >
                    <option value="Academics">Academics</option>
                    <option value="Clinical">Clinical Rotations</option>
                    <option value="Admissions">Admissions</option>
                    <option value="Campus Life">Campus Life</option>
                    <option value="Research">Research &amp; Scholarship</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Display Date</label>
                  <input
                    type="text"
                    value={newsFormData.date}
                    onChange={(e) => setNewsFormData({ ...newsFormData, date: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Summary *</label>
                <textarea
                  rows={2}
                  required
                  value={newsFormData.summary}
                  onChange={(e) => setNewsFormData({ ...newsFormData, summary: e.target.value })}
                  placeholder="Short introductory summary for bulletin..."
                  className="w-full px-3 py-2 rounded-lg border border-slate-200"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Full Article / Notice Body</label>
                <textarea
                  rows={4}
                  value={newsFormData.content}
                  onChange={(e) => setNewsFormData({ ...newsFormData, content: e.target.value })}
                  placeholder="Detailed announcement details..."
                  className="w-full px-3 py-2 rounded-lg border border-slate-200"
                />
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="featuredNews"
                  checked={newsFormData.featured}
                  onChange={(e) =>
                    setNewsFormData({ ...newsFormData, featured: e.target.checked })
                  }
                  className="rounded text-[#00A8B5]"
                />
                <label htmlFor="featuredNews" className="font-semibold text-slate-700">
                  Feature this announcement on Homepage News Carousel
                </label>
              </div>

              <div className="pt-3 border-t border-slate-100 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setNewsModalOpen(false)}
                  className="px-4 py-2 rounded-lg text-slate-600 bg-slate-100 hover:bg-slate-200 font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-[#00A8B5] hover:bg-[#00929e] text-white font-bold cursor-pointer"
                >
                  Publish Announcement
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
