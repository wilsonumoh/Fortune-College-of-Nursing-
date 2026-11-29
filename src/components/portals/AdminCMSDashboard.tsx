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
  Stethoscope,
  MessageSquare,
  X,
  RefreshCw,
  Sparkles,
  UploadCloud,
  CloudUpload,
  KeyRound,
  Send,
  AlertCircle,
  EyeOff,
  Lock,
  UserCheck,
} from 'lucide-react';
import {
  InstitutionSettings,
  HeroConfig,
  SiteCardImages,
  Programme,
  ProgrammeInquiry,
  AdmissionApplication,
  MetricStat,
  Testimonial,
  User,
  UserRole,
  NewsEventItem,
  GalleryItem,
  PasswordResetRequest,
} from '../../types';
import { FirebaseService } from '../../services/firebaseService';

interface AdminCMSDashboardProps {
  currentUser?: User;
  onBackToSite: () => void;
  onRefreshGlobalData: () => void;
  onImpersonateUser?: (user: User) => void;
  onNavigatePageView?: (view: string) => void;
  onOpenAuth?: () => void;
}

const STAFF_GOVERNANCE_ROLES: UserRole[] = [
  'admin',
  'clinical_instructor',
  'lecturer',
  'admissions_officer',
  'examination_officer',
  'finance_officer',
  'librarian',
  'student_affairs',
];

export const AdminCMSDashboard: React.FC<AdminCMSDashboardProps> = ({
  currentUser: _currentUser,
  onBackToSite,
  onRefreshGlobalData,
  onImpersonateUser,
  onNavigatePageView,
  onOpenAuth,
}) => {
  const [activeTab, setActiveTab] = useState<
    'users' | 'pages' | 'media' | 'enquiries' | 'applications' | 'settings' | 'metrics'
  >('users');

  // Sub-tab for pages CMS
  const [activePageSection, setActivePageSection] = useState<
    'hero' | 'about' | 'programmes' | 'news' | 'gallery' | 'images'
  >('hero');

  // State
  const [users, setUsers] = useState<User[]>(FirebaseService.getUsers());
  const [settings, setSettings] = useState<InstitutionSettings>(FirebaseService.getSettings());
  const [heroConfig, setHeroConfig] = useState<HeroConfig>(FirebaseService.getHeroConfig());
  const [inquiries, setInquiries] = useState<ProgrammeInquiry[]>(FirebaseService.getInquiries());
  const [applications, setApplications] = useState<AdmissionApplication[]>(
    FirebaseService.getApplications()
  );
  const [programmes, setProgrammes] = useState<Programme[]>(FirebaseService.getProgrammes());
  const [metrics, setMetrics] = useState<MetricStat[]>(FirebaseService.getMetrics());
  const [newsEvents, setNewsEvents] = useState<NewsEventItem[]>(FirebaseService.getNewsAndEvents());
  const [gallery, setGallery] = useState<GalleryItem[]>(FirebaseService.getGallery());
  const [siteImages, setSiteImages] = useState<SiteCardImages>(FirebaseService.getSiteImages());
  const [testimonials, setTestimonials] = useState<Testimonial[]>(FirebaseService.getTestimonials());

  // Image CMS Filter & Search
  const [imageCategoryFilter, setImageCategoryFilter] = useState<string>('all');
  const [imageSearchQuery, setImageSearchQuery] = useState<string>('');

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
  const [uploadingAssetId, setUploadingAssetId] = useState<string | null>(null);
  const [publishingCloud, setPublishingCloud] = useState(false);

  // Super Admin Staff Auth Provisioning & Password Reset Governance
  const isSuperAdmin = FirebaseService.auth.isSuperAdmin();
  const [passwordResetRequests, setPasswordResetRequests] = useState<PasswordResetRequest[]>(
    FirebaseService.getPasswordResetRequests()
  );
  const [batchPassword, setBatchPassword] = useState('');
  const [showBatchPassword, setShowBatchPassword] = useState(false);
  const [provisioningAll, setProvisioningAll] = useState(false);
  const [provisionSummary, setProvisionSummary] = useState<{
    created: string[];
    alreadyExists: string[];
    failed: Array<{ email: string; error: string }>;
  } | null>(null);
  const [newUserPassword, setNewUserPassword] = useState('');
  const [savingUser, setSavingUser] = useState(false);
  const [userModalError, setUserModalError] = useState<string | null>(null);
  const [processingResetId, setProcessingResetId] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  React.useEffect(() => {
    return FirebaseService.onChange(() => {
      setUsers(FirebaseService.getUsers());
      setSettings(FirebaseService.getSettings());
      setHeroConfig(FirebaseService.getHeroConfig());
      setInquiries(FirebaseService.getInquiries());
      setApplications(FirebaseService.getApplications());
      setProgrammes(FirebaseService.getProgrammes());
      setMetrics(FirebaseService.getMetrics());
      setNewsEvents(FirebaseService.getNewsAndEvents());
      setGallery(FirebaseService.getGallery());
      setSiteImages(FirebaseService.getSiteImages());
      setTestimonials(FirebaseService.getTestimonials());
      setPasswordResetRequests(FirebaseService.getPasswordResetRequests());
    });
  }, []);

  const handleUploadImageToStorage = async (
    file: File | undefined,
    assetId: string,
    folder: string,
    onUrlReady: (url: string, key?: string) => void
  ) => {
    if (!file) return;
    setUploadingAssetId(assetId);
    const res = await FirebaseService.uploadMediaAsset(file, folder);
    setUploadingAssetId(null);
    if (res.error || !res.url) {
      showToast(res.error || 'Upload failed.');
      return;
    }
    onUrlReady(res.url, res.key);
    showToast('Optimized image uploaded and synced across Cloud Firestore!');
  };

  const handlePublishToCloud = async () => {
    setPublishingCloud(true);
    const res = await FirebaseService.publishAllContentToCloud();
    setPublishingCloud(false);
    if (!res.success) {
      showToast(res.error || 'Failed to sync to Firebase Cloud Firestore.');
    } else {
      showToast('All settings, logo, WhatsApp number, cards & programmes synced to Cloud Firestore!');
    }
  };

  // --- Handlers: Settings & Content ---
  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    FirebaseService.updateSettings(settings);
    onRefreshGlobalData();
    showToast('Institution settings and contact info saved successfully!');
  };

  const handleSaveHero = (e: React.FormEvent) => {
    e.preventDefault();
    FirebaseService.updateHeroConfig(heroConfig);
    onRefreshGlobalData();
    showToast('Homepage hero content updated successfully!');
  };

  // --- Handlers: Site & Card Images CMS ---
  const handleSaveAllSiteImages = () => {
    FirebaseService.saveSiteImages(siteImages);
    if (siteImages.heroImage && heroConfig.heroImage !== siteImages.heroImage) {
      const updatedHero = { ...heroConfig, heroImage: siteImages.heroImage };
      setHeroConfig(updatedHero);
      FirebaseService.updateHeroConfig(updatedHero);
    }
    onRefreshGlobalData();
    showToast('All card and page images saved and synced across all pages!');
  };

  const handleUpdateSiteImageField = (key: keyof SiteCardImages, value: string) => {
    const updated = { ...siteImages, [key]: value };
    setSiteImages(updated);
  };

  const handleUpdateProgrammeImage = (programmeId: string, newImageUrl: string) => {
    const updatedList = programmes.map((p) =>
      p.id === programmeId ? { ...p, imageUrl: newImageUrl } : p
    );
    setProgrammes(updatedList);
    const prog = updatedList.find((p) => p.id === programmeId);
    if (prog) {
      FirebaseService.saveProgramme(prog);
      onRefreshGlobalData();
      showToast(`Card image for "${prog.name}" saved!`);
    }
  };

  const handleUpdateGalleryImage = (galleryId: string, newImageUrl: string) => {
    const updatedList = gallery.map((g) =>
      g.id === galleryId ? { ...g, imageUrl: newImageUrl } : g
    );
    setGallery(updatedList);
    const gItem = updatedList.find((g) => g.id === galleryId);
    if (gItem) {
      FirebaseService.saveGalleryItem(gItem);
      onRefreshGlobalData();
      showToast(`Gallery card "${gItem.title}" image updated!`);
    }
  };

  const handleUpdateNewsImage = (newsId: string, newImageUrl: string) => {
    const updatedList = newsEvents.map((n) =>
      n.id === newsId ? { ...n, imageUrl: newImageUrl } : n
    );
    setNewsEvents(updatedList);
    const nItem = updatedList.find((n) => n.id === newsId);
    if (nItem) {
      FirebaseService.saveNewsEvent(nItem);
      onRefreshGlobalData();
      showToast('News card cover image updated!');
    }
  };

  const handleResetSiteImages = () => {
    const def = FirebaseService.resetSiteImages();
    setSiteImages(def);
    onRefreshGlobalData();
    showToast('All card and page images reset to defaults.');
  };

  const handleUpdateInquiryStatus = (id: string, status: ProgrammeInquiry['status']) => {
    FirebaseService.updateInquiryStatus(id, status);
    setInquiries(FirebaseService.getInquiries());
    showToast(`Inquiry status updated to ${status}`);
  };

  const handleUpdateApplicationStatus = (
    id: string,
    status: AdmissionApplication['status']
  ) => {
    FirebaseService.updateApplication(id, { status });
    setApplications(FirebaseService.getApplications());
    showToast(`Application status updated to ${status}`);
  };

  const handleSaveMetrics = () => {
    FirebaseService.updateMetrics(metrics);
    onRefreshGlobalData();
    showToast('Campus statistics and metric badges updated!');
  };

  // --- Handlers: User Management ---
  const handleOpenAddUser = () => {
    setEditingUser(null);
    setNewUserPassword('');
    setUserModalError(null);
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
    if (user.role === 'admin' && !isSuperAdmin) {
      showToast('Only the Super Admin can modify School Admin accounts.');
      return;
    }
    setEditingUser(user);
    setNewUserPassword('');
    setUserModalError(null);
    setUserFormData({ ...user });
    setUserModalOpen(true);
  };

  const handleSaveUser = async (e: React.FormEvent) => {
    e.preventDefault();
    setUserModalError(null);
    if (!userFormData.name || !userFormData.email || !userFormData.role) return;

    if (userFormData.role === 'admin' && !isSuperAdmin) {
      setUserModalError('Only the Super Admin can create or assign School Admin accounts.');
      return;
    }

    const baseAvatar =
      userFormData.avatar ||
      'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200';

    if (!editingUser && newUserPassword.trim()) {
      if (newUserPassword.trim().length < 6) {
        setUserModalError('Initial login password must be at least 6 characters long.');
        return;
      }
      setSavingUser(true);
      const res = await FirebaseService.provisionStaffOrAdminUser({
        user: {
          name: userFormData.name.trim(),
          email: userFormData.email.trim(),
          role: userFormData.role as UserRole,
          title: userFormData.title || '',
          department: userFormData.department || 'Department of Nursing Science',
          studentId: userFormData.studentId,
          applicantId: userFormData.applicantId,
          status: userFormData.status || 'Active',
          joinedDate: userFormData.joinedDate || new Date().toISOString().split('T')[0],
          avatar: baseAvatar,
        },
        password: newUserPassword.trim(),
      });
      setSavingUser(false);

      if (res.error || !res.user) {
        setUserModalError(res.error || 'Unable to provision Firebase Auth login.');
        return;
      }

      setUsers(FirebaseService.getUsers());
      setUserModalOpen(false);
      setNewUserPassword('');
      showToast(
        res.user.role === 'admin'
          ? `School Admin "${res.user.name}" provisioned and active!`
          : `User "${res.user.name}" provisioned with Firebase login!`
      );
      return;
    }

    const userToSave: User = {
      id: editingUser ? editingUser.id : `usr-${Date.now()}`,
      name: userFormData.name.trim(),
      email: userFormData.email.trim(),
      role: userFormData.role as UserRole,
      title: userFormData.title || '',
      department: userFormData.department || 'Department of Nursing Science',
      studentId: userFormData.studentId,
      applicantId: userFormData.applicantId,
      status: userFormData.status || 'Active',
      joinedDate: userFormData.joinedDate || new Date().toISOString().split('T')[0],
      avatar: baseAvatar,
    };

    FirebaseService.saveUser(userToSave);
    setUsers(FirebaseService.getUsers());
    setUserModalOpen(false);
    showToast(editingUser ? 'User profile updated!' : 'New user profile saved to directory!');
  };

  const handleDeleteUser = (user: User) => {
    if (user.role === 'admin' && !isSuperAdmin) {
      showToast('Only the Super Admin can delete School Admin accounts.');
      return;
    }
    FirebaseService.deleteUser(user.id);
    setUsers(FirebaseService.getUsers());
    showToast(`User ${user.name} deleted.`);
  };

  const handleToggleUserStatus = (user: User) => {
    if (user.role === 'admin' && !isSuperAdmin) {
      showToast('Only the Super Admin can change School Admin status.');
      return;
    }
    const updated = FirebaseService.toggleUserStatus(user.id);
    if (updated) {
      setUsers(FirebaseService.getUsers());
      showToast(`User status set to ${updated.status}`);
    }
  };

  const handleResetUsers = () => {
    const reset = FirebaseService.resetUsers();
    setUsers(reset);
    showToast('User directory reset to default roster.');
  };

  const handleProvisionAllStaff = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isSuperAdmin) {
      showToast('Only the Super Admin can provision all Staff & Governance logins.');
      return;
    }
    if (batchPassword.trim().length < 6) {
      showToast('Enter an initial password of at least 6 characters.');
      return;
    }
    setProvisioningAll(true);
    setProvisionSummary(null);
    const res = await FirebaseService.provisionAllStaffTestAccounts(batchPassword.trim());
    setProvisioningAll(false);
    setProvisionSummary(res);
    setUsers(FirebaseService.getUsers());
    if (res.failed.length === 0) {
      setBatchPassword('');
      showToast(
        `Staff Auth sync complete: ${res.created.length} created, ${res.alreadyExists.length} already active.`
      );
    } else {
      showToast(res.failed[0]?.error || 'Some accounts could not be provisioned.');
    }
  };

  const handleSendResetLinkForUser = async (targetUser: User) => {
    if (!isSuperAdmin) {
      showToast('Forgotten password resets are managed exclusively by the Super Admin.');
      return;
    }
    if (!targetUser.email) {
      showToast('This user has no email address on file.');
      return;
    }
    setProcessingResetId(targetUser.id);
    const res = await FirebaseService.sendAdminPasswordResetLink(targetUser.email);
    setProcessingResetId(null);
    if (!res.success) {
      showToast(res.error || 'Could not send password reset link.');
      return;
    }
    showToast(`Password reset link sent to ${targetUser.email}.`);
  };

  const handleProcessResetRequest = async (req: PasswordResetRequest) => {
    if (!isSuperAdmin) return;
    setProcessingResetId(req.id);
    const res = await FirebaseService.sendAdminPasswordResetLink(req.email, req.id);
    setProcessingResetId(null);
    if (!res.success) {
      showToast(res.error || 'Failed to dispatch reset email.');
      return;
    }
    setPasswordResetRequests(FirebaseService.getPasswordResetRequests());
    showToast(`Password reset email dispatched to ${req.email}.`);
  };

  const handleUpdateResetStatus = async (
    reqId: string,
    status: PasswordResetRequest['status'],
    notes?: string
  ) => {
    if (!isSuperAdmin) return;
    setProcessingResetId(reqId);
    await FirebaseService.updatePasswordResetRequestStatus(reqId, status, notes);
    setProcessingResetId(null);
    setPasswordResetRequests(FirebaseService.getPasswordResetRequests());
    showToast(`Reset request marked as ${status}.`);
  };

  const handleDeleteResetRequest = async (reqId: string) => {
    if (!isSuperAdmin) return;
    setProcessingResetId(reqId);
    await FirebaseService.deletePasswordResetRequest(reqId);
    setProcessingResetId(null);
    setPasswordResetRequests(FirebaseService.getPasswordResetRequests());
    showToast('Password reset request removed.');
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

    FirebaseService.saveProgramme(newProg);
    setProgrammes(FirebaseService.getProgrammes());
    setProgModalOpen(false);
    showToast('New academic programme added to public catalogue!');
  };

  const handleDeleteProgramme = (id: string, name: string) => {
    FirebaseService.deleteProgramme(id);
    setProgrammes(FirebaseService.getProgrammes());
    showToast(`Programme "${name}" deleted.`);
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

    FirebaseService.saveNewsEvent(item);
    setNewsEvents(FirebaseService.getNewsAndEvents());
    setNewsModalOpen(false);
    showToast('New announcement published to News & Events page!');
  };

  const handleDeleteNews = (id: string) => {
    FirebaseService.deleteNewsEvent(id);
    setNewsEvents(FirebaseService.getNewsAndEvents());
    showToast('Announcement removed.');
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
                  {isSuperAdmin ? 'SUPER ADMIN' : 'SCHOOL ADMIN'}
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-0.5">
                Fortune College of Nursing · #6 Udo Usoro Lane, Efiat Offot, P.M.B. 1012, Uyo. Akwa Ibom State.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {!FirebaseService.auth.isCloudAuthenticated() && onOpenAuth && (
              <button
                type="button"
                onClick={onOpenAuth}
                className="bg-white/10 hover:bg-white/20 text-white text-xs font-semibold px-3.5 py-2 rounded-lg transition-colors cursor-pointer"
              >
                Switch Account
              </button>
            )}
            <button
              type="button"
              onClick={handlePublishToCloud}
              disabled={publishingCloud}
              className="bg-emerald-600 hover:bg-emerald-500 disabled:opacity-60 text-white text-xs font-bold px-3.5 py-2 rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer"
              title="Sync all CMS settings, logo, WhatsApp number, and page content to Firebase Cloud Firestore"
            >
              <CloudUpload className="w-3.5 h-3.5" />
              <span>{publishingCloud ? 'Syncing...' : 'Publish to Firestore'}</span>
            </button>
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
            Firebase CMS Engine Active · Real-Time Cloud Firestore Sync
          </div>
        </div>
      </div>

      {/* Main Admin Navigation Tabs */}
      <div className="bg-white border-b border-[#E5EAF0] px-4 sm:px-8 sticky top-0 z-20 shadow-xs">
        <div className="max-w-7xl mx-auto flex flex-wrap gap-2 sm:gap-6 text-xs sm:text-sm font-semibold">
          {[
            {
              id: 'users',
              label: `Users & Roles (${users.length})`,
              icon: Users,
              badge: isSuperAdmin
                ? passwordResetRequests.filter((r) => r.status === 'Pending').length
                : 0,
            },
            { id: 'pages', label: 'Website Pages CMS', icon: Layers, badge: 0 },
            { id: 'media', label: 'All Cards & Page Images', icon: ImageIcon, badge: 0 },
            { id: 'enquiries', label: `Lead Enquiries (${inquiries.length})`, icon: FileText, badge: 0 },
            { id: 'applications', label: `Applications (${applications.length})`, icon: Award, badge: 0 },
            { id: 'settings', label: 'Institution & Contact Info', icon: Settings, badge: 0 },
            { id: 'metrics', label: 'College Statistics', icon: HeartPulse, badge: 0 },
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
                {tab.badge > 0 && (
                  <span className="px-1.5 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-200 text-[10px] font-bold">
                    {tab.badge} Reset{tab.badge === 1 ? '' : 's'}
                  </span>
                )}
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
            {/* Super Admin Provisioning & Password Reset Governance Panels */}
            {isSuperAdmin && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Panel A: Staff & Governance Auth Provisioning */}
                <div className="bg-white rounded-2xl p-6 border border-[#E5EAF0] shadow-xs space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-[11px] font-bold text-[#00A8B5] uppercase tracking-wider flex items-center gap-1">
                        <UserCheck className="w-3.5 h-3.5" />
                        <span>Super Admin Auth Provisioning</span>
                      </span>
                      <h3 className="text-base font-black text-[#0A2540] mt-0.5">
                        Staff &amp; Governance Portal Passwords
                      </h3>
                      <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                        Create real Firebase Email/Password logins and Firestore profiles for all 8
                        Staff &amp; Governance portals (including School Admin) without signing
                        yourself out.
                      </p>
                    </div>
                    <span className="shrink-0 px-2.5 py-1 rounded-full bg-teal-50 text-[#0A2540] border border-teal-200 text-[10px] font-bold">
                      {
                        users.filter(
                          (u) =>
                            STAFF_GOVERNANCE_ROLES.includes(u.role) && !u.id.startsWith('usr-')
                        ).length
                      }
                      /{STAFF_GOVERNANCE_ROLES.length} Provisioned
                    </span>
                  </div>

                  <form onSubmit={handleProvisionAllStaff} className="space-y-3 text-xs">
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">
                        Initial Password for All 8 Staff &amp; Governance Accounts
                      </label>
                      <div className="flex flex-col sm:flex-row gap-2">
                        <div className="relative flex-1">
                          <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                          <input
                            type={showBatchPassword ? 'text' : 'password'}
                            required
                            minLength={6}
                            value={batchPassword}
                            onChange={(e) => setBatchPassword(e.target.value)}
                            placeholder="Enter initial password (min 6 chars)"
                            className="w-full pl-9 pr-9 py-2 rounded-xl border border-slate-200 focus:outline-hidden focus:border-[#00A8B5]"
                          />
                          <button
                            type="button"
                            onClick={() => setShowBatchPassword(!showBatchPassword)}
                            aria-label={showBatchPassword ? 'Hide password' : 'Show password'}
                            className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-700 cursor-pointer"
                          >
                            {showBatchPassword ? (
                              <EyeOff className="w-4 h-4" />
                            ) : (
                              <Eye className="w-4 h-4" />
                            )}
                          </button>
                        </div>
                        <button
                          type="submit"
                          disabled={provisioningAll}
                          className="px-4 py-2 rounded-xl bg-[#0A2540] hover:bg-[#13365c] disabled:opacity-60 text-white font-bold flex items-center justify-center gap-1.5 shrink-0 cursor-pointer"
                        >
                          <KeyRound className="w-3.5 h-3.5 text-[#00A8B5]" />
                          <span>
                            {provisioningAll ? 'Provisioning...' : 'Provision All 8 Staff Logins'}
                          </span>
                        </button>
                      </div>
                    </div>
                  </form>

                  {provisionSummary && (
                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-[11px] space-y-1.5">
                      <div className="flex flex-wrap gap-3 font-semibold">
                        <span className="text-emerald-700">
                          Created: {provisionSummary.created.length}
                        </span>
                        <span className="text-slate-600">
                          Already Active: {provisionSummary.alreadyExists.length}
                        </span>
                        {provisionSummary.failed.length > 0 && (
                          <span className="text-rose-700">
                            Failed: {provisionSummary.failed.length}
                          </span>
                        )}
                      </div>
                      {provisionSummary.failed.length > 0 && (
                        <div className="text-rose-700 bg-rose-50 border border-rose-200 rounded-lg p-2">
                          {provisionSummary.failed[0].error}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Panel B: Forgotten Password Reset Queue (Super Admin Managed) */}
                <div className="bg-white rounded-2xl p-6 border border-[#E5EAF0] shadow-xs space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-[11px] font-bold text-[#00A8B5] uppercase tracking-wider flex items-center gap-1">
                        <KeyRound className="w-3.5 h-3.5" />
                        <span>Super Admin Reset Governance</span>
                      </span>
                      <h3 className="text-base font-black text-[#0A2540] mt-0.5">
                        Forgotten Password Reset Queue
                      </h3>
                      <p className="text-xs text-slate-500 mt-1">
                        Users request forgotten password resets from the Login dialog. Review
                        identity and dispatch reset links here.
                      </p>
                    </div>
                    <span className="shrink-0 px-2.5 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200 text-[10px] font-bold">
                      {passwordResetRequests.filter((r) => r.status === 'Pending').length} Pending
                    </span>
                  </div>

                  <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                    {passwordResetRequests.length === 0 ? (
                      <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-500 text-center">
                        No forgotten password reset requests yet.
                      </div>
                    ) : (
                      passwordResetRequests.map((req) => (
                        <div
                          key={req.id}
                          className="p-3 rounded-xl border border-slate-200 bg-slate-50/70 flex flex-col gap-2 text-xs"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <div className="font-bold text-[#0A2540] truncate">{req.email}</div>
                              <div className="text-[11px] text-slate-500">
                                {req.portalRole
                                  ? `Portal: ${req.portalRole.replace('_', ' ')}`
                                  : 'General portal account'}{' '}
                                · {req.createdAt}
                              </div>
                              {req.reason && (
                                <div className="text-[11px] text-slate-600 mt-1 italic">
                                  &ldquo;{req.reason}&rdquo;
                                </div>
                              )}
                            </div>
                            <span
                              className={`shrink-0 px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                req.status === 'Pending'
                                  ? 'bg-amber-100 text-amber-800'
                                  : req.status === 'Reset Link Sent'
                                  ? 'bg-teal-100 text-teal-800'
                                  : req.status === 'Resolved'
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : 'bg-slate-200 text-slate-700'
                              }`}
                            >
                              {req.status}
                            </span>
                          </div>
                          <div className="flex flex-wrap items-center justify-end gap-1.5">
                            <button
                              type="button"
                              disabled={processingResetId === req.id}
                              onClick={() => void handleProcessResetRequest(req)}
                              className="px-2.5 py-1 rounded-lg bg-[#00A8B5] hover:bg-[#00929e] disabled:opacity-60 text-white font-semibold text-[11px] flex items-center gap-1 cursor-pointer"
                            >
                              <Send className="w-3 h-3" />
                              <span>Send Reset Link</span>
                            </button>
                            {req.status !== 'Resolved' && (
                              <button
                                type="button"
                                disabled={processingResetId === req.id}
                                onClick={() => void handleUpdateResetStatus(req.id, 'Resolved')}
                                className="px-2.5 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 font-semibold text-[11px] cursor-pointer"
                              >
                                Mark Resolved
                              </button>
                            )}
                            {req.status === 'Pending' && (
                              <button
                                type="button"
                                disabled={processingResetId === req.id}
                                onClick={() => void handleUpdateResetStatus(req.id, 'Dismissed')}
                                className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 font-semibold text-[11px] cursor-pointer"
                              >
                                Dismiss
                              </button>
                            )}
                            <button
                              type="button"
                              disabled={processingResetId === req.id}
                              onClick={() => void handleDeleteResetRequest(req.id)}
                              className="p-1 rounded-lg hover:bg-rose-50 text-rose-500 cursor-pointer"
                              title="Remove request"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            )}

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
                    librarians, parents, alumni{isSuperAdmin ? ', and School Admins' : ''}.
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

                          {/* Student/Staff IDs & Auth Status */}
                          <td className="py-3 px-4 font-mono text-[11px] text-slate-600">
                            {user.studentId && <div>Matric: {user.studentId}</div>}
                            {user.applicantId && <div>App: {user.applicantId}</div>}
                            {!user.studentId && !user.applicantId && (
                              <div className="text-slate-400">UID: {user.id.slice(0, 10)}</div>
                            )}
                            <span
                              className={`inline-block mt-1 px-1.5 py-0.5 rounded font-sans text-[10px] font-bold ${
                                !user.id.startsWith('usr-')
                                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                  : 'bg-amber-50 text-amber-700 border border-amber-200'
                              }`}
                            >
                              {!user.id.startsWith('usr-') ? 'Auth Provisioned' : 'Seed Profile'}
                            </span>
                          </td>

                          {/* Status */}
                          <td className="py-3 px-4">
                            <button
                              onClick={() => handleToggleUserStatus(user)}
                              disabled={user.role === 'admin' && !isSuperAdmin}
                              className={`px-2 py-0.5 rounded text-[10px] font-bold transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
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

                              {isSuperAdmin && user.email && (
                                <button
                                  type="button"
                                  disabled={processingResetId === user.id}
                                  onClick={() => void handleSendResetLinkForUser(user)}
                                  className="px-2 py-1 rounded bg-slate-100 hover:bg-[#0A2540] hover:text-white text-[#0A2540] font-semibold text-[11px] flex items-center gap-1 transition-colors cursor-pointer disabled:opacity-50"
                                  title="Send Firebase password reset link (Super Admin only)"
                                >
                                  <KeyRound className="w-3 h-3" />
                                  <span>Reset PW</span>
                                </button>
                              )}

                              {(user.role !== 'admin' || isSuperAdmin) && (
                                <>
                                  <button
                                    onClick={() => handleOpenEditUser(user)}
                                    className="p-1.5 rounded hover:bg-slate-100 text-slate-600 transition-colors cursor-pointer"
                                    title="Edit user"
                                  >
                                    <Edit className="w-3.5 h-3.5" />
                                  </button>

                                  <button
                                    onClick={() => handleDeleteUser(user)}
                                    className="p-1.5 rounded hover:bg-rose-50 text-rose-500 transition-colors cursor-pointer"
                                    title="Delete user"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </>
                              )}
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
        {/* TAB: ALL CARDS & PAGE IMAGES CMS                         */}
        {/* ========================================================= */}
        {activeTab === 'media' && (
          <div className="space-y-6">
            {/* Top Toolbar */}
            <div className="bg-white rounded-2xl p-6 border border-[#E5EAF0] shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#E5EAF0]">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-[#00A8B5] uppercase flex items-center gap-1.5">
                      <ImageIcon className="w-4 h-4" />
                      Visual Asset Management &amp; Media CMS
                    </span>
                    <span className="bg-emerald-50 text-emerald-700 font-bold px-2 py-0.5 rounded text-[10px]">
                      Live Editable
                    </span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-black text-[#0A2540] mt-0.5">
                    Manage All Images on Cards &amp; Pages
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Preview, customize, and edit every hero banner, programme card, simulation lab, residential hall, and leadership photo across Fortune College of Nursing.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    onClick={handleResetSiteImages}
                    className="px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Reset Defaults</span>
                  </button>

                  <button
                    onClick={handleSaveAllSiteImages}
                    className="px-5 py-2 rounded-xl text-xs font-bold text-white bg-[#00A8B5] hover:bg-[#00929e] shadow-sm transition-all flex items-center gap-1.5 cursor-pointer active:scale-95"
                  >
                    <Save className="w-4 h-4" />
                    <span>Save All Changes</span>
                  </button>
                </div>
              </div>

              {/* Curated Presets Bar */}
              <div className="mt-4 pt-1">
                <div className="text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                  Quick Royalty-Free Healthcare Presets (Click to copy URL):
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { name: '🏥 Sim ICU Suite', url: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=1000' },
                    { name: '👶 Maternal & Newborn', url: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1000' },
                    { name: '🚨 Trauma & ER Bay', url: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=1000' },
                    { name: '💉 Bedside Skills Ward', url: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1000' },
                    { name: '🏛️ Main Campus Grounds', url: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1000' },
                    { name: '📚 Digital Health Library', url: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1000' },
                    { name: '👩‍⚕️ Nurse Preceptor & Students', url: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1000' },
                    { name: '🛏️ Residential Hostels', url: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=1000' },
                    { name: '🔬 Anatomy Practicum Lab', url: 'https://images.unsplash.com/photo-1581056771107-24ca5f033842?auto=format&fit=crop&w=1000' },
                    { name: '😷 Operating Room / Scrub', url: 'https://images.unsplash.com/photo-1551190822-a9333d879b1f?auto=format&fit=crop&w=1000' },
                  ].map((preset, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        navigator.clipboard?.writeText(preset.url);
                        showToast(`Copied preset "${preset.name}" image URL to clipboard!`);
                      }}
                      className="px-2.5 py-1 rounded-lg bg-slate-50 hover:bg-teal-50 hover:text-[#00A8B5] text-slate-700 border border-slate-200 text-[11px] font-medium transition-colors cursor-pointer flex items-center gap-1"
                      title="Click to copy URL to paste into any card below"
                    >
                      <span>{preset.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Search & Category Filter Toolbar */}
              <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs">
                {/* Search */}
                <div className="relative flex-1 min-w-[240px] max-w-md">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={imageSearchQuery}
                    onChange={(e) => setImageSearchQuery(e.target.value)}
                    placeholder="Search card title, page name, or location..."
                    className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-[#00A8B5]"
                  />
                  {imageSearchQuery && (
                    <button
                      onClick={() => setImageSearchQuery('')}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                {/* Filter Pills */}
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { id: 'all', label: 'All Images' },
                    { id: 'branding', label: 'College Logo & Branding (1)' },
                    { id: 'home', label: 'Home & Landing' },
                    { id: 'programmes', label: `Programmes (${programmes.length})` },
                    { id: 'clinical', label: 'Clinical Sim Labs (4)' },
                    { id: 'hostels', label: 'Hostels & Campus (3)' },
                    { id: 'about', label: 'About & Leadership (5)' },
                    { id: 'tour', label: 'Virtual Tour (4)' },
                    { id: 'gallery', label: `Gallery (${gallery.length})` },
                    { id: 'news', label: `News Covers (${newsEvents.length})` },
                    { id: 'testimonials', label: `Testimonials (${testimonials.length})` },
                  ].map((filter) => (
                    <button
                      key={filter.id}
                      onClick={() => setImageCategoryFilter(filter.id)}
                      className={`px-3 py-1.5 rounded-lg font-medium transition-all cursor-pointer ${
                        imageCategoryFilter === filter.id
                          ? 'bg-[#00A8B5] text-white shadow-xs'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {filter.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Images Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                // 0. College Branding & Official Logo
                {
                  id: 'collegeLogo',
                  catGroup: 'branding',
                  location: 'Browser Favicon, Header, Footer & Portals',
                  title: 'College Official Logo & Browser Favicon',
                  desc: 'Primary institution brand logo displayed across the browser tab favicon, navigation header, footer, floating WhatsApp widget, and portal headers.',
                  url: settings.logoUrl || 'https://images.unsplash.com/photo-1590402494587-44b71d7772f6?auto=format&fit=crop&q=80&w=400',
                  onUpdate: (url: string) => {
                    const updated = { ...settings, logoUrl: url };
                    setSettings(updated);
                    FirebaseService.updateSettings(updated);
                    onRefreshGlobalData();
                    showToast('Official College Logo & Browser Favicon updated across all pages!');
                  },
                },

                // 1. Home & Landing Cards
                {
                  id: 'heroImage',
                  catGroup: 'home',
                  location: 'Home Page · Top Hero Showcase Banner',
                  title: 'Main Clinical Simulation Center Showcase',
                  desc: 'Header banner image displayed on the homepage hero with clinical simulation equipment.',
                  url: siteImages.heroImage,
                  onUpdate: (url: string) => handleUpdateSiteImageField('heroImage', url),
                },
                {
                  id: 'simulationPreviewImage',
                  catGroup: 'home',
                  location: 'Home Page · Telemetry Badge Box',
                  title: 'Advanced Simulation Center Telemetry Card',
                  desc: 'Preview box image showing patient telemetry, heart monitors, and vitals assessment.',
                  url: siteImages.simulationPreviewImage,
                  onUpdate: (url: string) => handleUpdateSiteImageField('simulationPreviewImage', url),
                },
                {
                  id: 'whyChooseImage',
                  catGroup: 'home',
                  location: 'Home Page · Why Choose Fortune Section',
                  title: 'Main Campus Quadrangle & Academic Complex',
                  desc: 'Showcase card image behind the "Explore Our Campus" virtual tour circular button.',
                  url: siteImages.whyChooseImage,
                  onUpdate: (url: string) => handleUpdateSiteImageField('whyChooseImage', url),
                },

                // 2. Clinical Training Sim Labs Cards
                {
                  id: 'clinicalIcuLab',
                  catGroup: 'clinical',
                  location: 'Clinical Training Page · Simulation Lab 1',
                  title: 'High-Acuity ICU & Critical Care Suite Card',
                  desc: 'Card photo for intensive care patient telemetry and mechanical ventilation training.',
                  url: siteImages.clinicalIcuLab,
                  onUpdate: (url: string) => handleUpdateSiteImageField('clinicalIcuLab', url),
                },
                {
                  id: 'clinicalObstetricsLab',
                  catGroup: 'clinical',
                  location: 'Clinical Training Page · Simulation Lab 2',
                  title: 'Obstetrics & Neonatal Resuscitation Unit Card',
                  desc: 'Card photo for labor management, infant warmers, and maternal delivery simulations.',
                  url: siteImages.clinicalObstetricsLab,
                  onUpdate: (url: string) => handleUpdateSiteImageField('clinicalObstetricsLab', url),
                },
                {
                  id: 'clinicalTraumaLab',
                  catGroup: 'clinical',
                  location: 'Clinical Training Page · Simulation Lab 3',
                  title: 'Trauma & Emergency Simulation Room Card',
                  desc: 'Card photo for trauma resuscitation, triage drills, and emergency defibrillation.',
                  url: siteImages.clinicalTraumaLab,
                  onUpdate: (url: string) => handleUpdateSiteImageField('clinicalTraumaLab', url),
                },
                {
                  id: 'clinicalFoundationalLab',
                  catGroup: 'clinical',
                  location: 'Clinical Training Page · Simulation Lab 4',
                  title: 'Foundational Bedside Skills Ward Card',
                  desc: 'Card photo for aseptic dressing, IV cannulation, and patient mobility ergonomics.',
                  url: siteImages.clinicalFoundationalLab,
                  onUpdate: (url: string) => handleUpdateSiteImageField('clinicalFoundationalLab', url),
                },

                // 3. Campus Life & Residential Halls Cards
                {
                  id: 'campusLifeNightingale',
                  catGroup: 'hostels',
                  location: 'Campus Life Page · Residential Hall 1',
                  title: 'Florence Nightingale Female Residential Hall Card',
                  desc: 'Card photo for female hostel facilities, study lounges, and solar backup suites.',
                  url: siteImages.campusLifeNightingale,
                  onUpdate: (url: string) => handleUpdateSiteImageField('campusLifeNightingale', url),
                },
                {
                  id: 'campusLifeMarySeacole',
                  catGroup: 'hostels',
                  location: 'Campus Life Page · Residential Hall 2',
                  title: 'Mary Seacole Female & Post-Basic Wing Card',
                  desc: 'Card photo for quiet study carrels, high-speed Wi-Fi, and air-conditioned rooms.',
                  url: siteImages.campusLifeMarySeacole,
                  onUpdate: (url: string) => handleUpdateSiteImageField('campusLifeMarySeacole', url),
                },
                {
                  id: 'campusLifeClaraBarton',
                  catGroup: 'hostels',
                  location: 'Campus Life Page · Residential Hall 3',
                  title: 'Clara Barton Male Nursing Residential Hall Card',
                  desc: 'Card photo for male student residency, recreation hall, and study areas.',
                  url: siteImages.campusLifeClaraBarton,
                  onUpdate: (url: string) => handleUpdateSiteImageField('campusLifeClaraBarton', url),
                },

                // 4. About Us & Leadership Cards
                {
                  id: 'aboutProvostPhoto',
                  catGroup: 'about',
                  location: 'About Us Page · Leadership Team',
                  title: 'Provost Prof. Arthur Vance Official Portrait',
                  desc: 'Leadership card portrait for Provost & Chief Executive Officer.',
                  url: siteImages.aboutProvostPhoto,
                  onUpdate: (url: string) => handleUpdateSiteImageField('aboutProvostPhoto', url),
                },
                {
                  id: 'aboutProvostMessageImage',
                  catGroup: 'about',
                  location: 'About Us Page · Welcome Address',
                  title: 'Provost Address Featured Large Photo',
                  desc: 'Prominent card photo beside the Provost’s official welcome address.',
                  url: siteImages.aboutProvostMessageImage,
                  onUpdate: (url: string) => handleUpdateSiteImageField('aboutProvostMessageImage', url),
                },
                {
                  id: 'aboutDeanPhoto',
                  catGroup: 'about',
                  location: 'About Us Page · Leadership Team',
                  title: 'Dean Dr. Evelyn Montgomery Portrait Card',
                  desc: 'Leadership card portrait for Dean of Nursing & Clinical Sciences.',
                  url: siteImages.aboutDeanPhoto,
                  onUpdate: (url: string) => handleUpdateSiteImageField('aboutDeanPhoto', url),
                },
                {
                  id: 'aboutAffiliationsDirectorPhoto',
                  catGroup: 'about',
                  location: 'About Us Page · Leadership Team',
                  title: 'Director Dr. Linda Morris Portrait Card',
                  desc: 'Leadership card portrait for Director of Clinical Affiliations & Preceptorship.',
                  url: siteImages.aboutAffiliationsDirectorPhoto,
                  onUpdate: (url: string) => handleUpdateSiteImageField('aboutAffiliationsDirectorPhoto', url),
                },
                {
                  id: 'aboutResearchDirectorPhoto',
                  catGroup: 'about',
                  location: 'About Us Page · Leadership Team',
                  title: 'Director Dr. Raymond Chen Portrait Card',
                  desc: 'Leadership card portrait for Director of Academic Research & Community Health.',
                  url: siteImages.aboutResearchDirectorPhoto,
                  onUpdate: (url: string) => handleUpdateSiteImageField('aboutResearchDirectorPhoto', url),
                },

                // 5. Virtual Campus Tour Stops Cards
                {
                  id: 'tourStop1',
                  catGroup: 'tour',
                  location: 'Campus Tour Modal · Tour Stop 1',
                  title: 'Tour Stop 1: High-Fidelity Simulation Suite Card',
                  desc: 'Interactive campus tour stop card for the emergency simulation bay.',
                  url: siteImages.tourStop1,
                  onUpdate: (url: string) => handleUpdateSiteImageField('tourStop1', url),
                },
                {
                  id: 'tourStop2',
                  catGroup: 'tour',
                  location: 'Campus Tour Modal · Tour Stop 2',
                  title: 'Tour Stop 2: Nursing Skills Practicum Lab Card',
                  desc: 'Interactive campus tour stop card for ward beds and IV practice stations.',
                  url: siteImages.tourStop2,
                  onUpdate: (url: string) => handleUpdateSiteImageField('tourStop2', url),
                },
                {
                  id: 'tourStop3',
                  catGroup: 'tour',
                  location: 'Campus Tour Modal · Tour Stop 3',
                  title: 'Tour Stop 3: Main Academic Quadrangle Card',
                  desc: 'Interactive campus tour stop card for landscaped gardens and college hall.',
                  url: siteImages.tourStop3,
                  onUpdate: (url: string) => handleUpdateSiteImageField('tourStop3', url),
                },
                {
                  id: 'tourStop4',
                  catGroup: 'tour',
                  location: 'Campus Tour Modal · Tour Stop 4',
                  title: 'Tour Stop 4: Health Sciences Digital Library Card',
                  desc: 'Interactive campus tour stop card for online research terminals and study carrels.',
                  url: siteImages.tourStop4,
                  onUpdate: (url: string) => handleUpdateSiteImageField('tourStop4', url),
                },

                // 6. Programmes Cards
                ...programmes.map((p) => ({
                  id: `prog-${p.id}`,
                  catGroup: 'programmes',
                  location: `Programmes Page & Home (${p.category})`,
                  title: `${p.name} Card Cover`,
                  desc: `${p.qualification} · ${p.duration} · ${p.clinicalHours} clinical hours card banner image.`,
                  url: p.imageUrl || 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=800',
                  onUpdate: (url: string) => handleUpdateProgrammeImage(p.id, url),
                })),

                // 7. Campus Life Gallery Cards
                ...gallery.map((g) => ({
                  id: `gallery-${g.id}`,
                  catGroup: 'gallery',
                  location: `Campus Life Gallery · ${g.category}`,
                  title: `${g.title} Gallery Card`,
                  desc: g.caption,
                  url: g.imageUrl,
                  onUpdate: (url: string) => handleUpdateGalleryImage(g.id, url),
                })),

                // 8. Published News & Event Covers
                ...newsEvents.map((n) => ({
                  id: `news-${n.id}`,
                  catGroup: 'news',
                  location: `News & Announcements · ${n.category}`,
                  title: `${n.title} Card Cover`,
                  desc: n.summary,
                  url: n.imageUrl || 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=800',
                  onUpdate: (url: string) => handleUpdateNewsImage(n.id, url),
                })),

                // 9. Testimonials Avatars
                ...testimonials.map((t) => ({
                  id: `testimonial-${t.id}`,
                  catGroup: 'testimonials',
                  location: `Homepage Testimonials · ${t.currentRole || t.programme}`,
                  title: `${t.name} Avatar Card`,
                  desc: `"${t.quote.slice(0, 90)}..."`,
                  url: t.avatarUrl,
                  onUpdate: (url: string) => {
                    const updated = testimonials.map((item) =>
                      item.id === t.id ? { ...item, avatarUrl: url } : item
                    );
                    setTestimonials(updated);
                    FirebaseService.updateTestimonial(t.id, { avatarUrl: url });
                    onRefreshGlobalData();
                    showToast(`Avatar for ${t.name} updated!`);
                  },
                })),
              ]
                .filter((item) => {
                  const matchesCat =
                    imageCategoryFilter === 'all' || item.catGroup === imageCategoryFilter;
                  const query = imageSearchQuery.toLowerCase().trim();
                  const matchesSearch =
                    !query ||
                    item.title.toLowerCase().includes(query) ||
                    item.location.toLowerCase().includes(query) ||
                    item.desc.toLowerCase().includes(query);
                  return matchesCat && matchesSearch;
                })
                .map((item) => (
                  <div
                    key={item.id}
                    className="bg-white rounded-2xl border border-[#E5EAF0] shadow-xs hover:shadow-md transition-all flex flex-col justify-between overflow-hidden group"
                  >
                    <div>
                      {/* Image Preview Window */}
                      <div className="relative aspect-16/10 bg-slate-900 overflow-hidden">
                        <img
                          src={item.url}
                          alt={item.title}
                          className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                          onError={(e) => {
                            // Fallback if URL is invalid
                            (e.target as HTMLImageElement).src =
                              'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=800';
                          }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10" />
                        <span className="absolute top-3 left-3 bg-[#0A2540]/80 backdrop-blur-xs text-white text-[10px] font-bold px-2 py-0.5 rounded shadow-xs">
                          {item.location}
                        </span>
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="absolute bottom-2.5 right-3 bg-black/60 hover:bg-black/80 text-white text-[10px] px-2 py-0.5 rounded flex items-center gap-1 transition-colors"
                          title="Open original image in new tab"
                        >
                          <span>Full Size</span>
                          <ExternalLink className="w-2.5 h-2.5" />
                        </a>
                      </div>

                      {/* Content & Inputs */}
                      <div className="p-4 space-y-3 text-xs">
                        <div>
                          <h4 className="font-bold text-sm text-[#0A2540] line-clamp-1">
                            {item.title}
                          </h4>
                          <p className="text-slate-500 text-[11px] mt-0.5 line-clamp-2">
                            {item.desc}
                          </p>
                        </div>

                        {/* Direct URL input + Firebase File Upload */}
                        <div>
                          <div className="flex items-center justify-between mb-1">
                            <label className="block text-[11px] font-semibold text-slate-700">
                              Image URL or Upload File:
                            </label>
                            <label className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-teal-50 hover:bg-teal-100 text-[#00A8B5] font-bold text-[10px] border border-teal-200 cursor-pointer transition-colors">
                              <UploadCloud className="w-3 h-3" />
                              <span>
                                {uploadingAssetId === item.id ? 'Uploading...' : 'Upload Image'}
                              </span>
                              <input
                                type="file"
                                accept="image/*"
                                className="hidden"
                                disabled={uploadingAssetId === item.id}
                                onChange={(e) => {
                                  const file = e.target.files?.[0];
                                  void handleUploadImageToStorage(
                                    file,
                                    item.id,
                                    item.catGroup,
                                    (uploadedUrl) => item.onUpdate(uploadedUrl)
                                  );
                                  e.target.value = '';
                                }}
                              />
                            </label>
                          </div>
                          <div className="flex gap-1.5">
                            <input
                              type="text"
                              value={item.url}
                              onChange={(e) => item.onUpdate(e.target.value)}
                              placeholder="https://images.unsplash.com/..."
                              className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs font-mono focus:outline-none focus:border-[#00A8B5]"
                            />
                            {item.url && (
                              <button
                                type="button"
                                onClick={() => item.onUpdate('')}
                                className="px-2 py-1 bg-slate-100 hover:bg-slate-200 text-slate-500 rounded-lg text-xs"
                                title="Clear URL"
                              >
                                <X className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        </div>

                        {/* Quick Preset Selector for this card */}
                        <div className="pt-2 border-t border-slate-100">
                          <span className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                            Quick Presets for this card:
                          </span>
                          <div className="flex flex-wrap gap-1">
                            {[
                              { label: 'ICU Suite', url: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=1000' },
                              { label: 'Maternal', url: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1000' },
                              { label: 'Campus', url: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1000' },
                              { label: 'Preceptor', url: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1000' },
                            ].map((p, pIdx) => (
                              <button
                                key={pIdx}
                                type="button"
                                onClick={() => {
                                  item.onUpdate(p.url);
                                  showToast(`Applied "${p.label}" image!`);
                                }}
                                className="px-2 py-0.5 bg-slate-50 hover:bg-teal-50 hover:text-[#00A8B5] text-slate-600 border border-slate-200 rounded text-[10px] font-medium transition-colors cursor-pointer"
                              >
                                {p.label}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="p-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs">
                      <span className="text-[11px] text-slate-400 flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" /> Auto-synced
                      </span>
                      <button
                        type="button"
                        onClick={handleSaveAllSiteImages}
                        className="px-3 py-1 rounded-lg bg-[#00A8B5] hover:bg-[#00929e] text-white text-[11px] font-bold shadow-2xs transition-colors cursor-pointer"
                      >
                        Save Card Image
                      </button>
                    </div>
                  </div>
                ))}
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
        {/* TAB 5: INSTITUTION SETTINGS & BRANDING                    */}
        {/* ========================================================= */}
        {activeTab === 'settings' && (
          <form
            onSubmit={handleSaveSettings}
            className="bg-white rounded-2xl p-6 sm:p-8 border border-[#E5EAF0] shadow-xs space-y-8"
          >
            <div>
              <span className="text-xs font-bold text-[#00A8B5] uppercase">
                Brand Identity, Contact &amp; Notification Bar
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-[#0A2540] mt-0.5">
                College Logo, WhatsApp Hotline &amp; Institutional Settings
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Changes saved here sync immediately across the website header, footer, floating WhatsApp desk, and Contact Us page.
              </p>
            </div>

            {/* BRANDING SECTION 1: COLLEGE LOGO MANAGEMENT */}
            <div className="p-5 sm:p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 pb-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-[#0A2540] text-white flex items-center justify-center">
                    <GraduationCap className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-[#0A2540]">
                      College Official Logo, Crest &amp; Browser Favicon
                    </h3>
                    <p className="text-[11px] text-slate-500">
                      Automatically serves as the browser tab favicon, Apple touch icon, top navigation logo, footer emblem, and portal brand mark.
                    </p>
                  </div>
                </div>
                {settings.logoUrl && (
                  <button
                    type="button"
                    onClick={() => {
                      const next = { ...settings, logoUrl: '', logoKey: '' };
                      setSettings(next);
                      FirebaseService.updateSettings(next);
                      onRefreshGlobalData();
                      showToast('Logo cleared — restored default vector crest & favicon.');
                    }}
                    className="text-xs text-rose-600 hover:text-rose-700 font-semibold px-2.5 py-1 rounded-lg bg-rose-50 border border-rose-200 transition-colors cursor-pointer self-start sm:self-auto"
                  >
                    Reset to Default Emblem
                  </button>
                )}
              </div>

              {/* Live Preview row: Light navbar vs Dark footer */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-3.5 rounded-xl bg-white border border-slate-200 shadow-2xs">
                  <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center justify-between">
                    <span>Preview: White Surface (Header Navbar)</span>
                    <span className="text-[10px] text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded font-semibold">Live Preview</span>
                  </div>
                  <div className="flex items-center gap-3 p-2 bg-white rounded-lg">
                    {settings.logoUrl ? (
                      <div className="w-12 h-12 rounded-lg bg-white p-1 border border-slate-200 shadow-2xs flex items-center justify-center overflow-hidden shrink-0">
                        <img
                          src={settings.logoUrl}
                          alt="Logo Preview"
                          className="w-full h-full object-contain"
                          onError={(e) => {
                            (e.currentTarget as HTMLElement).style.display = 'none';
                          }}
                        />
                      </div>
                    ) : (
                      <div className="w-12 h-12 rounded-lg bg-[#0A2540] flex items-center justify-center text-white shadow-xs relative shrink-0">
                        <GraduationCap className="w-7 h-7 text-white" />
                        <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-[#00A8B5] flex items-center justify-center text-white border border-white">
                          <Stethoscope className="w-2.5 h-2.5" />
                        </div>
                      </div>
                    )}
                    <div>
                      <div className="font-bold text-sm text-[#0A2540] leading-tight">{settings.name}</div>
                      <div className="text-[11px] text-[#667085] font-medium uppercase tracking-wide">Nursing &amp; Healthcare Sciences</div>
                    </div>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-[#0A2540] border border-slate-800 shadow-2xs text-white">
                  <div className="text-[11px] font-bold text-slate-300 uppercase tracking-wider mb-2 flex items-center justify-between">
                    <span>Preview: Dark Navy Surface (Footer &amp; Top Bar)</span>
                    <span className="text-[10px] text-teal-300 bg-teal-950/60 px-1.5 py-0.5 rounded font-semibold">Live Preview</span>
                  </div>
                  <div className="flex items-center gap-3 p-2">
                    {settings.logoUrl ? (
                      <div className="w-12 h-12 rounded-lg bg-white p-1 shadow-2xs flex items-center justify-center overflow-hidden shrink-0">
                        <img
                          src={settings.logoUrl}
                          alt="Logo Preview"
                          className="w-full h-full object-contain"
                        />
                      </div>
                    ) : (
                      <div className="w-12 h-12 rounded-lg bg-[#00A8B5] flex items-center justify-center text-white shadow-xs shrink-0">
                        <GraduationCap className="w-6 h-6" />
                      </div>
                    )}
                    <div>
                      <div className="font-bold text-sm text-white leading-tight">{settings.name}</div>
                      <div className="text-[11px] text-teal-300/80 font-medium">{settings.motto}</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Logo URL Input + Direct Cloud Storage Upload */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                  <label className="block font-semibold text-slate-700 text-xs">
                    Logo Image URL (Direct PNG, SVG, or JPEG Link — or Upload Image File)
                  </label>
                  <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#00A8B5] hover:bg-[#00929e] text-white font-bold text-xs cursor-pointer shadow-2xs transition-colors">
                    <UploadCloud className="w-3.5 h-3.5" />
                    <span>
                      {uploadingAssetId === 'settingsLogo' ? 'Uploading Logo...' : 'Upload Logo File'}
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      disabled={uploadingAssetId === 'settingsLogo'}
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        void handleUploadImageToStorage(
                          file,
                          'settingsLogo',
                          'branding',
                          (uploadedUrl, uploadedKey) => {
                            const next = {
                              ...settings,
                              logoUrl: uploadedUrl,
                              logoKey: uploadedKey,
                            };
                            setSettings(next);
                            FirebaseService.updateSettings(next);
                            onRefreshGlobalData();
                            showToast('Uploaded logo synced to Header, Footer & Browser Favicon!');
                          }
                        );
                        e.target.value = '';
                      }}
                    />
                  </label>
                </div>
                <div className="flex gap-2">
                  <input
                    type="url"
                    value={settings.logoUrl || ''}
                    onChange={(e) => setSettings({ ...settings, logoUrl: e.target.value })}
                    placeholder="https://... (paste direct image URL, upload a file, or select a preset below)"
                    className="flex-1 px-3.5 py-2 rounded-xl border border-slate-200 text-xs bg-white focus:outline-hidden focus:border-[#00A8B5]"
                  />
                  {settings.logoUrl && (
                    <button
                      type="button"
                      onClick={() => {
                        const next = { ...settings, logoUrl: '', logoKey: '' };
                        setSettings(next);
                        FirebaseService.updateSettings(next);
                        onRefreshGlobalData();
                      }}
                      className="px-3 py-2 bg-slate-200 hover:bg-slate-300 rounded-xl text-xs font-semibold text-slate-700 cursor-pointer"
                    >
                      Clear
                    </button>
                  )}
                </div>
              </div>

              {/* Curated Logo Presets */}
              <div>
                <span className="text-[11px] font-bold text-slate-600 block mb-1.5">
                  Or select a curated College Logo / Crest preset:
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                  {[
                    {
                      label: 'Academic Gold Shield',
                      url: 'https://images.unsplash.com/photo-1590402494587-44b71d7772f6?auto=format&fit=crop&q=80&w=400',
                      sub: 'Gold Academic Crest',
                    },
                    {
                      label: 'Clinical Caduceus',
                      url: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&q=80&w=400',
                      sub: 'Medical Stethoscope & Seal',
                    },
                    {
                      label: 'Nightingale Healthcare',
                      url: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=400',
                      sub: 'Clinical Hospital Emblem',
                    },
                    {
                      label: 'Modern Nursing Cross',
                      url: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=400',
                      sub: 'Teal & Navy Medical Cross',
                    },
                  ].map((preset, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        const next = { ...settings, logoUrl: preset.url };
                        setSettings(next);
                        FirebaseService.updateSettings(next);
                        onRefreshGlobalData();
                        showToast(`Applied "${preset.label}" as College Logo & Browser Favicon!`);
                      }}
                      className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                        settings.logoUrl === preset.url
                          ? 'border-[#00A8B5] bg-teal-50 ring-2 ring-[#00A8B5]/20'
                          : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      <span className="font-bold text-[#0A2540] text-xs">{preset.label}</span>
                      <span className="text-[10px] text-slate-500 mt-1">{preset.sub}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* BRANDING SECTION 2: OFFICIAL WHATSAPP HOTLINE */}
            <div className="p-5 sm:p-6 rounded-2xl bg-emerald-50/60 border border-emerald-200 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-emerald-200 pb-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-[#25D366] text-white flex items-center justify-center font-bold text-xs shadow-xs">
                    WA
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-[#0A2540]">Official WhatsApp Admissions &amp; Support Number</h3>
                    <p className="text-[11px] text-slate-600">
                      Controls the floating WhatsApp live desk on all pages, top notification bar link, Contact Us admissions desk, and footer direct chat.
                    </p>
                  </div>
                </div>
                <a
                  href={`https://wa.me/${(settings.whatsappNumber || settings.phone || '2348034593220').replace(/\D/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold text-xs transition-colors shadow-2xs self-start sm:self-auto"
                >
                  <span>Test Live WhatsApp</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-800 text-xs mb-1">
                    WhatsApp Number (International format e.g. +234 803 459 3220) *
                  </label>
                  <input
                    type="text"
                    value={settings.whatsappNumber || ''}
                    onChange={(e) => setSettings({ ...settings, whatsappNumber: e.target.value })}
                    placeholder="+234 803 459 3220"
                    className="w-full px-3.5 py-2 rounded-xl border border-emerald-300 bg-white text-xs font-semibold text-slate-800 focus:outline-hidden focus:border-emerald-600"
                  />
                  <p className="text-[11px] text-slate-500 mt-1">
                    Direct wa.me destination: <span className="font-mono text-emerald-800 font-bold">https://wa.me/{(settings.whatsappNumber || settings.phone || '2348034593220').replace(/\D/g, '')}</span>
                  </p>
                </div>

                <div className="p-3 bg-white rounded-xl border border-emerald-100 text-[11px] text-slate-600 space-y-1">
                  <div className="font-bold text-slate-800 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Synchronized Touchpoints Across College Site</span>
                  </div>
                  <div>• <strong>Floating Icon:</strong> Opens instant pop-up chat drawer on every page</div>
                  <div>• <strong>Notification Bar:</strong> Direct link in top sticky info bar</div>
                  <div>• <strong>Contact Us:</strong> Dedicated WhatsApp admissions desk block</div>
                  <div>• <strong>Footer:</strong> One-tap WhatsApp chat channel</div>
                </div>
              </div>
            </div>

            {/* GENERAL CONTACT & ADDRESS FIELDS */}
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
              {userModalError && (
                <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{userModalError}</span>
                </div>
              )}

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
                  disabled={Boolean(editingUser && !editingUser.id.startsWith('usr-'))}
                  value={userFormData.email}
                  onChange={(e) => setUserFormData({ ...userFormData, email: e.target.value })}
                  placeholder="jennifer@fortunecollege.edu.ng"
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 disabled:bg-slate-50"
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
                    <option value="admin" disabled={!isSuperAdmin}>
                      {isSuperAdmin ? 'School Admin (Provost / CMS)' : 'Admin (Super Admin Only)'}
                    </option>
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

              {!editingUser && (
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Initial Login Password (min 6 chars, provisions Firebase Auth)
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                    <input
                      type="password"
                      minLength={6}
                      value={newUserPassword}
                      onChange={(e) => setNewUserPassword(e.target.value)}
                      placeholder="Set initial password to create immediate sign-in"
                      className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200"
                    />
                  </div>
                  <p className="text-[11px] text-slate-500 mt-1">
                    {userFormData.role === 'admin'
                      ? 'Creating a School Admin grants Central CMS governance access and registers their admin authorization automatically.'
                      : 'Entering a password creates an active Firebase login right away without signing you out.'}
                  </p>
                </div>
              )}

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
                  disabled={savingUser}
                  className="px-5 py-2 rounded-lg bg-[#00A8B5] hover:bg-[#00929e] disabled:opacity-60 text-white font-bold cursor-pointer"
                >
                  {savingUser
                    ? 'Provisioning...'
                    : editingUser
                    ? 'Update User'
                    : newUserPassword.trim()
                    ? 'Create & Provision Auth'
                    : 'Save User'}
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
