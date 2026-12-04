import React, { useState } from 'react';
import {
  ShieldCheck,
  Settings,
  FileText,
  Users,
  Award,
  Layers,
  LayoutGrid,
  Building2,
  Save,
  CheckCircle2,
  Trash2,
  Plus,
  ArrowLeft,
  ExternalLink,
  Search,
  Edit,
  Eye,
  UserPlus,
  Image as ImageIcon,
  HeartPulse,
  GraduationCap,
  Stethoscope,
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
  ToggleLeft,
  ToggleRight,
} from 'lucide-react';
import {
  InstitutionSettings,
  HeroConfig,
  SiteCardImages,
  SiteCardPage,
  QuickHighlight,
  DepartmentInfo,
  FacultyMember,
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
import { useSiteCards } from '../../lib/useSiteCards';
import { SiteCardsCMSPanel } from './SiteCardsCMSPanel';
import { ProgrammeEditorModal } from '../ProgrammeEditorModal';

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
    'users' | 'cards' | 'pages' | 'media' | 'enquiries' | 'applications' | 'settings' | 'metrics'
  >('users');
  const [cardPageFilter, setCardPageFilter] = useState<SiteCardPage | 'all'>('all');

  // Sub-tab for pages CMS
  const [activePageSection, setActivePageSection] = useState<
    'hero' | 'highlights' | 'about' | 'programmes' | 'news' | 'gallery' | 'testimonials' | 'faculty'
  >('hero');

  // Live Site Cards
  const siteCards = useSiteCards();

  // State
  const [users, setUsers] = useState<User[]>(FirebaseService.getUsers());
  const [settings, setSettings] = useState<InstitutionSettings>(FirebaseService.getSettings());
  const [heroConfig, setHeroConfig] = useState<HeroConfig>(FirebaseService.getHeroConfig());
  const [highlights, setHighlights] = useState<QuickHighlight[]>(FirebaseService.getHighlights());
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
  const [departments, setDepartments] = useState<DepartmentInfo[]>(FirebaseService.getDepartments());
  const [faculty, setFaculty] = useState<FacultyMember[]>(FirebaseService.getFaculty());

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

  // Quick Highlight Modal State
  const [highlightModalOpen, setHighlightModalOpen] = useState(false);
  const [editingHighlight, setEditingHighlight] = useState<QuickHighlight | null>(null);
  const [highlightFormData, setHighlightFormData] = useState<Partial<QuickHighlight>>({
    title: '',
    description: '',
    iconName: 'Award',
  });

  // Programme Modal State
  const [progModalOpen, setProgModalOpen] = useState(false);
  const [editingProg, setEditingProg] = useState<Programme | null>(null);
  const [confirmDeleteProgId, setConfirmDeleteProgId] = useState<string | null>(null);

  // News Modal State
  const [newsModalOpen, setNewsModalOpen] = useState(false);
  const [editingNews, setEditingNews] = useState<NewsEventItem | null>(null);
  const [newsFormData, setNewsFormData] = useState<Partial<NewsEventItem>>({
    type: 'announcement',
    title: '',
    category: 'Academics',
    date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
    time: '',
    location: '',
    summary: '',
    content: '',
    imageUrl: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=800',
    featured: false,
  });

  // Gallery Modal State
  const [galleryModalOpen, setGalleryModalOpen] = useState(false);
  const [editingGallery, setEditingGallery] = useState<GalleryItem | null>(null);
  const [galleryFormData, setGalleryFormData] = useState<Partial<GalleryItem>>({
    title: '',
    category: 'Campus',
    caption: '',
    imageUrl: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&q=80&w=1000',
  });

  // Testimonial Modal State
  const [testimonialModalOpen, setTestimonialModalOpen] = useState(false);
  const [editingTestimonial, setEditingTestimonial] = useState<Testimonial | null>(null);
  const [testimonialFormData, setTestimonialFormData] = useState<Partial<Testimonial>>({
    name: '',
    programme: 'Bachelor of Nursing Science (B.N.Sc.)',
    graduationYear: 'Class of 2024',
    currentRole: 'Registered Nurse',
    facility: 'University Teaching Hospital',
    quote: '',
    avatarUrl: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400',
  });

  // Department Modal State
  const [deptModalOpen, setDeptModalOpen] = useState(false);
  const [editingDept, setEditingDept] = useState<DepartmentInfo | null>(null);
  const [deptFormData, setDeptFormData] = useState<{
    name: string;
    code: string;
    hodName: string;
    hodTitle: string;
    description: string;
    facultyCount: number;
    studentCount: number;
    programmesText: string;
    labsText: string;
  }>({
    name: '',
    code: '',
    hodName: '',
    hodTitle: '',
    description: '',
    facultyCount: 8,
    studentCount: 120,
    programmesText: '',
    labsText: '',
  });

  // Faculty Modal State
  const [facultyModalOpen, setFacultyModalOpen] = useState(false);
  const [editingFaculty, setEditingFaculty] = useState<FacultyMember | null>(null);
  const [facultyFormData, setFacultyFormData] = useState<{
    name: string;
    designation: string;
    department: string;
    qualifications: string;
    specialization: string;
    email: string;
    office: string;
    clinicalAffiliation: string;
    bio: string;
    coursesText: string;
    avatarUrl: string;
  }>({
    name: '',
    designation: '',
    department: 'Department of Nursing Science',
    qualifications: '',
    specialization: '',
    email: '',
    office: '',
    clinicalAffiliation: '',
    bio: '',
    coursesText: '',
    avatarUrl: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400',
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
      setHighlights(FirebaseService.getHighlights());
      setInquiries(FirebaseService.getInquiries());
      setApplications(FirebaseService.getApplications());
      setProgrammes(FirebaseService.getProgrammes());
      setMetrics(FirebaseService.getMetrics());
      setNewsEvents(FirebaseService.getNewsAndEvents());
      setGallery(FirebaseService.getGallery());
      setSiteImages(FirebaseService.getSiteImages());
      setTestimonials(FirebaseService.getTestimonials());
      setDepartments(FirebaseService.getDepartments());
      setFaculty(FirebaseService.getFaculty());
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

  const handleToggleAdmissionsOpen = (nextState: boolean) => {
    const updated: InstitutionSettings = { ...settings, admissionsOpen: nextState };
    setSettings(updated);
    FirebaseService.updateSettings(updated);
    onRefreshGlobalData();
    showToast(
      nextState
        ? 'Online admission application buttons are now ON (applicants go directly to the Admission Application Form).'
        : 'Online admission application buttons are now OFF (applicants see the Admissions Closed Information Box with WhatsApp & Request Information Form options).'
    );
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

  // --- Handlers: Quick Highlights ---
  const handleOpenAddHighlight = () => {
    setEditingHighlight(null);
    setHighlightFormData({ title: '', description: '', iconName: 'Award' });
    setHighlightModalOpen(true);
  };

  const handleOpenEditHighlight = (item: QuickHighlight) => {
    setEditingHighlight(item);
    setHighlightFormData({ ...item });
    setHighlightModalOpen(true);
  };

  const handleSaveHighlight = (e: React.FormEvent) => {
    e.preventDefault();
    if (!highlightFormData.title?.trim() || !highlightFormData.description?.trim()) return;
    const item: QuickHighlight = {
      id: editingHighlight ? editingHighlight.id : `hl-${Date.now()}`,
      title: highlightFormData.title.trim(),
      description: highlightFormData.description.trim(),
      iconName: highlightFormData.iconName || 'Award',
    };
    FirebaseService.saveQuickHighlight(item);
    setHighlights(FirebaseService.getHighlights());
    onRefreshGlobalData();
    setHighlightModalOpen(false);
    showToast(editingHighlight ? `Highlight "${item.title}" updated!` : `Highlight "${item.title}" added!`);
  };

  const handleDeleteHighlight = (id: string, title: string) => {
    FirebaseService.deleteQuickHighlight(id);
    setHighlights(FirebaseService.getHighlights());
    onRefreshGlobalData();
    showToast(`Highlight "${title}" removed.`);
  };

  // --- Handlers: Programme Management ---
  const handleOpenAddProgramme = () => {
    setEditingProg(null);
    setProgModalOpen(true);
  };

  const handleOpenEditProgramme = (prog: Programme) => {
    setEditingProg(prog);
    setProgModalOpen(true);
  };

  const handleDeleteProgramme = (id: string, name: string) => {
    FirebaseService.deleteProgramme(id);
    setProgrammes(FirebaseService.getProgrammes());
    setConfirmDeleteProgId(null);
    onRefreshGlobalData();
    showToast(`Course/Programme "${name}" deleted from Home & Programmes pages.`);
  };

  // --- Handlers: News Events ---
  const handleOpenAddNews = () => {
    setEditingNews(null);
    setNewsFormData({
      type: 'announcement',
      title: '',
      category: 'Academics',
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      time: '',
      location: '',
      summary: '',
      content: '',
      imageUrl: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=800',
      featured: false,
    });
    setNewsModalOpen(true);
  };

  const handleOpenEditNews = (item: NewsEventItem) => {
    setEditingNews(item);
    setNewsFormData({ ...item });
    setNewsModalOpen(true);
  };

  const handleSaveNews = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsFormData.title?.trim() || !newsFormData.summary?.trim()) return;

    const item: NewsEventItem = {
      id: editingNews ? editingNews.id : `news-${Date.now()}`,
      type: (newsFormData.type as NewsEventItem['type']) || 'announcement',
      title: newsFormData.title.trim(),
      category: newsFormData.category || 'Academics',
      date: newsFormData.date?.trim() || 'Today',
      time: newsFormData.time?.trim() || undefined,
      location: newsFormData.location?.trim() || undefined,
      summary: newsFormData.summary.trim(),
      content: newsFormData.content?.trim() || newsFormData.summary.trim(),
      imageUrl:
        newsFormData.imageUrl ||
        editingNews?.imageUrl ||
        'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=800',
      featured: Boolean(newsFormData.featured),
    };

    FirebaseService.saveNewsEvent(item);
    setNewsEvents(FirebaseService.getNewsAndEvents());
    onRefreshGlobalData();
    setNewsModalOpen(false);
    showToast(
      editingNews
        ? `Updated "${item.title}" on News & Events!`
        : 'New announcement published to News & Events page!'
    );
  };

  const handleDeleteNews = (id: string) => {
    FirebaseService.deleteNewsEvent(id);
    setNewsEvents(FirebaseService.getNewsAndEvents());
    onRefreshGlobalData();
    showToast('Announcement removed.');
  };

  // --- Handlers: Campus Life Gallery ---
  const handleOpenAddGallery = () => {
    setEditingGallery(null);
    setGalleryFormData({
      title: '',
      category: 'Campus',
      caption: '',
      imageUrl: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&q=80&w=1000',
    });
    setGalleryModalOpen(true);
  };

  const handleOpenEditGallery = (item: GalleryItem) => {
    setEditingGallery(item);
    setGalleryFormData({ ...item });
    setGalleryModalOpen(true);
  };

  const handleSaveGallery = (e: React.FormEvent) => {
    e.preventDefault();
    if (!galleryFormData.title?.trim() || !galleryFormData.caption?.trim()) return;
    const item: GalleryItem = {
      id: editingGallery ? editingGallery.id : `gal-${Date.now()}`,
      title: galleryFormData.title.trim(),
      category: (galleryFormData.category as GalleryItem['category']) || 'Campus',
      caption: galleryFormData.caption.trim(),
      imageUrl:
        galleryFormData.imageUrl?.trim() ||
        'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&q=80&w=1000',
    };
    FirebaseService.saveGalleryItem(item);
    setGallery(FirebaseService.getGallery());
    onRefreshGlobalData();
    setGalleryModalOpen(false);
    showToast(editingGallery ? `Gallery card "${item.title}" updated!` : `Gallery card "${item.title}" added!`);
  };

  const handleDeleteGallery = (id: string, title: string) => {
    FirebaseService.deleteGalleryItem(id);
    setGallery(FirebaseService.getGallery());
    onRefreshGlobalData();
    showToast(`Gallery card "${title}" removed.`);
  };

  // --- Handlers: Testimonials ---
  const handleOpenAddTestimonial = () => {
    setEditingTestimonial(null);
    setTestimonialFormData({
      name: '',
      programme: 'Bachelor of Nursing Science (B.N.Sc.)',
      graduationYear: 'Class of 2024',
      currentRole: 'Registered Nurse',
      facility: 'University Teaching Hospital',
      quote: '',
      avatarUrl: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400',
    });
    setTestimonialModalOpen(true);
  };

  const handleOpenEditTestimonial = (item: Testimonial) => {
    setEditingTestimonial(item);
    setTestimonialFormData({ ...item });
    setTestimonialModalOpen(true);
  };

  const handleSaveTestimonial = (e: React.FormEvent) => {
    e.preventDefault();
    if (!testimonialFormData.name?.trim() || !testimonialFormData.quote?.trim()) return;
    const item: Testimonial = {
      id: editingTestimonial ? editingTestimonial.id : `test-${Date.now()}`,
      name: testimonialFormData.name.trim(),
      programme: testimonialFormData.programme?.trim() || 'Bachelor of Nursing Science',
      graduationYear: testimonialFormData.graduationYear?.trim() || 'Class of 2024',
      currentRole: testimonialFormData.currentRole?.trim() || 'Registered Nurse',
      facility: testimonialFormData.facility?.trim() || 'Teaching Hospital',
      quote: testimonialFormData.quote.trim(),
      avatarUrl:
        testimonialFormData.avatarUrl?.trim() ||
        'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400',
      isDemoData: editingTestimonial?.isDemoData ?? false,
    };
    FirebaseService.saveTestimonial(item);
    setTestimonials(FirebaseService.getTestimonials());
    onRefreshGlobalData();
    setTestimonialModalOpen(false);
    showToast(editingTestimonial ? `Testimonial from ${item.name} updated!` : `Testimonial from ${item.name} published!`);
  };

  const handleDeleteTestimonial = (id: string, name: string) => {
    FirebaseService.deleteTestimonial(id);
    setTestimonials(FirebaseService.getTestimonials());
    onRefreshGlobalData();
    showToast(`Testimonial from "${name}" removed.`);
  };

  // --- Handlers: Departments & Faculty ---
  const handleOpenAddDepartment = () => {
    setEditingDept(null);
    setDeptFormData({
      name: '',
      code: '',
      hodName: '',
      hodTitle: '',
      description: '',
      facultyCount: 8,
      studentCount: 120,
      programmesText: '',
      labsText: '',
    });
    setDeptModalOpen(true);
  };

  const handleOpenEditDepartment = (dept: DepartmentInfo) => {
    setEditingDept(dept);
    setDeptFormData({
      name: dept.name,
      code: dept.code,
      hodName: dept.hodName,
      hodTitle: dept.hodTitle,
      description: dept.description,
      facultyCount: dept.facultyCount,
      studentCount: dept.studentCount,
      programmesText: dept.programmesOffered.join('\n'),
      labsText: dept.laboratories.join('\n'),
    });
    setDeptModalOpen(true);
  };

  const handleSaveDepartment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!deptFormData.name.trim() || !deptFormData.code.trim()) return;
    const dept: DepartmentInfo = {
      id: editingDept ? editingDept.id : `dept-${Date.now()}`,
      name: deptFormData.name.trim(),
      code: deptFormData.code.trim().toUpperCase(),
      hodName: deptFormData.hodName.trim() || 'Head of Department',
      hodTitle: deptFormData.hodTitle.trim() || 'Senior Lecturer',
      description: deptFormData.description.trim() || deptFormData.name.trim(),
      facultyCount: Number(deptFormData.facultyCount) || 0,
      studentCount: Number(deptFormData.studentCount) || 0,
      programmesOffered: deptFormData.programmesText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      laboratories: deptFormData.labsText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
    };
    FirebaseService.saveDepartment(dept);
    setDepartments(FirebaseService.getDepartments());
    onRefreshGlobalData();
    setDeptModalOpen(false);
    showToast(editingDept ? `Department "${dept.name}" updated!` : `Department "${dept.name}" created!`);
  };

  const handleDeleteDepartment = (id: string, name: string) => {
    FirebaseService.deleteDepartment(id);
    setDepartments(FirebaseService.getDepartments());
    onRefreshGlobalData();
    showToast(`Department "${name}" deleted.`);
  };

  const handleOpenAddFaculty = () => {
    setEditingFaculty(null);
    setFacultyFormData({
      name: '',
      designation: '',
      department: departments[0]?.name || 'Department of Nursing Science',
      qualifications: '',
      specialization: '',
      email: '',
      office: '',
      clinicalAffiliation: '',
      bio: '',
      coursesText: '',
      avatarUrl: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400',
    });
    setFacultyModalOpen(true);
  };

  const handleOpenEditFaculty = (member: FacultyMember) => {
    setEditingFaculty(member);
    setFacultyFormData({
      name: member.name,
      designation: member.designation,
      department: member.department,
      qualifications: member.qualifications,
      specialization: member.specialization,
      email: member.email,
      office: member.office,
      clinicalAffiliation: member.clinicalAffiliation,
      bio: member.bio,
      coursesText: member.coursesTaught.join('\n'),
      avatarUrl: member.avatarUrl,
    });
    setFacultyModalOpen(true);
  };

  const handleSaveFaculty = (e: React.FormEvent) => {
    e.preventDefault();
    if (!facultyFormData.name.trim() || !facultyFormData.email.trim()) return;
    const member: FacultyMember = {
      id: editingFaculty ? editingFaculty.id : `fac-${Date.now()}`,
      name: facultyFormData.name.trim(),
      designation: facultyFormData.designation.trim() || 'Lecturer',
      department: facultyFormData.department.trim() || 'Department of Nursing Science',
      qualifications: facultyFormData.qualifications.trim() || 'RN, B.N.Sc.',
      specialization: facultyFormData.specialization.trim() || 'Clinical Nursing',
      email: facultyFormData.email.trim(),
      office: facultyFormData.office.trim() || 'Academic Block',
      clinicalAffiliation: facultyFormData.clinicalAffiliation.trim() || 'University Teaching Hospital',
      bio: facultyFormData.bio.trim() || facultyFormData.specialization.trim() || 'Nursing Educator',
      coursesTaught: facultyFormData.coursesText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      avatarUrl:
        facultyFormData.avatarUrl.trim() ||
        'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400',
    };
    FirebaseService.saveFaculty(member);
    setFaculty(FirebaseService.getFaculty());
    onRefreshGlobalData();
    setFacultyModalOpen(false);
    showToast(editingFaculty ? `Faculty profile "${member.name}" updated!` : `Faculty member "${member.name}" added!`);
  };

  const handleDeleteFaculty = (id: string, name: string) => {
    FirebaseService.deleteFaculty(id);
    setFaculty(FirebaseService.getFaculty());
    onRefreshGlobalData();
    showToast(`Faculty member "${name}" deleted.`);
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
        <div className="fixed bottom-4 left-4 right-4 sm:left-auto sm:bottom-6 sm:right-6 sm:max-w-md z-50 bg-[#0A2540] text-white px-5 py-3 rounded-xl shadow-xl border border-teal-500/40 text-xs font-semibold flex items-center gap-2 animate-in slide-in-from-bottom-2">
          <CheckCircle2 className="w-4 h-4 text-[#00A8B5] shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Admin Top Bar */}
      <div className="bg-[#0A2540] text-white py-6 px-4 sm:px-8 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={onBackToSite}
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer shrink-0"
              title="Return to Public Site"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#00A8B5] shrink-0" />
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
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold text-slate-400">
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
            {
              id: 'cards',
              label: `All Cards & Text (${siteCards.length})`,
              icon: LayoutGrid,
              badge: 0,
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
                <div className="bg-white rounded-2xl p-4 sm:p-6 border border-[#E5EAF0] shadow-xs space-y-4">
                  <div className="flex flex-wrap items-start justify-between gap-3">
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
                <div className="bg-white rounded-2xl p-4 sm:p-6 border border-[#E5EAF0] shadow-xs space-y-4">
                  <div className="flex flex-wrap items-start justify-between gap-3">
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
                          <div className="flex flex-wrap items-start justify-between gap-2">
                            <div className="min-w-0 flex-1">
                              <div className="font-bold text-[#0A2540] break-all">{req.email}</div>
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
            <div className="bg-white rounded-2xl p-4 sm:p-6 border border-[#E5EAF0] shadow-xs">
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
                <div className="flex items-center gap-2 w-full sm:flex-1 sm:max-w-md">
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

                <div className="flex flex-wrap items-center gap-2 sm:gap-3 w-full sm:w-auto">
                  <span className="text-xs font-semibold text-slate-500">Filter Role:</span>
                  <select
                    value={roleFilter}
                    onChange={(e) => setRoleFilter(e.target.value)}
                    className="w-full sm:w-auto px-3 py-2 bg-slate-50 border border-[#E5EAF0] rounded-xl text-xs font-medium focus:outline-hidden focus:border-[#00A8B5]"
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
                <table className="w-full min-w-[780px] text-left text-xs">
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
                          <td className="py-3 px-4 text-right whitespace-nowrap">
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
        {/* TAB: SUPER ADMIN ALL CARDS & CONTENT TEXT CMS             */}
        {/* ========================================================= */}
        {activeTab === 'cards' && (
          <SiteCardsCMSPanel
            isSuperAdmin={isSuperAdmin}
            initialPageFilter={cardPageFilter}
            onShowToast={showToast}
            onRefreshGlobalData={onRefreshGlobalData}
            onNavigatePageView={onNavigatePageView}
          />
        )}

        {/* ========================================================= */}
        {/* TAB 2: WEBSITE PAGES CMS & EDITABLE CONTENT               */}
        {/* ========================================================= */}
        {activeTab === 'pages' && (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-4 sm:p-6 border border-[#E5EAF0] shadow-xs">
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
                    { id: 'highlights', label: `Quick Highlights (${highlights.length})` },
                    { id: 'about', label: 'About Us Cards' },
                    { id: 'programmes', label: `Courses & Programmes (${programmes.length})` },
                    { id: 'news', label: `News & Events (${newsEvents.length})` },
                    { id: 'gallery', label: `Campus Gallery (${gallery.length})` },
                    { id: 'testimonials', label: `Testimonials (${testimonials.length})` },
                    { id: 'faculty', label: `Depts & Faculty (${departments.length}/${faculty.length})` },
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

              {/* Sub-section: Quick Highlights */}
              {activePageSection === 'highlights' && (
                <div className="space-y-4 mt-6">
                  <div className="flex flex-wrap justify-between items-center gap-3">
                    <div>
                      <h3 className="font-bold text-sm text-[#0A2540]">
                        Homepage Quick Highlight Cards ({highlights.length})
                      </h3>
                      <p className="text-xs text-slate-500">
                        Cards displayed in the Institutional Highlight Ribbon below the homepage hero.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleOpenAddHighlight}
                      className="px-3.5 py-1.5 text-xs font-bold text-white bg-[#00A8B5] hover:bg-[#00929e] rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Highlight Card</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {highlights.map((h) => (
                      <div
                        key={h.id}
                        className="p-4 bg-slate-50 rounded-xl border border-slate-200 flex flex-col justify-between gap-3 text-xs"
                      >
                        <div>
                          <span className="inline-block px-2 py-0.5 rounded bg-teal-50 text-[#00A8B5] border border-teal-200 font-mono text-[10px] font-bold mb-2">
                            Icon: {h.iconName}
                          </span>
                          <h4 className="font-bold text-sm text-[#0A2540]">{h.title}</h4>
                          <p className="text-slate-600 mt-1 leading-relaxed">{h.description}</p>
                        </div>
                        <div className="flex justify-end gap-2 pt-2 border-t border-slate-200/70">
                          <button
                            type="button"
                            onClick={() => handleOpenEditHighlight(h)}
                            className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 font-semibold flex items-center gap-1 cursor-pointer"
                          >
                            <Edit className="w-3 h-3" />
                            <span>Edit</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteHighlight(h.id, h.title)}
                            className="px-2.5 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 font-semibold flex items-center gap-1 cursor-pointer"
                          >
                            <Trash2 className="w-3 h-3" />
                            <span>Delete</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Sub-section: About Page (Live from site_cards) */}
              {activePageSection === 'about' && (
                <div className="space-y-5 mt-6 text-xs">
                  <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-50 p-5 rounded-xl border border-slate-200">
                    <div>
                      <h3 className="text-sm font-bold text-[#0A2540]">
                        About Fortune College of Nursing · Live Page Cards ({siteCards.filter((c) => c.page === 'about').length})
                      </h3>
                      <p className="text-slate-500 mt-0.5">
                        All Mission, Vision, Core Values, Provost Address, Leadership &amp; Timeline cards sync live from Firestore.
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setCardPageFilter('about');
                          setActiveTab('cards');
                        }}
                        className="px-3.5 py-2 rounded-xl bg-[#0A2540] hover:bg-[#13365c] text-white font-bold flex items-center gap-1.5 cursor-pointer"
                      >
                        <Edit className="w-3.5 h-3.5 text-[#00A8B5]" />
                        <span>{isSuperAdmin ? 'Edit About Cards & Copy' : 'View About Cards'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onNavigatePageView && onNavigatePageView('about')}
                        className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-[#00A8B5] hover:bg-teal-50 font-bold flex items-center gap-1 cursor-pointer"
                      >
                        <span>Preview Full About Us Page</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {siteCards
                      .filter((c) => c.page === 'about')
                      .slice(0, 6)
                      .map((card) => (
                        <div
                          key={card.id}
                          className="p-4 bg-white rounded-xl border border-slate-200 space-y-1.5"
                        >
                          <span className="text-[10px] font-bold uppercase text-[#00A8B5]">
                            {card.section}
                          </span>
                          <h4 className="font-bold text-sm text-[#0A2540]">{card.title}</h4>
                          <p className="text-slate-600 leading-relaxed line-clamp-3">
                            {card.content}
                          </p>
                        </div>
                      ))}
                  </div>
                </div>
              )}

              {/* Sub-section: Courses & Programmes */}
              {activePageSection === 'programmes' && (
                <div className="space-y-4 mt-6">
                  <div className="flex flex-wrap justify-between items-center gap-3">
                    <div>
                      <h3 className="font-bold text-sm text-[#0A2540]">
                        Courses &amp; Academic Programmes ({programmes.length})
                      </h3>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        Synced live to both the Home Page programmes section and the dedicated Programmes Page.
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      {onNavigatePageView && (
                        <button
                          type="button"
                          onClick={() => onNavigatePageView('programmes')}
                          className="px-3 py-1.5 text-xs font-semibold text-[#0A2540] bg-slate-100 hover:bg-slate-200 rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5 text-[#00A8B5]" />
                          <span>View Programmes Page</span>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={handleOpenAddProgramme}
                        className="px-3.5 py-1.5 text-xs font-bold text-white bg-[#00A8B5] hover:bg-[#00929e] rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add Course / Programme</span>
                      </button>
                    </div>
                  </div>

                  {programmes.length === 0 ? (
                    <div className="p-8 rounded-xl border border-dashed border-slate-300 bg-slate-50 text-center space-y-2 text-xs">
                      <p className="font-semibold text-[#0A2540]">
                        No courses or programmes are currently listed.
                      </p>
                      <button
                        type="button"
                        onClick={handleOpenAddProgramme}
                        className="px-4 py-2 rounded-lg bg-[#00A8B5] text-white font-bold cursor-pointer"
                      >
                        + Add First Course / Programme
                      </button>
                    </div>
                  ) : (
                    <div className="divide-y divide-slate-100 border border-slate-200 rounded-xl overflow-hidden">
                      {programmes.map((p) => (
                        <div
                          key={p.id}
                          className="p-4 bg-white hover:bg-slate-50 flex flex-wrap items-center justify-between gap-4 text-xs transition-colors"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            {p.imageUrl && (
                              <img
                                src={p.imageUrl}
                                alt={p.name}
                                className="w-12 h-10 rounded-lg object-cover border border-slate-200 shrink-0"
                              />
                            )}
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="bg-teal-50 text-[#00A8B5] font-bold px-2 py-0.5 rounded text-[10px]">
                                  {p.code || p.qualification || 'NUR'}
                                </span>
                                <span className="bg-slate-100 text-slate-600 font-semibold px-2 py-0.5 rounded text-[10px]">
                                  {p.category}
                                </span>
                                {p.isPopular && (
                                  <span className="bg-amber-50 text-amber-700 border border-amber-200 font-bold px-2 py-0.5 rounded text-[10px]">
                                    Popular
                                  </span>
                                )}
                                <h4 className="font-bold text-sm text-[#0A2540]">{p.name}</h4>
                              </div>
                              <div className="text-slate-500 mt-1">
                                {p.qualification} · {p.duration} · {p.clinicalHours} Clinical Hours ·{' '}
                                {p.tuition || 'Accredited Curriculum'}
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() => handleOpenEditProgramme(p)}
                              className="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold flex items-center gap-1 transition-colors cursor-pointer"
                              title="Edit Course / Programme"
                            >
                              <Edit className="w-3.5 h-3.5" />
                              <span>Edit</span>
                            </button>
                            {confirmDeleteProgId === p.id ? (
                              <div className="flex items-center gap-1">
                                <button
                                  type="button"
                                  onClick={() => handleDeleteProgramme(p.id, p.name)}
                                  className="px-2.5 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-white font-bold cursor-pointer"
                                >
                                  Confirm
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteProgId(null)}
                                  className="px-2 py-1.5 rounded-lg bg-slate-100 text-slate-600 font-semibold cursor-pointer"
                                >
                                  Cancel
                                </button>
                              </div>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteProgId(p.id)}
                                className="p-1.5 rounded hover:bg-rose-50 text-rose-500 transition-colors cursor-pointer"
                                title="Delete Course / Programme"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Sub-section: News & Announcements */}
              {activePageSection === 'news' && (
                <div className="space-y-4 mt-6">
                  <div className="flex flex-wrap justify-between items-center gap-2">
                    <h3 className="font-bold text-sm text-[#0A2540]">
                      Published News &amp; Events ({newsEvents.length})
                    </h3>
                    <button
                      onClick={handleOpenAddNews}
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
                        <div className="flex flex-wrap justify-between items-start gap-2">
                          <div className="flex items-center gap-1.5">
                            <span className="bg-teal-50 text-[#00A8B5] font-bold px-2 py-0.5 rounded text-[10px]">
                              {item.category}
                            </span>
                            <span className="bg-slate-100 text-slate-600 font-semibold px-2 py-0.5 rounded text-[10px] uppercase">
                              {item.type}
                            </span>
                          </div>
                          <span className="text-slate-400 text-[11px]">{item.date}</span>
                        </div>
                        <h4 className="font-bold text-sm text-[#0A2540] line-clamp-1">
                          {item.title}
                        </h4>
                        <p className="text-slate-500 line-clamp-2">{item.summary}</p>
                        <div className="pt-2 flex flex-wrap justify-between items-center gap-2 border-t border-slate-100">
                          <span className="text-[11px] text-slate-400">
                            {item.featured ? 'Featured on Home' : 'Standard Bulletin'}
                          </span>
                          <div className="flex items-center gap-3">
                            <button
                              type="button"
                              onClick={() => handleOpenEditNews(item)}
                              className="text-[#0A2540] hover:text-[#00A8B5] font-semibold flex items-center gap-1 cursor-pointer"
                            >
                              <Edit className="w-3.5 h-3.5" />
                              <span>Edit</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteNews(item.id)}
                              className="text-rose-500 hover:text-rose-700 font-semibold cursor-pointer"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Sub-section: Gallery */}
              {activePageSection === 'gallery' && (
                <div className="space-y-4 mt-6">
                  <div className="flex flex-wrap justify-between items-center gap-3">
                    <h3 className="font-bold text-sm text-[#0A2540]">
                      Campus Life &amp; Simulation Suite Photography ({gallery.length})
                    </h3>
                    <button
                      type="button"
                      onClick={handleOpenAddGallery}
                      className="px-3.5 py-1.5 text-xs font-bold text-white bg-[#00A8B5] hover:bg-[#00929e] rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Photo Card</span>
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {gallery.map((g) => (
                      <div
                        key={g.id}
                        className="rounded-xl overflow-hidden border border-slate-200 bg-white shadow-xs group flex flex-col justify-between"
                      >
                        <div>
                          <div className="aspect-4/3 relative overflow-hidden bg-slate-100">
                            <img
                              src={g.imageUrl}
                              alt={g.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                            />
                          </div>
                          <div className="p-3 text-xs space-y-1">
                            <span className="text-[10px] text-[#00A8B5] font-bold uppercase block">
                              {g.category}
                            </span>
                            <span className="font-bold text-slate-800 line-clamp-1 block">
                              {g.title}
                            </span>
                            <p className="text-slate-500 text-[11px] line-clamp-2">{g.caption}</p>
                          </div>
                        </div>
                        <div className="px-3 py-2 bg-slate-50 border-t border-slate-100 flex justify-end gap-2 text-xs">
                          <button
                            type="button"
                            onClick={() => handleOpenEditGallery(g)}
                            className="px-2 py-1 rounded bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 font-semibold flex items-center gap-1 cursor-pointer"
                          >
                            <Edit className="w-3 h-3" />
                            <span>Edit</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteGallery(g.id, g.title)}
                            className="p-1 rounded hover:bg-rose-50 text-rose-500 cursor-pointer"
                            title="Delete Photo Card"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Sub-section: Testimonials */}
              {activePageSection === 'testimonials' && (
                <div className="space-y-4 mt-6">
                  <div className="flex flex-wrap justify-between items-center gap-3">
                    <div>
                      <h3 className="font-bold text-sm text-[#0A2540]">
                        Graduate &amp; Student Testimonials ({testimonials.length})
                      </h3>
                      <p className="text-xs text-slate-500">
                        Displayed in the Homepage Testimonials carousel.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleOpenAddTestimonial}
                      className="px-3.5 py-1.5 text-xs font-bold text-white bg-[#00A8B5] hover:bg-[#00929e] rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Testimonial</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {testimonials.map((t) => (
                      <div
                        key={t.id}
                        className="p-4 bg-white rounded-xl border border-slate-200 flex flex-col justify-between gap-3 text-xs"
                      >
                        <div className="flex items-start gap-3">
                          <img
                            src={t.avatarUrl}
                            alt={t.name}
                            className="w-12 h-12 rounded-full object-cover border border-slate-200 shrink-0"
                          />
                          <div className="min-w-0 flex-1">
                            <h4 className="font-bold text-sm text-[#0A2540]">{t.name}</h4>
                            <div className="text-[#00A8B5] font-semibold">
                              {t.currentRole} · {t.facility}
                            </div>
                            <div className="text-slate-400 text-[11px]">
                              {t.programme} · {t.graduationYear}
                            </div>
                            <p className="text-slate-600 italic mt-2 leading-relaxed">
                              &ldquo;{t.quote}&rdquo;
                            </p>
                          </div>
                        </div>
                        <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
                          <button
                            type="button"
                            onClick={() => handleOpenEditTestimonial(t)}
                            className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold flex items-center gap-1 cursor-pointer"
                          >
                            <Edit className="w-3 h-3" />
                            <span>Edit</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteTestimonial(t.id, t.name)}
                            className="px-2.5 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 font-semibold flex items-center gap-1 cursor-pointer"
                          >
                            <Trash2 className="w-3 h-3" />
                            <span>Remove</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Sub-section: Departments & Faculty */}
              {activePageSection === 'faculty' && (
                <div className="space-y-8 mt-6">
                  {/* Departments */}
                  <div className="space-y-4">
                    <div className="flex flex-wrap justify-between items-center gap-3">
                      <div>
                        <h3 className="font-bold text-sm text-[#0A2540] flex items-center gap-1.5">
                          <Building2 className="w-4 h-4 text-[#00A8B5]" />
                          <span>Academic Departments ({departments.length})</span>
                        </h3>
                        <p className="text-xs text-slate-500">
                          Shown on the Faculty &amp; Departments public page.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={handleOpenAddDepartment}
                        className="px-3.5 py-1.5 text-xs font-bold text-white bg-[#00A8B5] hover:bg-[#00929e] rounded-xl flex items-center gap-1.5 cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add Department</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {departments.map((d) => (
                        <div
                          key={d.id}
                          className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2 text-xs"
                        >
                          <div className="flex justify-between items-start gap-2">
                            <div>
                              <span className="px-2 py-0.5 rounded bg-teal-50 text-[#00A8B5] font-mono font-bold text-[10px]">
                                {d.code}
                              </span>
                              <h4 className="font-bold text-sm text-[#0A2540] mt-1">{d.name}</h4>
                              <div className="text-slate-500">
                                HOD: {d.hodName} ({d.hodTitle})
                              </div>
                            </div>
                            <div className="flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => handleOpenEditDepartment(d)}
                                className="p-1.5 rounded bg-white border border-slate-200 hover:bg-slate-100 text-slate-600 cursor-pointer"
                                title="Edit Department"
                              >
                                <Edit className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteDepartment(d.id, d.name)}
                                className="p-1.5 rounded hover:bg-rose-50 text-rose-500 cursor-pointer"
                                title="Delete Department"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                          <p className="text-slate-600 line-clamp-2">{d.description}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Faculty Members */}
                  <div className="space-y-4 pt-4 border-t border-slate-100">
                    <div className="flex flex-wrap justify-between items-center gap-3">
                      <div>
                        <h3 className="font-bold text-sm text-[#0A2540]">
                          Faculty Directory Members ({faculty.length})
                        </h3>
                        <p className="text-xs text-slate-500">
                          Lecturers, professors, and clinical preceptors listed on the Faculty page.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={handleOpenAddFaculty}
                        className="px-3.5 py-1.5 text-xs font-bold text-white bg-[#0A2540] hover:bg-[#13365c] rounded-xl flex items-center gap-1.5 cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5 text-[#00A8B5]" />
                        <span>Add Faculty Member</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {faculty.map((f) => (
                        <div
                          key={f.id}
                          className="p-4 bg-white rounded-xl border border-slate-200 flex items-start justify-between gap-3 text-xs"
                        >
                          <div className="flex items-start gap-3 min-w-0">
                            <img
                              src={f.avatarUrl}
                              alt={f.name}
                              className="w-11 h-11 rounded-full object-cover border border-slate-200 shrink-0"
                            />
                            <div className="min-w-0">
                              <h4 className="font-bold text-sm text-[#0A2540] truncate">{f.name}</h4>
                              <div className="text-[#00A8B5] font-semibold truncate">
                                {f.designation}
                              </div>
                              <div className="text-slate-500 truncate">{f.department}</div>
                            </div>
                          </div>
                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              type="button"
                              onClick={() => handleOpenEditFaculty(f)}
                              className="p-1.5 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer"
                              title="Edit Faculty Profile"
                            >
                              <Edit className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteFaculty(f.id, f.name)}
                              className="p-1.5 rounded hover:bg-rose-50 text-rose-500 cursor-pointer"
                              title="Remove Faculty Member"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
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
            <div className="bg-white rounded-2xl p-4 sm:p-6 border border-[#E5EAF0] shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#E5EAF0]">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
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
                <div className="relative w-full sm:flex-1 sm:min-w-[240px] sm:max-w-md">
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

                    <div className="p-3 bg-slate-50 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs">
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
          <div className="bg-white rounded-2xl p-4 sm:p-6 border border-[#E5EAF0] shadow-xs space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E5EAF0]">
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
              <span className="text-xs bg-teal-50 text-[#00A8B5] font-bold px-3 py-1 rounded-full border border-teal-200 shrink-0">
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
          <div className="bg-white rounded-2xl p-4 sm:p-6 border border-[#E5EAF0] shadow-xs space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E5EAF0]">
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
              <span className="text-xs bg-teal-50 text-[#00A8B5] font-bold px-3 py-1 rounded-full border border-teal-200 shrink-0">
                {applications.length} Active Dossiers
              </span>
            </div>

            {/* ADMISSION APPLICATION BUTTONS ON / OFF MASTER SWITCH */}
            <div
              className={`p-4 sm:p-5 rounded-2xl border transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                settings.admissionsOpen !== false
                  ? 'bg-emerald-50/70 border-emerald-200'
                  : 'bg-amber-50/80 border-amber-300'
              }`}
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                      settings.admissionsOpen !== false
                        ? 'bg-emerald-600 text-white'
                        : 'bg-amber-600 text-white'
                    }`}
                  >
                    {settings.admissionsOpen !== false ? 'ON — Admissions Open' : 'OFF — Admissions Closed'}
                  </span>
                  <span className="text-xs font-bold text-[#0A2540]">
                    Website Admission Application Buttons
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {settings.admissionsOpen !== false
                    ? 'All "Apply Now" and "Apply Online" buttons currently open the Admission Application Form directly.'
                    : 'All "Apply Now" and "Apply Online" buttons now display the Information Box stating that admission is not ongoing presently, directing applicants to WhatsApp or the Request Programme Information form.'}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => handleToggleAdmissionsOpen(settings.admissionsOpen === false)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold shadow-xs transition-all cursor-pointer ${
                    settings.admissionsOpen !== false
                      ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                      : 'bg-amber-600 hover:bg-amber-700 text-white'
                  }`}
                >
                  {settings.admissionsOpen !== false ? (
                    <>
                      <ToggleRight className="w-5 h-5" />
                      <span>ON (Click to Disable)</span>
                    </>
                  ) : (
                    <>
                      <ToggleLeft className="w-5 h-5" />
                      <span>OFF (Click to Enable)</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="space-y-4">
              {applications.map((app) => (
                <div
                  key={app.id}
                  className="p-4 sm:p-5 rounded-xl border border-slate-200 bg-slate-50 space-y-3 text-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="min-w-0">
                      <span className="font-mono text-[11px] text-[#00A8B5] font-bold">
                        {app.id}
                      </span>
                      <h3 className="font-bold text-sm text-[#0A2540]">{app.applicantName}</h3>
                      <div className="text-slate-500 break-words">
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
                    <span className="text-slate-600 break-words">
                      <strong>Documents Attached:</strong>{' '}
                      {app.uploadedDocuments.map((d) => d.name).join(', ')}
                    </span>
                    <span className="text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded shrink-0">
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
            className="bg-white rounded-2xl p-4 sm:p-8 border border-[#E5EAF0] shadow-xs space-y-8"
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
            <div className="p-4 sm:p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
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
                  <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2 flex flex-wrap items-center justify-between gap-1.5">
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
                    <div className="min-w-0">
                      <div className="font-bold text-sm text-[#0A2540] leading-tight">{settings.name}</div>
                      <div className="text-[11px] text-[#667085] font-medium uppercase tracking-wide">Nursing &amp; Healthcare Sciences</div>
                    </div>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-[#0A2540] border border-slate-800 shadow-2xs text-white">
                  <div className="text-[11px] font-bold text-slate-300 uppercase tracking-wider mb-2 flex flex-wrap items-center justify-between gap-1.5">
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
                    <div className="min-w-0">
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
                <div className="flex flex-wrap sm:flex-nowrap gap-2">
                  <input
                    type="url"
                    value={settings.logoUrl || ''}
                    onChange={(e) => setSettings({ ...settings, logoUrl: e.target.value })}
                    placeholder="https://... (paste direct image URL, upload a file, or select a preset below)"
                    className="w-full sm:flex-1 px-3.5 py-2 rounded-xl border border-slate-200 text-xs bg-white focus:outline-hidden focus:border-[#00A8B5]"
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
                      className="px-3 py-2 bg-slate-200 hover:bg-slate-300 rounded-xl text-xs font-semibold text-slate-700 cursor-pointer shrink-0"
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
                <div className="grid grid-cols-1 min-[380px]:grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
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
            <div className="p-4 sm:p-6 rounded-2xl bg-emerald-50/60 border border-emerald-200 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-emerald-200 pb-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-[#25D366] text-white flex items-center justify-center font-bold text-xs shadow-xs shrink-0">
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
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold text-xs transition-colors shadow-2xs self-start sm:self-auto shrink-0"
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
                  <p className="text-[11px] text-slate-500 mt-1 break-all">
                    Direct wa.me destination: <span className="font-mono text-emerald-800 font-bold">https://wa.me/{(settings.whatsappNumber || settings.phone || '2348034593220').replace(/\D/g, '')}</span>
                  </p>
                </div>

                <div className="p-3 bg-white rounded-xl border border-emerald-100 text-[11px] text-slate-600 space-y-1">
                  <div className="font-bold text-slate-800 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Synchronized Touchpoints Across College Site</span>
                  </div>
                  <div>• <strong>Floating Icon:</strong> Opens instant pop-up chat drawer on every page</div>
                  <div>• <strong>Notification Bar:</strong> Direct link in top sticky info bar</div>
                  <div>• <strong>Contact Us:</strong> Dedicated WhatsApp admissions desk block</div>
                  <div>• <strong>Footer:</strong> One-tap WhatsApp chat channel</div>
                </div>
              </div>
            </div>

            {/* BRANDING SECTION 3: ADMISSION APPLICATION BUTTONS MASTER SWITCH */}
            <div
              className={`p-4 sm:p-6 rounded-2xl border space-y-3 ${
                settings.admissionsOpen !== false
                  ? 'bg-teal-50/50 border-teal-200'
                  : 'bg-amber-50/70 border-amber-300'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-bold text-sm text-[#0A2540]">
                      Admission Application Buttons (Portal Status)
                    </h3>
                    <span
                      className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                        settings.admissionsOpen !== false
                          ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                          : 'bg-amber-100 text-amber-800 border border-amber-300'
                      }`}
                    >
                      {settings.admissionsOpen !== false ? 'Active (ON)' : 'Paused (OFF)'}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    When <strong>ON</strong>, all Apply Now / Apply Online buttons across the site open the Admission Application Form. When <strong>OFF</strong>, clicking any admission button displays an Information Box stating that admission into the College is not ongoing presently and directs applicants to WhatsApp or the Request Programme Information form.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleToggleAdmissionsOpen(true)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                      settings.admissionsOpen !== false
                        ? 'bg-[#00A8B5] text-white border-[#00A8B5] shadow-xs'
                        : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    ON (Open Admissions)
                  </button>
                  <button
                    type="button"
                    onClick={() => handleToggleAdmissionsOpen(false)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                      settings.admissionsOpen === false
                        ? 'bg-amber-600 text-white border-amber-600 shadow-xs'
                        : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    OFF (Show Closed Notice)
                  </button>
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
          <div className="bg-white rounded-2xl p-4 sm:p-8 border border-[#E5EAF0] shadow-xs space-y-6">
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
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-lg w-full p-4 sm:p-6 shadow-2xl border border-slate-200 animate-in fade-in zoom-in-95 max-h-[92vh] overflow-y-auto my-auto">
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

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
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

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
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

              <div className="pt-3 border-t border-slate-100 flex flex-wrap justify-end gap-2">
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
      {/* MODAL: ADD / EDIT QUICK HIGHLIGHT                         */}
      {/* ========================================================= */}
      {highlightModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-lg w-full p-4 sm:p-6 shadow-2xl border border-slate-200 max-h-[92vh] overflow-y-auto my-auto">
            <div className="flex justify-between items-center pb-4 border-b border-slate-100">
              <h3 className="font-bold text-base text-[#0A2540]">
                {editingHighlight ? 'Edit Quick Highlight Card' : 'Add Quick Highlight Card'}
              </h3>
              <button
                type="button"
                onClick={() => setHighlightModalOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-600 rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSaveHighlight} className="space-y-4 mt-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Card Title *</label>
                <input
                  type="text"
                  required
                  maxLength={160}
                  value={highlightFormData.title || ''}
                  onChange={(e) =>
                    setHighlightFormData({ ...highlightFormData, title: e.target.value })
                  }
                  placeholder="e.g. NMCN & NBTE Accredited"
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 font-bold"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Icon *</label>
                <select
                  value={highlightFormData.iconName || 'Award'}
                  onChange={(e) =>
                    setHighlightFormData({ ...highlightFormData, iconName: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-200"
                >
                  <option value="Award">Award</option>
                  <option value="Stethoscope">Stethoscope</option>
                  <option value="Building2">Building2</option>
                  <option value="GraduationCap">GraduationCap</option>
                  <option value="Activity">Activity</option>
                  <option value="HeartPulse">HeartPulse</option>
                  <option value="ShieldCheck">ShieldCheck</option>
                  <option value="Users">Users</option>
                </select>
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Description *</label>
                <textarea
                  rows={3}
                  required
                  maxLength={400}
                  value={highlightFormData.description || ''}
                  onChange={(e) =>
                    setHighlightFormData({ ...highlightFormData, description: e.target.value })
                  }
                  placeholder="Short description shown inside the ribbon card..."
                  className="w-full px-3 py-2 rounded-lg border border-slate-200"
                />
              </div>
              <div className="pt-3 border-t border-slate-100 flex flex-wrap justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setHighlightModalOpen(false)}
                  className="px-4 py-2 rounded-lg text-slate-600 bg-slate-100 hover:bg-slate-200 font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-[#00A8B5] hover:bg-[#00929e] text-white font-bold cursor-pointer"
                >
                  {editingHighlight ? 'Update Highlight' : 'Add Highlight'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* MODAL: ADD / EDIT PROGRAMME                               */}
      {/* ========================================================= */}
      <ProgrammeEditorModal
        isOpen={progModalOpen}
        editingProgramme={editingProg}
        onClose={() => setProgModalOpen(false)}
        onSaved={(savedProg, isEdit) => {
          setProgrammes(FirebaseService.getProgrammes());
          onRefreshGlobalData();
          showToast(
            isEdit
              ? `Course/Programme "${savedProg.name}" updated across Home & Programmes pages!`
              : `New Course/Programme "${savedProg.name}" added to Home & Programmes pages!`
          );
        }}
      />

      {/* ========================================================= */}
      {/* MODAL: POST / EDIT NEWS OR EVENT                          */}
      {/* ========================================================= */}
      {newsModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-lg w-full p-4 sm:p-6 shadow-2xl border border-slate-200 my-auto max-h-[92vh] overflow-y-auto animate-in fade-in zoom-in-95">
            <div className="flex justify-between items-center pb-4 border-b border-slate-100">
              <h3 className="font-bold text-base text-[#0A2540]">
                {editingNews ? 'Edit News or Event' : 'Publish News or Announcement'}
              </h3>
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
                  value={newsFormData.title || ''}
                  onChange={(e) => setNewsFormData({ ...newsFormData, title: e.target.value })}
                  placeholder="e.g. 2026/2027 Entrance Examination & Screening Dates Announced"
                  className="w-full px-3 py-2 rounded-lg border border-slate-200"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Type</label>
                  <select
                    value={newsFormData.type || 'announcement'}
                    onChange={(e) =>
                      setNewsFormData({
                        ...newsFormData,
                        type: e.target.value as NewsEventItem['type'],
                      })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-slate-200"
                  >
                    <option value="announcement">Announcement</option>
                    <option value="news">News</option>
                    <option value="event">Event</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Category</label>
                  <select
                    value={newsFormData.category || 'Academics'}
                    onChange={(e) =>
                      setNewsFormData({ ...newsFormData, category: e.target.value })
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
                    value={newsFormData.date || ''}
                    onChange={(e) => setNewsFormData({ ...newsFormData, date: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Time (Events)</label>
                  <input
                    type="text"
                    value={newsFormData.time || ''}
                    onChange={(e) => setNewsFormData({ ...newsFormData, time: e.target.value })}
                    placeholder="e.g. 10:00 AM"
                    className="w-full px-3 py-2 rounded-lg border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Location (Events)</label>
                  <input
                    type="text"
                    value={newsFormData.location || ''}
                    onChange={(e) => setNewsFormData({ ...newsFormData, location: e.target.value })}
                    placeholder="e.g. College Main Auditorium"
                    className="w-full px-3 py-2 rounded-lg border border-slate-200"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Summary *</label>
                <textarea
                  rows={2}
                  required
                  value={newsFormData.summary || ''}
                  onChange={(e) => setNewsFormData({ ...newsFormData, summary: e.target.value })}
                  placeholder="Short introductory summary for bulletin..."
                  className="w-full px-3 py-2 rounded-lg border border-slate-200"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Full Article / Notice Body</label>
                <textarea
                  rows={4}
                  value={newsFormData.content || ''}
                  onChange={(e) => setNewsFormData({ ...newsFormData, content: e.target.value })}
                  placeholder="Detailed announcement details..."
                  className="w-full px-3 py-2 rounded-lg border border-slate-200"
                />
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="featuredNews"
                  checked={Boolean(newsFormData.featured)}
                  onChange={(e) =>
                    setNewsFormData({ ...newsFormData, featured: e.target.checked })
                  }
                  className="rounded text-[#00A8B5]"
                />
                <label htmlFor="featuredNews" className="font-semibold text-slate-700">
                  Feature this announcement on Homepage News Carousel
                </label>
              </div>

              <div className="pt-3 border-t border-slate-100 flex flex-wrap justify-end gap-2">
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
                  {editingNews ? 'Save Changes' : 'Publish Announcement'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* MODAL: ADD / EDIT GALLERY CARD                            */}
      {/* ========================================================= */}
      {galleryModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-lg w-full p-4 sm:p-6 shadow-2xl border border-slate-200 max-h-[92vh] overflow-y-auto my-auto">
            <div className="flex justify-between items-center pb-4 border-b border-slate-100">
              <h3 className="font-bold text-base text-[#0A2540]">
                {editingGallery ? 'Edit Campus Gallery Card' : 'Add Campus Gallery Card'}
              </h3>
              <button
                type="button"
                onClick={() => setGalleryModalOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-600 rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSaveGallery} className="space-y-4 mt-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Card Title *</label>
                <input
                  type="text"
                  required
                  value={galleryFormData.title || ''}
                  onChange={(e) => setGalleryFormData({ ...galleryFormData, title: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Category *</label>
                <select
                  value={galleryFormData.category || 'Campus'}
                  onChange={(e) =>
                    setGalleryFormData({
                      ...galleryFormData,
                      category: e.target.value as GalleryItem['category'],
                    })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-200"
                >
                  <option value="Campus">Campus</option>
                  <option value="Skills Laboratory">Skills Laboratory</option>
                  <option value="Clinical Training">Clinical Training</option>
                  <option value="Classrooms">Classrooms</option>
                  <option value="Students">Students</option>
                  <option value="Facilities">Facilities</option>
                </select>
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Caption Text *</label>
                <textarea
                  rows={2}
                  required
                  value={galleryFormData.caption || ''}
                  onChange={(e) =>
                    setGalleryFormData({ ...galleryFormData, caption: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-200"
                />
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block font-semibold text-slate-700">Photo URL or Upload *</label>
                  <label className="text-[#00A8B5] font-bold cursor-pointer hover:underline">
                    {uploadingAssetId === 'galleryModal' ? 'Uploading...' : 'Upload File'}
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        void handleUploadImageToStorage(
                          file,
                          'galleryModal',
                          'gallery',
                          (url) => setGalleryFormData({ ...galleryFormData, imageUrl: url })
                        );
                        e.target.value = '';
                      }}
                    />
                  </label>
                </div>
                <input
                  type="text"
                  required
                  value={galleryFormData.imageUrl || ''}
                  onChange={(e) =>
                    setGalleryFormData({ ...galleryFormData, imageUrl: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 font-mono"
                />
              </div>
              <div className="pt-3 border-t border-slate-100 flex flex-wrap justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setGalleryModalOpen(false)}
                  className="px-4 py-2 rounded-lg text-slate-600 bg-slate-100 hover:bg-slate-200 font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-[#00A8B5] hover:bg-[#00929e] text-white font-bold cursor-pointer"
                >
                  Save Gallery Card
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* MODAL: ADD / EDIT TESTIMONIAL                             */}
      {/* ========================================================= */}
      {testimonialModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-lg w-full p-4 sm:p-6 shadow-2xl border border-slate-200 my-auto max-h-[92vh] overflow-y-auto">
            <div className="flex justify-between items-center pb-4 border-b border-slate-100">
              <h3 className="font-bold text-base text-[#0A2540]">
                {editingTestimonial ? 'Edit Graduate Testimonial' : 'Add Graduate Testimonial'}
              </h3>
              <button
                type="button"
                onClick={() => setTestimonialModalOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-600 rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSaveTestimonial} className="space-y-3 mt-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={testimonialFormData.name || ''}
                    onChange={(e) =>
                      setTestimonialFormData({ ...testimonialFormData, name: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Cohort / Year *</label>
                  <input
                    type="text"
                    required
                    value={testimonialFormData.graduationYear || ''}
                    onChange={(e) =>
                      setTestimonialFormData({
                        ...testimonialFormData,
                        graduationYear: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-slate-200"
                  />
                </div>
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Programme *</label>
                <input
                  type="text"
                  required
                  value={testimonialFormData.programme || ''}
                  onChange={(e) =>
                    setTestimonialFormData({ ...testimonialFormData, programme: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-200"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Current Role *</label>
                  <input
                    type="text"
                    required
                    value={testimonialFormData.currentRole || ''}
                    onChange={(e) =>
                      setTestimonialFormData({
                        ...testimonialFormData,
                        currentRole: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Hospital / Facility *</label>
                  <input
                    type="text"
                    required
                    value={testimonialFormData.facility || ''}
                    onChange={(e) =>
                      setTestimonialFormData({ ...testimonialFormData, facility: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-slate-200"
                  />
                </div>
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Testimonial Quote *</label>
                <textarea
                  rows={3}
                  required
                  value={testimonialFormData.quote || ''}
                  onChange={(e) =>
                    setTestimonialFormData({ ...testimonialFormData, quote: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-200"
                />
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block font-semibold text-slate-700">Avatar Image URL *</label>
                  <label className="text-[#00A8B5] font-bold cursor-pointer hover:underline">
                    {uploadingAssetId === 'testimonialModal' ? 'Uploading...' : 'Upload Photo'}
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        void handleUploadImageToStorage(
                          file,
                          'testimonialModal',
                          'testimonials',
                          (url) =>
                            setTestimonialFormData({ ...testimonialFormData, avatarUrl: url })
                        );
                        e.target.value = '';
                      }}
                    />
                  </label>
                </div>
                <input
                  type="text"
                  required
                  value={testimonialFormData.avatarUrl || ''}
                  onChange={(e) =>
                    setTestimonialFormData({ ...testimonialFormData, avatarUrl: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 font-mono"
                />
              </div>
              <div className="pt-3 border-t border-slate-100 flex flex-wrap justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setTestimonialModalOpen(false)}
                  className="px-4 py-2 rounded-lg text-slate-600 bg-slate-100 hover:bg-slate-200 font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-[#00A8B5] hover:bg-[#00929e] text-white font-bold cursor-pointer"
                >
                  Save Testimonial
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* MODAL: ADD / EDIT DEPARTMENT                              */}
      {/* ========================================================= */}
      {deptModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-lg w-full p-4 sm:p-6 shadow-2xl border border-slate-200 my-auto max-h-[92vh] overflow-y-auto">
            <div className="flex justify-between items-center pb-4 border-b border-slate-100">
              <h3 className="font-bold text-base text-[#0A2540]">
                {editingDept ? 'Edit Academic Department' : 'Add Academic Department'}
              </h3>
              <button
                type="button"
                onClick={() => setDeptModalOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-600 rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSaveDepartment} className="space-y-3 mt-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2">
                  <label className="block font-semibold text-slate-700 mb-1">Department Name *</label>
                  <input
                    type="text"
                    required
                    value={deptFormData.name}
                    onChange={(e) => setDeptFormData({ ...deptFormData, name: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Code *</label>
                  <input
                    type="text"
                    required
                    value={deptFormData.code}
                    onChange={(e) => setDeptFormData({ ...deptFormData, code: e.target.value })}
                    placeholder="DNS"
                    className="w-full px-3 py-2 rounded-lg border border-slate-200"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">HOD Name *</label>
                  <input
                    type="text"
                    required
                    value={deptFormData.hodName}
                    onChange={(e) => setDeptFormData({ ...deptFormData, hodName: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">HOD Title *</label>
                  <input
                    type="text"
                    required
                    value={deptFormData.hodTitle}
                    onChange={(e) => setDeptFormData({ ...deptFormData, hodTitle: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200"
                  />
                </div>
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Description *</label>
                <textarea
                  rows={2}
                  required
                  value={deptFormData.description}
                  onChange={(e) =>
                    setDeptFormData({ ...deptFormData, description: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-200"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Faculty Count</label>
                  <input
                    type="number"
                    value={deptFormData.facultyCount}
                    onChange={(e) =>
                      setDeptFormData({ ...deptFormData, facultyCount: Number(e.target.value) })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Student Count</label>
                  <input
                    type="number"
                    value={deptFormData.studentCount}
                    onChange={(e) =>
                      setDeptFormData({ ...deptFormData, studentCount: Number(e.target.value) })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-slate-200"
                  />
                </div>
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Programmes Offered (one per line)
                </label>
                <textarea
                  rows={2}
                  value={deptFormData.programmesText}
                  onChange={(e) =>
                    setDeptFormData({ ...deptFormData, programmesText: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-200"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Laboratories (one per line)
                </label>
                <textarea
                  rows={2}
                  value={deptFormData.labsText}
                  onChange={(e) => setDeptFormData({ ...deptFormData, labsText: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200"
                />
              </div>
              <div className="pt-3 border-t border-slate-100 flex flex-wrap justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setDeptModalOpen(false)}
                  className="px-4 py-2 rounded-lg text-slate-600 bg-slate-100 hover:bg-slate-200 font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-[#00A8B5] hover:bg-[#00929e] text-white font-bold cursor-pointer"
                >
                  Save Department
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* MODAL: ADD / EDIT FACULTY MEMBER                          */}
      {/* ========================================================= */}
      {facultyModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-lg w-full p-4 sm:p-6 shadow-2xl border border-slate-200 my-auto max-h-[92vh] overflow-y-auto">
            <div className="flex justify-between items-center pb-4 border-b border-slate-100">
              <h3 className="font-bold text-base text-[#0A2540]">
                {editingFaculty ? 'Edit Faculty Member' : 'Add Faculty Member'}
              </h3>
              <button
                type="button"
                onClick={() => setFacultyModalOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-600 rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSaveFaculty} className="space-y-3 mt-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={facultyFormData.name}
                    onChange={(e) =>
                      setFacultyFormData({ ...facultyFormData, name: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Email *</label>
                  <input
                    type="email"
                    required
                    value={facultyFormData.email}
                    onChange={(e) =>
                      setFacultyFormData({ ...facultyFormData, email: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-slate-200"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Designation *</label>
                  <input
                    type="text"
                    required
                    value={facultyFormData.designation}
                    onChange={(e) =>
                      setFacultyFormData({ ...facultyFormData, designation: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Department *</label>
                  <input
                    type="text"
                    required
                    value={facultyFormData.department}
                    onChange={(e) =>
                      setFacultyFormData({ ...facultyFormData, department: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-slate-200"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Qualifications *</label>
                  <input
                    type="text"
                    required
                    value={facultyFormData.qualifications}
                    onChange={(e) =>
                      setFacultyFormData({ ...facultyFormData, qualifications: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Specialization *</label>
                  <input
                    type="text"
                    required
                    value={facultyFormData.specialization}
                    onChange={(e) =>
                      setFacultyFormData({ ...facultyFormData, specialization: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-slate-200"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Office *</label>
                  <input
                    type="text"
                    required
                    value={facultyFormData.office}
                    onChange={(e) =>
                      setFacultyFormData({ ...facultyFormData, office: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Clinical Affiliation *
                  </label>
                  <input
                    type="text"
                    required
                    value={facultyFormData.clinicalAffiliation}
                    onChange={(e) =>
                      setFacultyFormData({
                        ...facultyFormData,
                        clinicalAffiliation: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-slate-200"
                  />
                </div>
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Biography *</label>
                <textarea
                  rows={2}
                  required
                  value={facultyFormData.bio}
                  onChange={(e) => setFacultyFormData({ ...facultyFormData, bio: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Courses Taught (one per line)
                </label>
                <textarea
                  rows={2}
                  value={facultyFormData.coursesText}
                  onChange={(e) =>
                    setFacultyFormData({ ...facultyFormData, coursesText: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-200"
                />
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block font-semibold text-slate-700">Portrait URL *</label>
                  <label className="text-[#00A8B5] font-bold cursor-pointer hover:underline">
                    {uploadingAssetId === 'facultyModal' ? 'Uploading...' : 'Upload Portrait'}
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        void handleUploadImageToStorage(
                          file,
                          'facultyModal',
                          'faculty',
                          (url) => setFacultyFormData({ ...facultyFormData, avatarUrl: url })
                        );
                        e.target.value = '';
                      }}
                    />
                  </label>
                </div>
                <input
                  type="text"
                  required
                  value={facultyFormData.avatarUrl}
                  onChange={(e) =>
                    setFacultyFormData({ ...facultyFormData, avatarUrl: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 font-mono"
                />
              </div>
              <div className="pt-3 border-t border-slate-100 flex flex-wrap justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setFacultyModalOpen(false)}
                  className="px-4 py-2 rounded-lg text-slate-600 bg-slate-100 hover:bg-slate-200 font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-[#00A8B5] hover:bg-[#00929e] text-white font-bold cursor-pointer"
                >
                  Save Faculty Member
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
