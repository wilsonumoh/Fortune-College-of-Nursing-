export type UserRole =
  | 'public'
  | 'applicant'
  | 'student'
  | 'clinical_instructor'
  | 'staff'
  | 'admissions_officer'
  | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  title?: string;
  studentId?: string;
  applicantId?: string;
  department?: string;
}

export interface InstitutionSettings {
  name: string;
  motto: string;
  address: string;
  phone: string;
  admissionsEmail: string;
  supportEmail: string;
  officeHours: string;
  emergencyContact: string;
  accreditationText: string;
  foundedYear: string;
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
}

export interface QuickHighlight {
  id: string;
  title: string;
  description: string;
  iconName: string;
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
  featured?: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Campus' | 'Skills Laboratory' | 'Clinical Training' | 'Classrooms' | 'Students' | 'Facilities';
  imageUrl: string;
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
}
