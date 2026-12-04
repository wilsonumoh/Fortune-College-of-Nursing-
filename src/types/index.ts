export type UserRole =
  | 'public'
  | 'applicant'
  | 'student'
  | 'clinical_instructor'
  | 'lecturer'
  | 'admissions_officer'
  | 'examination_officer'
  | 'finance_officer'
  | 'librarian'
  | 'student_affairs'
  | 'parent'
  | 'alumni'
  | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  avatarKey?: string;
  title?: string;
  studentId?: string;
  applicantId?: string;
  department?: string;
  specialization?: string;
  status?: 'Active' | 'Suspended' | 'Pending';
  joinedDate?: string;
  isCloudAuthenticated?: boolean;
  isLocalAuthenticated?: boolean;
}

export interface InstitutionSettings {
  name: string;
  motto: string;
  address: string;
  phone: string;
  whatsappNumber?: string;
  logoUrl?: string;
  logoKey?: string;
  admissionsEmail: string;
  supportEmail: string;
  officeHours: string;
  emergencyContact: string;
  accreditationText: string;
  foundedYear: string;
  admissionsOpen?: boolean;
}

export interface HeroConfig {
  badge: string;
  headline: string;
  subheadline: string;
  primaryCtaText: string;
  secondaryCtaText: string;
  feature1Title: string;
  feature1Desc: string;
  feature2Title: string;
  feature2Desc: string;
  feature3Title: string;
  feature3Desc: string;
  heroImage?: string;
  heroImageKey?: string;
}

export interface SiteCardImages {
  // Hero & General Landing Cards
  heroImage: string;
  whyChooseImage: string;
  simulationPreviewImage: string;

  // Clinical Training & Simulation Labs Cards
  clinicalIcuLab: string;
  clinicalObstetricsLab: string;
  clinicalTraumaLab: string;
  clinicalFoundationalLab: string;

  // Campus Life & Residential Halls Cards
  campusLifeNightingale: string;
  campusLifeMarySeacole: string;
  campusLifeClaraBarton: string;

  // About Us Leadership & Provost
  aboutProvostPhoto: string;
  aboutDeanPhoto: string;
  aboutAffiliationsDirectorPhoto: string;
  aboutResearchDirectorPhoto: string;
  aboutProvostMessageImage: string;

  // Campus Tour Modal Stops Cards
  tourStop1: string;
  tourStop2: string;
  tourStop3: string;
  tourStop4: string;
}

export interface QuickHighlight {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export type SiteCardPage =
  | 'home'
  | 'about'
  | 'programmes'
  | 'clinical-training'
  | 'admissions'
  | 'faculty'
  | 'news-events'
  | 'campus-life'
  | 'library'
  | 'contact'
  | 'tour';

export interface SiteCard {
  id: string;
  page: SiteCardPage;
  section: string;
  title: string;
  subtitle?: string;
  badge?: string;
  content: string;
  bullets?: string[];
  linkUrl?: string;
  sortOrder: number;
}

export interface Programme {
  id: string;
  slug: string;
  name: string;
  category: 'Undergraduate' | 'Post-Basic' | 'Midwifery' | 'Advanced Practice' | 'Certificate';
  department: string;
  duration: string;
  entryType: string;
  qualification: string;
  clinicalHours: number;
  description: string;
  entryRequirements: string[];
  curriculumOverview: string[];
  learningOutcomes: string[];
  careerPathways: string[];
  certification: string;
  isPopular?: boolean;
  code?: string;
  tuition?: string;
  imageUrl?: string;
  imageKey?: string;
}

export interface ProgrammeInquiry {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  programmeId: string;
  programmeName: string;
  entryType: string;
  academicSession: string;
  message: string;
  createdAt: string;
  status: 'New' | 'Contacted' | 'Scheduled Interview' | 'Closed';
  notes?: string;
}

export interface AdmissionApplication {
  id: string;
  applicantId: string;
  applicantName: string;
  email: string;
  phone: string;
  programmeId: string;
  programmeName: string;
  entryType: string;
  status: 'Draft' | 'Submitted' | 'Under Screening' | 'Interview Scheduled' | 'Offered' | 'Accepted' | 'Enrolled';
  submissionDate: string;
  educationHistory: {
    institution: string;
    qualification: string;
    yearCompleted: string;
  }[];
  uploadedDocuments: {
    name: string;
    type: string;
    fileUrl?: string;
    fileKey?: string;
    uploadedAt: string;
    status: 'Verified' | 'Pending';
  }[];
  interviewDate?: string;
  admissionRemarks?: string;
}

export interface ClinicalLogbookEntry {
  id: string;
  studentId: string;
  studentName: string;
  clinicalSite: string;
  wardUnit: string;
  date: string;
  hoursSpent: number;
  procedurePerformed: string;
  patientCategory: 'Adult' | 'Pediatric' | 'Obstetric' | 'Geriatric' | 'Trauma';
  reflections: string;
  supervisorName: string;
  verificationStatus: 'Pending Review' | 'Verified' | 'Needs Revision';
  instructorFeedback?: string;
}

export interface ClinicalCompetency {
  id: string;
  code: string;
  title: string;
  category: 'Fundamentals' | 'Pharmacology' | 'Aseptic Technique' | 'Critical Care' | 'Maternal Health';
  requiredCount: number;
  completedCount: number;
  status: 'Not Started' | 'In Progress' | 'Competent';
  verifiedDate?: string;
  verifiedBy?: string;
}

export interface MetricStat {
  id: string;
  value: string;
  label: string;
  sublabel: string;
  iconName: string;
}

export interface Testimonial {
  id: string;
  name: string;
  programme: string;
  graduationYear: string;
  currentRole: string;
  facility: string;
  quote: string;
  avatarUrl: string;
  avatarKey?: string;
  isDemoData: boolean;
}

export interface NewsEventItem {
  id: string;
  type: 'news' | 'event' | 'announcement';
  title: string;
  date: string;
  category: string;
  summary: string;
  content: string;
  location?: string;
  time?: string;
  imageUrl: string;
  imageKey?: string;
  featured?: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Campus' | 'Skills Laboratory' | 'Clinical Training' | 'Classrooms' | 'Students' | 'Facilities';
  imageUrl: string;
  imageKey?: string;
  caption: string;
}

export interface CourseRecord {
  code: string;
  title: string;
  creditUnits: number;
  semester: string;
  grade?: string;
  score?: number;
  status: 'Enrolled' | 'Passed' | 'Upcoming';
  lecturerName?: string;
  schedule?: string;
}

export interface FacultyMember {
  id: string;
  name: string;
  designation: string;
  department: string;
  qualifications: string;
  specialization: string;
  email: string;
  office: string;
  avatarUrl: string;
  avatarKey?: string;
  bio: string;
  clinicalAffiliation: string;
  coursesTaught: string[];
}

export interface DepartmentInfo {
  id: string;
  name: string;
  code: string;
  hodName: string;
  hodTitle: string;
  description: string;
  programmesOffered: string[];
  laboratories: string[];
  facultyCount: number;
  studentCount: number;
}

export interface ExamRecord {
  id: string;
  studentId: string;
  studentName: string;
  courseCode: string;
  courseTitle: string;
  continuousAssessment: number; // /30
  examScore: number; // /70
  totalScore: number; // /100
  grade: 'A' | 'B+' | 'B' | 'C' | 'D' | 'F';
  gradePoint: number;
  semester: string;
  status: 'Draft' | 'Moderated' | 'Senate Approved';
}

export interface FinanceInvoice {
  id: string;
  studentId: string;
  studentName: string;
  session: string;
  semester: string;
  feeType: 'Tuition' | 'Clinical Lab Levy' | 'Hostel Accommodation' | 'Council Exam Fee' | 'Matriculation';
  amountDue: number;
  amountPaid: number;
  dueDate: string;
  status: 'Paid' | 'Partial' | 'Overdue' | 'Pending';
  receiptNumber?: string;
  paidAt?: string;
}

export interface LibraryResource {
  id: string;
  title: string;
  authors: string;
  category: 'Nursing Sciences' | 'Pharmacology' | 'Obstetrics' | 'Anatomy & Physiology' | 'Critical Care' | 'E-Journal';
  isbn: string;
  shelfLocation: string;
  totalCopies: number;
  availableCopies: number;
  accessType: 'Physical' | 'E-Resource' | 'Clinical Database';
  databaseUrl?: string;
}

export interface HostelAllocation {
  id: string;
  studentId: string;
  studentName: string;
  gender: 'Female' | 'Male';
  hallName: string;
  roomNumber: string;
  bedSpace: string;
  session: string;
  status: 'Allocated' | 'Checked In' | 'Vacated';
}

export interface AlumniProfile {
  id: string;
  name: string;
  graduationYear: string;
  programmeGraduated: string;
  currentRole: string;
  employerHospital: string;
  country: string;
  licensingStatus: string;
  verifiedTranscript: boolean;
  avatarUrl: string;
  avatarKey?: string;
  quote?: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  department: string;
  message: string;
  createdAt: string;
  status: 'New' | 'Replied';
}

export interface PasswordResetRequest {
  id: string;
  email: string;
  portalRole?: UserRole;
  reason?: string;
  status: 'Pending' | 'Reset Link Sent' | 'Resolved' | 'Dismissed';
  processedBy?: string;
  adminNotes?: string;
  createdAt: string;
  updatedAt?: string;
}

