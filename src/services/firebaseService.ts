import { getApp, getApps, initializeApp } from 'firebase/app';
import {
  EmailAuthProvider,
  User as FirebaseUser,
  createUserWithEmailAndPassword,
  getAuth,
  linkWithCredential,
  onAuthStateChanged,
  reauthenticateWithCredential,
  reauthenticateWithPopup,
  reload,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut as firebaseSignOut,
  updatePassword,
  updateProfile,
} from 'firebase/auth';
import {
  Unsubscribe,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';
import {
  BOOTSTRAP_ADMIN_EMAIL,
  OperationType,
  app,
  auth,
  db,
  googleProvider,
  handleFirestoreError,
} from '../lib/firebase';
import {
  AdmissionApplication,
  AlumniProfile,
  ClinicalCompetency,
  ClinicalLogbookEntry,
  ContactMessage,
  CourseRecord,
  DepartmentInfo,
  ExamRecord,
  FacultyMember,
  FinanceInvoice,
  GalleryItem,
  HeroConfig,
  HostelAllocation,
  InstitutionSettings,
  LibraryResource,
  MetricStat,
  NewsEventItem,
  PasswordResetRequest,
  Programme,
  ProgrammeInquiry,
  QuickHighlight,
  SiteCardImages,
  Testimonial,
  User,
  UserRole,
} from '../types';

const STORAGE_KEYS = {
  SETTINGS: 'fcn_settings',
  HERO: 'fcn_hero',
  SITE_IMAGES: 'fcn_site_images',
  HIGHLIGHTS: 'fcn_highlights',
  PROGRAMMES: 'fcn_programmes',
  INQUIRIES: 'fcn_inquiries',
  APPLICATIONS: 'fcn_applications',
  LOGBOOK: 'fcn_logbook',
  COMPETENCIES: 'fcn_competencies',
  METRICS: 'fcn_metrics',
  TESTIMONIALS: 'fcn_testimonials',
  NEWS_EVENTS: 'fcn_news_events',
  GALLERY: 'fcn_gallery',
  SUBSCRIBERS: 'fcn_subscribers',
  CURRENT_USER: 'fcn_current_user',
  USERS: 'fcn_users_directory',
  FACULTY: 'fcn_faculty',
  DEPARTMENTS: 'fcn_departments',
  EXAMS: 'fcn_exams',
  FINANCE: 'fcn_finance',
  LIBRARY: 'fcn_library',
  HOSTELS: 'fcn_hostels',
  ALUMNI: 'fcn_alumni',
  CONTACT_MESSAGES: 'fcn_contact_messages',
  PASSWORD_RESET_REQUESTS: 'fcn_password_reset_requests',
};

const PUBLIC_VISITOR: User = {
  id: 'usr-public',
  name: 'Prospective Visitor',
  email: '',
  role: 'public',
};

const DEFAULT_SETTINGS: InstitutionSettings = {
  name: 'Fortune College of Nursing',
  motto: 'Excellence in Nursing Science, Compassionate Clinical Care',
  address: '#6 Udo Usoro Lane, Efiat Offot, P.M.B. 1012, Uyo. Akwa Ibom State. Nigeria.',
  phone: '+234 803 459 3220',
  whatsappNumber: '+234 803 459 3220',
  logoUrl: '',
  admissionsEmail: 'admissions@fortunecollege.edu.ng',
  supportEmail: 'registrar@fortunecollege.edu.ng',
  officeHours: 'Monday – Friday: 8:00 AM – 5:00 PM (WAT)',
  emergencyContact: 'Campus Clinical Unit: +234 802 399 1012',
  accreditationText:
    'Accredited by the Nursing & Midwifery Council of Nigeria (NMCN) & National Board for Technical Education (NBTE)',
  foundedYear: '1999',
};

const DEFAULT_HERO: HeroConfig = {
  badge: 'Excellence in Nursing Education',
  headline: 'Empowering the Next Generation of Nursing Professionals',
  subheadline:
    'Prepare for an impactful career in healthcare through rigorous academic theory, advanced simulation training, and over 1,200 hours of direct hospital clinical rotations with compassionate mentors.',
  primaryCtaText: 'Apply Now',
  secondaryCtaText: 'Explore Programmes',
  feature1Title: 'Accredited & Recognized Programmes',
  feature1Desc:
    'Academic curricula rigorously designed around national nursing council standards and licensing requirements.',
  feature2Title: 'Modern Skills & Simulation Labs',
  feature2Desc:
    'High-fidelity simulation manikins, realistic ICU/trauma suites, and controlled medication dispensing units.',
  feature3Title: 'Clinical & Career Development',
  feature3Desc:
    'Structured rotations across premier teaching hospitals with 1-on-1 preceptor guidance and NCLEX readiness.',
  heroImage:
    'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=1200',
};

const DEFAULT_SITE_IMAGES: SiteCardImages = {
  heroImage:
    'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=1200',
  whyChooseImage:
    'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&q=80&w=900',
  simulationPreviewImage:
    'https://images.unsplash.com/photo-1581056771107-24ca5f033842?auto=format&fit=crop&q=80&w=1000',
  clinicalIcuLab:
    'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=700&q=80',
  clinicalObstetricsLab:
    'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=700&q=80',
  clinicalTraumaLab:
    'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=700&q=80',
  clinicalFoundationalLab:
    'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=700&q=80',
  campusLifeNightingale:
    'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=700&q=80',
  campusLifeMarySeacole:
    'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=700&q=80',
  campusLifeClaraBarton:
    'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=700&q=80',
  aboutProvostPhoto:
    'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=600&q=80',
  aboutDeanPhoto:
    'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80',
  aboutAffiliationsDirectorPhoto:
    'https://images.unsplash.com/photo-1594824813576-96bca5e3cfa0?auto=format&fit=crop&w=600&q=80',
  aboutResearchDirectorPhoto:
    'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80',
  aboutProvostMessageImage:
    'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=700&q=80',
  tourStop1:
    'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=1000',
  tourStop2:
    'https://images.unsplash.com/photo-1581056771107-24ca5f033842?auto=format&fit=crop&w=1000',
  tourStop3:
    'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1000',
  tourStop4:
    'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1000',
};

const DEFAULT_HIGHLIGHTS: QuickHighlight[] = [
  {
    id: 'hl-1',
    title: 'Clinical Skills Training',
    description:
      'Structured procedural immersion from foundational asepsis to complex emergency resuscitation.',
    iconName: 'Activity',
  },
  {
    id: 'hl-2',
    title: 'Simulation-Based Learning',
    description:
      'Master high-stakes clinical decision making safely on high-fidelity simulation manikins.',
    iconName: 'Cpu',
  },
  {
    id: 'hl-3',
    title: 'Clinical Partnerships',
    description:
      'Direct clinical postings across 18 regional tertiary hospitals and community healthcare centers.',
    iconName: 'Building2',
  },
  {
    id: 'hl-4',
    title: 'Student Mentorship',
    description:
      'Personalized academic advising, preceptor matching, and licensing board preparation support.',
    iconName: 'Users',
  },
];

const DEFAULT_PROGRAMMES: Programme[] = [
  {
    id: 'prog-1',
    slug: 'bachelor-of-nursing-science',
    name: 'Bachelor of Nursing Science (B.N.Sc.)',
    category: 'Undergraduate',
    department: 'Department of Nursing Science',
    duration: '4 Years (Full-time)',
    entryType: 'Direct Entry / High School Diploma',
    qualification: 'Bachelor of Nursing Science & Registered Nurse (RN)',
    clinicalHours: 1400,
    description:
      'A comprehensive four-year collegiate nursing degree that combines profound biomedical sciences, evidence-based nursing care models, community health interventions, and extensive hospital rotations.',
    entryRequirements: [
      'High School Diploma with minimum 3.0 GPA',
      'Minimum credits in Biology, Chemistry, Physics, and Mathematics',
      'Pass in College Entrance Examination or SAT/ACT Equivalent',
      'Satisfactory health screening & criminal background check',
    ],
    curriculumOverview: [
      'Year 1: Human Anatomy & Physiology, Biochemistry, Foundations of Professional Nursing, Medical Terminology',
      'Year 2: Pathophysiology, Pharmacology, Health Assessment & Diagnostic Reasoning, Clinical Skills Lab I',
      'Year 3: Medical-Surgical Nursing, Maternal-Newborn Care, Pediatric Nursing, Mental Health Nursing Rotations',
      'Year 4: Critical Care Nursing, Community & Public Health, Nursing Leadership & Ethics, Capstone Clinical Practicum',
    ],
    learningOutcomes: [
      'Synthesize biological, behavioral, and clinical evidence into individualized patient care plans.',
      'Demonstrate sound clinical judgment in high-acuity medical and surgical environments.',
      'Execute safe pharmacologic administration, IV therapy, and sterile procedural interventions.',
      'Lead multidisciplinary healthcare teams with strong ethical and communicative competencies.',
    ],
    careerPathways: [
      'Hospital Staff Nurse (ICU, ER, Oncology, Med-Surg)',
      'Clinical Nurse Specialist',
      'Public Health Officer',
      'Pathway to Nurse Practitioner (MSN/DNP)',
    ],
    certification: 'RN License Eligibility + University Degree',
    isPopular: true,
    imageUrl:
      'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=600',
  },
  {
    id: 'prog-2',
    slug: 'general-nursing-rn',
    name: 'Registered General Nurse (RN Diploma)',
    category: 'Undergraduate',
    department: 'Department of Clinical Nursing',
    duration: '3 Years (Full-time)',
    entryType: 'Secondary School Certificate',
    qualification: 'Registered Nurse (RN) Professional Diploma',
    clinicalHours: 1200,
    description:
      'An intensive, practice-centered professional diploma program focused on delivering exceptional bedside patient care, clinical vigilance, and hospital team collaboration.',
    entryRequirements: [
      'Credit passes in English Language, Biology, Chemistry, Physics, and Mathematics',
      'Aptitude test score of 65% or above',
      'Panel interview and health fitness assessment',
    ],
    curriculumOverview: [
      'Year 1: General Nursing Foundations, Nutrition, Microbiology, Ward Attachment I',
      'Year 2: Medical-Surgical Nursing I & II, Maternal Care, Surgical Theater Posting',
      'Year 3: Emergency Nursing, Clinical Logbook Completion, Council Licensing Mock Exams',
    ],
    learningOutcomes: [
      'Master essential clinical procedures and acute bedside monitoring.',
      'Apply infection prevention and patient safety protocols reliably.',
      'Provide compassionate, culturally competent patient and family education.',
    ],
    careerPathways: [
      'Staff Nurse in Inpatient Facilities',
      'Outpatient Clinic Nurse',
      'Occupational Health Nurse',
    ],
    certification: 'Registered Nurse (RN) Board Certified',
    isPopular: true,
    imageUrl:
      'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=600',
  },
  {
    id: 'prog-3',
    slug: 'post-basic-perioperative-nursing',
    name: 'Post-Basic Perioperative Nursing',
    category: 'Post-Basic',
    department: 'Department of Specialized Nursing',
    duration: '12 Months (Specialist Track)',
    entryType: 'Registered Nurse (RN) with 1+ yr experience',
    qualification: 'Certified Perioperative Nurse Specialist',
    clinicalHours: 800,
    description:
      'Specialized advanced training for certified nurses aiming to excel in sterile surgical theater management, scrub nursing, circulating nursing, and intraoperative patient safety.',
    entryRequirements: [
      'Current Registered Nurse (RN) License in good standing',
      'Minimum of one year post-qualification clinical bedside experience',
      'Hospital institutional endorsement or clinical letter of recommendation',
    ],
    curriculumOverview: [
      'Surgical Microbiology, Sterilization & Aseptic Techniques',
      'Anesthesia Principles & Post-Anesthesia Care Unit (PACU)',
      'General, Orthopedic, Cardiothoracic, and Laparoscopic Surgical Techniques',
      'Surgical Safety Checklist and Emergency Theater Protocols',
    ],
    learningOutcomes: [
      'Anticipate surgeon requirements with rapid surgical instrumentation precision.',
      'Maintain strict sterile field maintenance in major and minor operations.',
      'Manage intraoperative crises and post-anesthesia transitions seamlessly.',
    ],
    careerPathways: ['Operating Room Scrub Nurse', 'Surgical Suite Manager', 'PACU Specialist Nurse'],
    certification: 'Board Certified Perioperative Nurse (CPN)',
    isPopular: false,
    imageUrl:
      'https://images.unsplash.com/photo-1551190822-a9333d879b1f?auto=format&fit=crop&q=80&w=600',
  },
  {
    id: 'prog-4',
    slug: 'post-basic-midwifery',
    name: 'Certified Midwifery Specialist',
    category: 'Midwifery',
    department: 'Department of Maternal & Child Health',
    duration: '18 Months',
    entryType: 'Registered Nurse (RN) or Direct Entry',
    qualification: 'Registered Midwife (RM) License',
    clinicalHours: 950,
    description:
      'Dedicated program preparing healthcare professionals for safe antenatal assessment, labor management, normal deliveries, postpartum care, and neonatology.',
    entryRequirements: [
      'Current RN license or secondary credits for Direct Midwifery',
      'Valid CPR / Basic Life Support certification',
      'Structured interview on maternal care ethics',
    ],
    curriculumOverview: [
      'Maternal Physiology and Antenatal Fetal Monitoring',
      'Labor Stages, Delivery Management & Obstetric Emergencies',
      'Neonatal Resuscitation & Newborn Intensive Care Essentials',
      'Community Reproductive Health and Postnatal Home Visits',
    ],
    learningOutcomes: [
      'Conduct safe spontaneous vaginal deliveries with clinical mastery.',
      'Detect early maternal and fetal complications and initiate emergency triage.',
      'Empower mothers through evidence-based lactation and postnatal counseling.',
    ],
    careerPathways: ['Maternity Ward Sister', 'Labor & Delivery Nurse', 'Community Midwife Leader'],
    certification: 'Registered Midwife (RM)',
    isPopular: false,
    imageUrl:
      'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=600',
  },
  {
    id: 'prog-5',
    slug: 'intensive-critical-care-nursing',
    name: 'Post-Basic Intensive & Critical Care Nursing',
    category: 'Advanced Practice',
    department: 'Department of Critical Care & Emergency',
    duration: '12 Months',
    entryType: 'Registered Nurse (RN) with acute care background',
    qualification: 'Certified Critical Care Nurse (CCRN)',
    clinicalHours: 750,
    description:
      'Rigorous training in hemodynamic monitoring, mechanical ventilation management, vasoactive titration, and advanced life support for critically ill patients.',
    entryRequirements: [
      'Active RN license with minimum 18 months clinical experience in acute ward',
      'Recommendation from Chief Nursing Officer or Head of Department',
    ],
    curriculumOverview: [
      'Advanced Hemodynamics, Arterial Lines & Cardiac Output',
      'Invasive & Non-invasive Mechanical Ventilation Strategies',
      'Multi-Organ Dysfunction Syndrome (MODS) & Sepsis Bundles',
      'Continuous Renal Replacement Therapy (CRRT) Fundamentals',
    ],
    learningOutcomes: [
      'Safely manage multi-line central venous infusions and inotropic medications.',
      'Interpret complex arrhythmias, arterial blood gases, and ventilator graphics.',
      'Formulate rapid resuscitation plans alongside critical care intensivists.',
    ],
    careerPathways: [
      'Intensive Care Unit (ICU) Nurse',
      'Cardiovascular ICU Specialist',
      'Critical Care Flight Nurse',
    ],
    certification: 'CCRN Professional Credential',
    isPopular: false,
    imageUrl:
      'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=600',
  },
];

const DEFAULT_METRICS: MetricStat[] = [
  {
    id: 'm-1',
    value: '25+',
    label: 'Years of Excellence',
    sublabel: 'Dedicated to nursing education since 1999',
    iconName: 'Award',
  },
  {
    id: 'm-2',
    value: '50+',
    label: 'Expert Educators',
    sublabel: 'Doctoral & Master-prepared clinical nurse educators',
    iconName: 'GraduationCap',
  },
  {
    id: 'm-3',
    value: '15K+',
    label: 'Alumni Worldwide',
    sublabel: 'Practicing across world-class healthcare networks',
    iconName: 'Users',
  },
  {
    id: 'm-4',
    value: '98%',
    label: 'Licensing Pass Rate',
    sublabel: 'First-time NCLEX / Council board examination success',
    iconName: 'CheckCircle2',
  },
];

const DEFAULT_TESTIMONIALS: Testimonial[] = [
  {
    id: 't-1',
    name: 'Nurse Chinelo Okafor',
    programme: 'B.N.Sc. Nursing Science',
    graduationYear: 'Class of 2022',
    currentRole: 'Senior Pediatric ICU Specialist',
    facility: 'University Teaching Hospital',
    quote:
      'The simulation suites at Fortune prepared me for real emergencies. On my very first week as an ICU nurse, I recognized pediatric septic shock early and instituted the protocol we practiced repeatedly in the simulation lab. Fortune gives you real clinical confidence.',
    avatarUrl:
      'https://images.unsplash.com/photo-1594824813589-3221b6d17b48?auto=format&fit=crop&q=80&w=400',
    isDemoData: true,
  },
  {
    id: 't-2',
    name: 'Nurse Marcus Vance',
    programme: 'Post-Basic Perioperative Nursing',
    graduationYear: 'Class of 2021',
    currentRole: 'Lead Operating Theater Sister',
    facility: 'St. Jude Heart & Vascular Center',
    quote:
      'Fortune College of Nursing holds its students to the highest standard of aseptic technique and surgical discipline. The preceptors treat you as a colleague while guiding your hand through advanced procedures. I was hired before graduation.',
    avatarUrl:
      'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=400',
    isDemoData: true,
  },
  {
    id: 't-3',
    name: 'Nurse Amina Bello',
    programme: 'Certified Midwifery Specialist',
    graduationYear: 'Class of 2023',
    currentRole: 'Clinical Midwife Supervisor',
    facility: 'Metropolitan Maternity Center',
    quote:
      'From gentle antenatal palpations to high-pressure neonatal resuscitation, our instructors instilled in us both scientific rigor and empathetic bedside manners. The clinical postings gave me direct exposure to over 100 safe deliveries.',
    avatarUrl:
      'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400',
    isDemoData: true,
  },
];

const DEFAULT_NEWS_EVENTS: NewsEventItem[] = [
  {
    id: 'ne-1',
    type: 'announcement',
    title: 'Admissions Open for 2026/2027 Academic Session',
    date: 'Oct 15, 2026',
    category: 'Admissions',
    summary:
      'Applications are officially open for B.N.Sc., RN Diploma, and Specialized Post-Basic tracks. Early screening begins next month.',
    content:
      'Fortune College of Nursing invites applications from qualified candidates for the upcoming academic session. Candidates are advised to review the entry prerequisites, complete the online application, and submit verified credentials through the applicant portal before the priority deadline.',
    imageUrl:
      'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=600',
    featured: true,
  },
  {
    id: 'ne-2',
    type: 'news',
    title: 'Commissioning of New High-Fidelity Simulation Suite',
    date: 'Sep 24, 2026',
    category: 'Facilities',
    summary:
      'College unveils state-of-the-art maternal-fetal and pediatric simulation manikins equipped with real-time biometric telemetry.',
    content:
      'The Provost, alongside the Board of Trustees, formally commissioned our expanded Phase-II Clinical Simulation Center. The facility houses computerized patient simulators capable of mimicking cardiac arrest, obstetric hemorrhage, and anaphylaxis, empowering students to hone critical intervention skills.',
    imageUrl:
      'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=600',
    featured: true,
  },
  {
    id: 'ne-3',
    type: 'event',
    title: 'Annual Nursing Research & Evidence-Based Practice Colloquium',
    date: 'Nov 12, 2026',
    category: 'Academic Conference',
    summary:
      'Leading nursing scholars, clinical researchers, and student researchers gather to present clinical findings on patient safety and nurse retention.',
    content:
      'Keynote addresses will be delivered by visiting professors from international health institutes. Student capstone presentations will be judged for the Dean’s Innovation Award.',
    location: 'Auditorium Complex & Virtual Live Stream',
    time: '9:00 AM – 4:00 PM',
    imageUrl:
      'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=600',
    featured: false,
  },
];

const DEFAULT_GALLERY: GalleryItem[] = [
  {
    id: 'g-1',
    title: 'Clinical Skills & Anatomy Laboratory',
    category: 'Skills Laboratory',
    imageUrl:
      'https://images.unsplash.com/photo-1581056771107-24ca5f033842?auto=format&fit=crop&q=80&w=800',
    caption:
      'Students practicing sterile IV cannulation and aseptic wound dressing under instructor supervision.',
  },
  {
    id: 'g-2',
    title: 'High-Fidelity ICU Simulation Suite',
    category: 'Skills Laboratory',
    imageUrl:
      'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=800',
    caption:
      'Advanced computerized simulation manikins for acute resuscitation and airway management drills.',
  },
  {
    id: 'g-3',
    title: 'Hospital Clinical Rotation Ward Rounds',
    category: 'Clinical Training',
    imageUrl:
      'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800',
    caption:
      'Senior nursing students conducting morning medication rounds and vitals assessment in the pediatric ward.',
  },
  {
    id: 'g-4',
    title: 'College Main Campus & Healthcare Quadrangle',
    category: 'Campus',
    imageUrl:
      'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&q=80&w=800',
    caption: 'Lush collegiate grounds featuring lecture halls, clinical labs, and student study gardens.',
  },
  {
    id: 'g-5',
    title: 'Nursing Students Collaborative Learning Hub',
    category: 'Students',
    imageUrl:
      'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=800',
    caption:
      'Undergraduate peers reviewing nursing care plans and NCLEX practice cases in the digital library.',
  },
  {
    id: 'g-6',
    title: 'Maternal & Neonatal Training Suite',
    category: 'Facilities',
    imageUrl:
      'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=800',
    caption:
      'Comprehensive delivery tables, infant warmers, and fetal monitors for simulated labor management.',
  },
];

const DEFAULT_LOGBOOK_ENTRIES: ClinicalLogbookEntry[] = [
  {
    id: 'log-1',
    studentId: 'FCN-2024-089',
    studentName: 'Sarah Jenkins',
    clinicalSite: 'Metropolitan General Hospital',
    wardUnit: 'Medical-Surgical Ward 4B',
    date: '2026-09-27',
    hoursSpent: 8,
    procedurePerformed: 'Peripheral IV Insertion & Blood Glucose Monitoring',
    patientCategory: 'Adult',
    reflections:
      'Successfully placed an 18-gauge cannula on a dehydrated adult diabetic patient after gentle warming of the vein. Observed strict aseptic field.',
    supervisorName: 'Dr. Linda Morris, RN MSN',
    verificationStatus: 'Verified',
    instructorFeedback: 'Excellent technique and patient reassurance demonstrated.',
  },
  {
    id: 'log-2',
    studentId: 'FCN-2024-089',
    studentName: 'Sarah Jenkins',
    clinicalSite: 'Children Specialized Hospital',
    wardUnit: 'Pediatric Acute Care',
    date: '2026-09-28',
    hoursSpent: 7.5,
    procedurePerformed: 'Pediatric Nebulization & Auscultation of Lung Sounds',
    patientCategory: 'Pediatric',
    reflections:
      'Administered Salbutamol nebulizer therapy to a 6-year-old with acute asthma flare-up. Monitored SpO2 before and after (improved from 91% to 98%).',
    supervisorName: 'Dr. Linda Morris, RN MSN',
    verificationStatus: 'Pending Review',
  },
];

const DEFAULT_COMPETENCIES: ClinicalCompetency[] = [
  {
    id: 'comp-1',
    code: 'CLN-101',
    title: 'Peripheral Intravenous Cannulation (Aseptic)',
    category: 'Fundamentals',
    requiredCount: 20,
    completedCount: 18,
    status: 'In Progress',
  },
  {
    id: 'comp-2',
    code: 'CLN-102',
    title: 'Indwelling Urinary Catheterization',
    category: 'Fundamentals',
    requiredCount: 15,
    completedCount: 15,
    status: 'Competent',
    verifiedDate: '2026-09-18',
    verifiedBy: 'Dr. Linda Morris, RN MSN',
  },
  {
    id: 'comp-3',
    code: 'CLN-201',
    title: 'Subcutaneous & Intramuscular Pharmacotherapy',
    category: 'Pharmacology',
    requiredCount: 30,
    completedCount: 30,
    status: 'Competent',
    verifiedDate: '2026-09-22',
    verifiedBy: 'Dr. Linda Morris, RN MSN',
  },
  {
    id: 'comp-4',
    code: 'CLN-301',
    title: 'Basic & Advanced Cardiac Life Support (Simulated)',
    category: 'Critical Care',
    requiredCount: 10,
    completedCount: 8,
    status: 'In Progress',
  },
  {
    id: 'comp-5',
    code: 'CLN-401',
    title: 'Labor Fetal Monitoring & Partograph Documentation',
    category: 'Maternal Health',
    requiredCount: 12,
    completedCount: 12,
    status: 'Competent',
    verifiedDate: '2026-09-25',
    verifiedBy: 'Matron Patricia Eke',
  },
];

const DEFAULT_USERS: User[] = [
  {
    id: 'usr-student',
    name: 'Sarah Jenkins',
    email: 'student@fortunecollege.edu.ng',
    role: 'student',
    studentId: 'FCN-2024-089',
    department: 'Department of Nursing Science',
    title: 'Year 3 B.N.Sc. Nursing Student',
    status: 'Active',
    avatar:
      'https://images.unsplash.com/photo-1594824813589-3221b6d17b48?auto=format&fit=crop&q=80&w=200',
  },
  {
    id: 'usr-applicant',
    name: 'David Adebayo',
    email: 'applicant@fortunecollege.edu.ng',
    role: 'applicant',
    applicantId: 'APP-2026-1044',
    title: 'Prospective Nursing Applicant (B.N.Sc.)',
    status: 'Active',
    avatar:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
  },
  {
    id: 'usr-instructor',
    name: 'Dr. Linda Morris, RN MSN',
    email: 'clinical@fortunecollege.edu.ng',
    role: 'clinical_instructor',
    department: 'Department of Clinical Education',
    title: 'Lead Clinical Preceptor & Simulation Coordinator',
    status: 'Active',
    avatar:
      'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=200',
  },
  {
    id: 'usr-lecturer',
    name: 'Dr. Samuel Thorne, Ph.D. RN',
    email: 'lecturer@fortunecollege.edu.ng',
    role: 'lecturer',
    department: 'Department of Nursing Science',
    title: 'Associate Professor & Lead Lecturer in Critical Care',
    specialization: 'Medical-Surgical Nursing & Pharmacology',
    status: 'Active',
    avatar:
      'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=200',
  },
  {
    id: 'usr-admissions',
    name: 'Mrs. Beatrice Lawson, M.Ed.',
    email: 'admissions@fortunecollege.edu.ng',
    role: 'admissions_officer',
    department: 'Admissions & Student Recruitment',
    title: 'Chief Admissions Officer & Credential Evaluator',
    status: 'Active',
    avatar:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200',
  },
  {
    id: 'usr-exams',
    name: 'Dr. Kingsley Obi, Ph.D.',
    email: 'exams@fortunecollege.edu.ng',
    role: 'examination_officer',
    department: 'Examination & Academic Records',
    title: 'Director of Examination Records & CGPA Audit',
    status: 'Active',
    avatar:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
  },
  {
    id: 'usr-finance',
    name: 'Mr. Rowland Mensah, FCA',
    email: 'bursar@fortunecollege.edu.ng',
    role: 'finance_officer',
    department: 'Bursary & Financial Services',
    title: 'College Bursar & Director of Finance',
    status: 'Active',
    avatar:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
  },
  {
    id: 'usr-librarian',
    name: 'Mrs. Deborah Adeyemi, MLS',
    email: 'librarian@fortunecollege.edu.ng',
    role: 'librarian',
    department: 'Health Sciences Library & Information',
    title: 'Head Health Sciences Librarian',
    status: 'Active',
    avatar:
      'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=200',
  },
  {
    id: 'usr-student-affairs',
    name: 'Dr. Tunde Bakare, RN FWACN',
    email: 'affairs@fortunecollege.edu.ng',
    role: 'student_affairs',
    department: 'Student Affairs & Campus Life',
    title: 'Dean of Student Affairs & Housing Director',
    status: 'Active',
    avatar:
      'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=200',
  },
  {
    id: 'usr-parent',
    name: 'Chief & Mrs. Richard Jenkins',
    email: 'parent@fortunecollege.edu.ng',
    role: 'parent',
    title: 'Parent/Guardian of Sarah Jenkins (Year 3)',
    status: 'Active',
    avatar:
      'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200',
  },
  {
    id: 'usr-alumni',
    name: 'Nurse Chinelo Okafor, RN B.N.Sc.',
    email: 'alumni@fortunecollege.edu.ng',
    role: 'alumni',
    department: 'Class of 2022 Alumni Association',
    title: 'Senior Pediatric ICU Specialist & Alumna',
    status: 'Active',
    avatar:
      'https://images.unsplash.com/photo-1594824813589-3221b6d17b48?auto=format&fit=crop&q=80&w=200',
  },
  {
    id: 'usr-admin',
    name: 'Prof. Arthur Vance, Ph.D. RN',
    email: 'admin@fortunecollege.edu.ng',
    role: 'admin',
    department: 'Office of the College Provost',
    title: 'College Provost & Chief Academic Officer',
    status: 'Active',
    avatar:
      'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=200',
  },
];

const DEFAULT_DEPARTMENTS: DepartmentInfo[] = [
  {
    id: 'dept-1',
    name: 'Department of Nursing Science',
    code: 'DNS',
    hodName: 'Prof. Arthur Vance, Ph.D. RN',
    hodTitle: 'Professor & Dean of Nursing Science',
    description:
      'Foundational nursing curricula, pathophysiology, clinical therapeutics, leadership ethics, and biomedical sciences.',
    programmesOffered: ['Bachelor of Nursing Science (B.N.Sc.)', 'General Nursing (RN Diploma)'],
    laboratories: ['Human Anatomy Laboratory', 'Fundamentals Skills Lab', 'Biochemistry Research Lab'],
    facultyCount: 16,
    studentCount: 380,
  },
  {
    id: 'dept-2',
    name: 'Department of Maternal & Child Health',
    code: 'DMCH',
    hodName: 'Dr. Amina Bello, RM FWACN',
    hodTitle: 'Associate Professor & HOD Maternal Health',
    description:
      'Specialized education in obstetrics, antenatal assessment, labor management, neonatology, and pediatric critical care.',
    programmesOffered: ['Certified Midwifery Specialist (RM)', 'Pediatric Nursing Certificate'],
    laboratories: ['Maternal-Fetal Simulation Suite', 'Neonatal Intensive Care Training Lab'],
    facultyCount: 12,
    studentCount: 220,
  },
  {
    id: 'dept-3',
    name: 'Department of Specialized & Surgical Nursing',
    code: 'DSSN',
    hodName: 'Dr. Samuel Thorne, Ph.D. RN',
    hodTitle: 'Senior Lecturer & Coordinator Surgical Sciences',
    description:
      'Post-basic perioperative techniques, sterile scrub nursing, anesthesia assistance, and recovery room care.',
    programmesOffered: [
      'Post-Basic Perioperative Nursing (CPN)',
      'Surgical Instrument Technology',
    ],
    laboratories: [
      'Simulated Operating Theater',
      'PACU Recovery Bay',
      'Sterilization & Autoclave Unit',
    ],
    facultyCount: 10,
    studentCount: 140,
  },
  {
    id: 'dept-4',
    name: 'Department of Critical Care & Emergency',
    code: 'DCCE',
    hodName: 'Dr. Linda Morris, RN MSN',
    hodTitle: 'Clinical Associate Professor & Preceptor Director',
    description:
      'High-acuity emergency triage, cardiovascular hemodynamic monitoring, mechanical ventilation, and trauma nursing.',
    programmesOffered: [
      'Post-Basic Intensive & Critical Care Nursing (CCRN)',
      'Emergency Trauma Practicum',
    ],
    laboratories: ['ICU High-Fidelity Telemetry Suite', 'Mobile Trauma Dispatch Simulator'],
    facultyCount: 14,
    studentCount: 190,
  },
];

const DEFAULT_FACULTY: FacultyMember[] = [
  {
    id: 'fac-1',
    name: 'Prof. Arthur Vance, Ph.D. RN',
    designation: 'College Provost & Professor of Nursing Education',
    department: 'Department of Nursing Science',
    qualifications: 'B.Sc. (Nursing), M.Sc. (Ed.), Ph.D. (Health Sciences), RN, RM, FWACN',
    specialization: 'Nursing Pedagogy, Curriculum Architecture & Health Policy',
    email: 'provost@fortunecollege.edu',
    office: 'Senate Building, Suite 301',
    avatarUrl:
      'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=400',
    bio: 'Over 28 years of collegiate leadership in nursing sciences, former national licensing board examiner, and published author in clinical competency evaluation.',
    clinicalAffiliation: 'Metropolitan University Teaching Hospital',
    coursesTaught: ['NUR 401: Leadership & Nursing Ethics', 'NUR 420: Healthcare Policy & Governance'],
  },
  {
    id: 'fac-2',
    name: 'Dr. Linda Morris, RN MSN',
    designation: 'Lead Clinical Preceptor & Associate Professor',
    department: 'Department of Critical Care & Emergency',
    qualifications:
      'B.N.Sc., MSN (Critical Care), CCRN, Certified Healthcare Simulation Educator (CHSE)',
    specialization: 'Invasive Hemodynamics, Mechanical Ventilation & Simulation Training',
    email: 'l.morris@fortunecollege.edu',
    office: 'Simulation Center, Office 104',
    avatarUrl:
      'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400',
    bio: 'Pioneered the college high-fidelity biometric telemetry simulation program. Acts as clinical supervisor for regional hospital emergency units.',
    clinicalAffiliation: 'St. Jude Heart & Vascular Center',
    coursesTaught: ['NUR 301: Med-Surg Clinical Practicum II', 'NUR 318: Critical Care Essentials'],
  },
  {
    id: 'fac-3',
    name: 'Dr. Samuel Thorne, Ph.D. RN',
    designation: 'Associate Professor & Surgical Theater Lead',
    department: 'Department of Specialized & Surgical Nursing',
    qualifications: 'B.Sc. (Nursing), M.Sc. (Surgical Sciences), Ph.D., CPN',
    specialization: 'Perioperative Nursing, Surgical Asepsis & Laser Safety',
    email: 's.thorne@fortunecollege.edu',
    office: 'Science Complex, Room 215',
    avatarUrl:
      'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=400',
    bio: 'Served as Chief Operating Room Nurse across 3 tertiary facilities before joining Fortune faculty to establish our Post-Basic Theater programme.',
    clinicalAffiliation: 'Children Specialized Teaching Hospital',
    coursesTaught: [
      'NUR 305: Clinical Pharmacology & Dosages',
      'NUR 410: Operating Theater Principles',
    ],
  },
  {
    id: 'fac-4',
    name: 'Dr. Amina Bello, RM FWACN',
    designation: 'Senior Lecturer & Head of Maternal Health',
    department: 'Department of Maternal & Child Health',
    qualifications: 'B.N.Sc., M.Sc. (Maternal & Child Health), RM, FWACN',
    specialization: 'Obstetric Emergencies, High-Risk Labor & Neonatal Resuscitation',
    email: 'a.bello@fortunecollege.edu',
    office: 'Maternal Wing, Suite 108',
    avatarUrl:
      'https://images.unsplash.com/photo-1594824813589-3221b6d17b48?auto=format&fit=crop&q=80&w=400',
    bio: 'Dedicated advocate for respectful maternal care and reduction of perinatal mortality, mentoring over 500 certified midwives.',
    clinicalAffiliation: 'Metropolitan Maternity Center',
    coursesTaught: [
      'NUR 308: Pediatric & Neonatal Nursing',
      'NUR 312: Maternal-Child Clinical Rotations',
    ],
  },
];

const DEFAULT_EXAMS: ExamRecord[] = [
  {
    id: 'ex-101',
    studentId: 'FCN-2024-089',
    studentName: 'Sarah Jenkins',
    courseCode: 'NUR 301',
    courseTitle: 'Medical-Surgical Nursing Practicum II',
    continuousAssessment: 27,
    examScore: 61,
    totalScore: 88,
    grade: 'A',
    gradePoint: 4.0,
    semester: 'First Semester',
    status: 'Senate Approved',
  },
  {
    id: 'ex-102',
    studentId: 'FCN-2024-089',
    studentName: 'Sarah Jenkins',
    courseCode: 'NUR 305',
    courseTitle: 'Clinical Pharmacology & Dosage Calculation',
    continuousAssessment: 26,
    examScore: 58,
    totalScore: 84,
    grade: 'B+',
    gradePoint: 3.5,
    semester: 'First Semester',
    status: 'Senate Approved',
  },
  {
    id: 'ex-103',
    studentId: 'FCN-2024-089',
    studentName: 'Sarah Jenkins',
    courseCode: 'NUR 308',
    courseTitle: 'Pediatric & Neonatal Nursing Care',
    continuousAssessment: 28,
    examScore: 64,
    totalScore: 92,
    grade: 'A',
    gradePoint: 4.0,
    semester: 'Second Semester',
    status: 'Moderated',
  },
  {
    id: 'ex-104',
    studentId: 'FCN-2024-092',
    studentName: 'Emeka Nwosu',
    courseCode: 'NUR 301',
    courseTitle: 'Medical-Surgical Nursing Practicum II',
    continuousAssessment: 24,
    examScore: 55,
    totalScore: 79,
    grade: 'B',
    gradePoint: 3.0,
    semester: 'First Semester',
    status: 'Senate Approved',
  },
];

const DEFAULT_INVOICES: FinanceInvoice[] = [
  {
    id: 'INV-2026-001',
    studentId: 'FCN-2024-089',
    studentName: 'Sarah Jenkins',
    session: '2026/2027 Academic Session',
    semester: 'First Semester',
    feeType: 'Tuition',
    amountDue: 2400,
    amountPaid: 2400,
    dueDate: '2026-09-15',
    status: 'Paid',
    receiptNumber: 'RCP-FCN-99201',
    paidAt: '2026-09-02',
  },
  {
    id: 'INV-2026-002',
    studentId: 'FCN-2024-089',
    studentName: 'Sarah Jenkins',
    session: '2026/2027 Academic Session',
    semester: 'First Semester',
    feeType: 'Clinical Lab Levy',
    amountDue: 650,
    amountPaid: 650,
    dueDate: '2026-09-20',
    status: 'Paid',
    receiptNumber: 'RCP-FCN-99202',
    paidAt: '2026-09-02',
  },
  {
    id: 'INV-2026-003',
    studentId: 'FCN-2024-089',
    studentName: 'Sarah Jenkins',
    session: '2026/2027 Academic Session',
    semester: 'Second Semester',
    feeType: 'Tuition',
    amountDue: 2400,
    amountPaid: 0,
    dueDate: '2027-01-20',
    status: 'Pending',
  },
  {
    id: 'INV-2026-004',
    studentId: 'APP-2026-1044',
    studentName: 'David Adebayo',
    session: '2026/2027 Academic Session',
    semester: 'Admission',
    feeType: 'Matriculation',
    amountDue: 500,
    amountPaid: 500,
    dueDate: '2026-10-01',
    status: 'Paid',
    receiptNumber: 'RCP-FCN-99411',
    paidAt: '2026-09-26',
  },
];

const DEFAULT_LIBRARY_RESOURCES: LibraryResource[] = [
  {
    id: 'lib-1',
    title: 'Brunner & Suddarth’s Textbook of Medical-Surgical Nursing (15th Ed.)',
    authors: 'Janice L. Hinkle, Kerry H. Cheever',
    category: 'Nursing Sciences',
    isbn: '978-1975161057',
    shelfLocation: 'Section B, Row 4, Shelf 2',
    totalCopies: 25,
    availableCopies: 19,
    accessType: 'Physical',
  },
  {
    id: 'lib-2',
    title: 'Pharmacology and the Nursing Process (10th Ed.)',
    authors: 'Linda Lane Lilley, Shelly Rainforth Collins',
    category: 'Pharmacology',
    isbn: '978-0323827973',
    shelfLocation: 'Section P, Row 2, Shelf 1',
    totalCopies: 18,
    availableCopies: 12,
    accessType: 'Physical',
  },
  {
    id: 'lib-3',
    title: 'CINAHL Complete & UpToDate Clinical Evidence Database',
    authors: 'EBSCO Health & Wolters Kluwer',
    category: 'E-Journal',
    isbn: 'ONLINE-EBSCO-FCN',
    shelfLocation: 'Digital Terminals & Remote EZProxy',
    totalCopies: 500,
    availableCopies: 500,
    accessType: 'Clinical Database',
    databaseUrl: 'https://uptodate.com',
  },
  {
    id: 'lib-4',
    title: 'Myles Textbook for Midwives (17th Ed.)',
    authors: 'Jayne E. Marshall, Maureen D. Raynor',
    category: 'Obstetrics',
    isbn: '978-0702076466',
    shelfLocation: 'Section M, Row 3, Shelf 4',
    totalCopies: 15,
    availableCopies: 8,
    accessType: 'Physical',
  },
];

const DEFAULT_HOSTEL_ALLOCATIONS: HostelAllocation[] = [
  {
    id: 'hst-1',
    studentId: 'FCN-2024-089',
    studentName: 'Sarah Jenkins',
    gender: 'Female',
    hallName: 'Florence Nightingale Hall (Block A)',
    roomNumber: 'A-204',
    bedSpace: 'Bed 2 (Window Side)',
    session: '2026/2027 Academic Session',
    status: 'Checked In',
  },
  {
    id: 'hst-2',
    studentId: 'FCN-2024-092',
    studentName: 'Emeka Nwosu',
    gender: 'Male',
    hallName: 'Mary Seacole Hall (Block C)',
    roomNumber: 'C-108',
    bedSpace: 'Bed 1',
    session: '2026/2027 Academic Session',
    status: 'Checked In',
  },
];

const DEFAULT_ALUMNI_PROFILES: AlumniProfile[] = [
  {
    id: 'alm-1',
    name: 'Nurse Chinelo Okafor, RN B.N.Sc.',
    graduationYear: '2022',
    programmeGraduated: 'Bachelor of Nursing Science (B.N.Sc.)',
    currentRole: 'Senior Pediatric ICU Specialist',
    employerHospital: 'University Teaching Hospital',
    country: 'United Kingdom / Nigeria',
    licensingStatus: 'NMC UK & NMCN Licensed',
    verifiedTranscript: true,
    avatarUrl:
      'https://images.unsplash.com/photo-1594824813589-3221b6d17b48?auto=format&fit=crop&q=80&w=400',
    quote:
      'Fortune College gave me the procedural precision and critical assessment habits that made international licensing a breeze.',
  },
  {
    id: 'alm-2',
    name: 'Nurse Marcus Vance, RN CPN',
    graduationYear: '2021',
    programmeGraduated: 'Post-Basic Perioperative Nursing',
    currentRole: 'Lead Operating Theater Sister',
    employerHospital: 'St. Jude Heart & Vascular Center',
    country: 'United States',
    licensingStatus: 'NCLEX-RN & Certified Perioperative Nurse',
    verifiedTranscript: true,
    avatarUrl:
      'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=400',
    quote:
      'The surgical theater simulation suites at Fortune mirror real high-acuity suites down to the microscopic instrumentation.',
  },
  {
    id: 'alm-3',
    name: 'Nurse Amina Bello, RM FWACN',
    graduationYear: '2020',
    programmeGraduated: 'Certified Midwifery Specialist',
    currentRole: 'Clinical Midwife Supervisor',
    employerHospital: 'Metropolitan Maternity Center',
    country: 'Nigeria',
    licensingStatus: 'Fellow West African College of Nursing',
    verifiedTranscript: true,
    avatarUrl:
      'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400',
    quote: 'My preceptors demonstrated empathy and scientific vigilance in equal measure.',
  },
];

const DEFAULT_INQUIRIES: ProgrammeInquiry[] = [
  {
    id: 'inq-101',
    fullName: 'Grace Morgan',
    email: 'grace.m@example.com',
    phone: '+1 (555) 392-1084',
    programmeId: 'prog-1',
    programmeName: 'Bachelor of Nursing Science (B.N.Sc.)',
    entryType: 'Direct Entry / High School Diploma',
    academicSession: '2026/2027 Fall',
    message:
      'Interested in clinical lab facilities and transfer credits from biological sciences.',
    createdAt: '2026-09-28 10:15 AM',
    status: 'New',
  },
  {
    id: 'inq-102',
    fullName: 'Michael Sterling',
    email: 'm.sterling@healthmail.net',
    phone: '+1 (555) 441-9230',
    programmeId: 'prog-3',
    programmeName: 'Post-Basic Perioperative Nursing',
    entryType: 'Registered Nurse (RN) with 1+ yr experience',
    academicSession: '2026/2027 Fall',
    message:
      'Currently an ER nurse seeking theater specialization. When does screening occur?',
    createdAt: '2026-09-29 08:30 AM',
    status: 'Contacted',
    notes: 'Called candidate, sent prospectus and theater rotation schedule.',
  },
];

const DEFAULT_APPLICATIONS: AdmissionApplication[] = [
  {
    id: 'APP-2026-1044',
    applicantId: 'usr-applicant',
    applicantName: 'David Adebayo',
    email: 'david.adebayo@gmail.com',
    phone: '+1 (555) 782-9901',
    programmeId: 'prog-1',
    programmeName: 'Bachelor of Nursing Science (B.N.Sc.)',
    entryType: 'Direct Entry',
    status: 'Under Screening',
    submissionDate: '2026-09-25',
    educationHistory: [
      {
        institution: 'St. Patrick High School',
        qualification: 'High School Diploma (GPA 3.8)',
        yearCompleted: '2025',
      },
    ],
    uploadedDocuments: [
      {
        name: 'Official_HighSchool_Transcript.pdf',
        type: 'Transcript',
        uploadedAt: '2026-09-25',
        status: 'Verified',
      },
      {
        name: 'Immunization_Health_Record.pdf',
        type: 'Medical Report',
        uploadedAt: '2026-09-25',
        status: 'Verified',
      },
      {
        name: 'Personal_Statement_Nursing_Vocation.pdf',
        type: 'Essay',
        uploadedAt: '2026-09-25',
        status: 'Pending',
      },
    ],
    interviewDate: '2026-10-08 10:00 AM (Room 204 / Virtual)',
    admissionRemarks: 'Strong science profile; scheduled for oral aptitude screening.',
  },
];

const DEFAULT_CONTACT_MESSAGES: ContactMessage[] = [
  {
    id: 'msg-1',
    name: 'Dr. Patricia Ward',
    email: 'p.ward@stmarys-hospital.org',
    phone: '+1 (555) 723-9901',
    subject: 'Clinical Placement Partnership Request',
    department: 'Clinical Training Office',
    message:
      'St. Mary’s General would like to expand student nursing rotations into our newly commissioned cardiac step-down unit.',
    createdAt: '2026-09-29 11:40 AM',
    status: 'New',
  },
  {
    id: 'msg-2',
    name: 'Ibrahim Danjuma',
    email: 'ibrahim.d@outlook.com',
    phone: '+1 (555) 304-8812',
    subject: 'Transfer Credits Inquiry from Biology Degree',
    department: 'Admissions Office',
    message:
      'I hold a B.Sc. in Human Physiology and wish to enroll in the Accelerated B.N.Sc. track for Fall 2026.',
    createdAt: '2026-09-28 02:15 PM',
    status: 'Replied',
  },
];

const ALLOWED_SELF_SIGNUP_ROLES: UserRole[] = ['applicant', 'student', 'parent', 'alumni'];
const STAFF_AND_GOVERNANCE_ROLES: UserRole[] = [
  'clinical_instructor',
  'lecturer',
  'admissions_officer',
  'examination_officer',
  'finance_officer',
  'librarian',
  'student_affairs',
  'admin',
];

// --- Subscribers & Realtime Cloud Session State ---
type ChangeListener = () => void;
const listeners = new Set<ChangeListener>();
let cloudSyncInitialized = false;
let authUserState: FirebaseUser | null = null;
let isCurrentUserAdminMarker = false;
let isCurrentUserProvisionedActive = false;
const activeSnapshots: Unsubscribe[] = [];
const privateSnapshots: Unsubscribe[] = [];

function notifyListeners(): void {
  listeners.forEach((fn) => {
    try {
      fn();
    } catch {
      // Ignore subscriber UI errors
    }
  });
}

function sanitizeId(raw: string): string {
  const cleaned = raw.replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 120);
  return cleaned || `id-${Date.now()}`;
}

function clipStr(val: string | undefined | null, maxLen: number, fallback = ''): string {
  const str = (val ?? fallback).trim();
  return str.length > maxLen ? str.slice(0, maxLen) : str;
}

function stripEmptyKeys<T extends Record<string, unknown>>(obj: T): Record<string, unknown> {
  const result: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(obj)) {
    if (v !== undefined && v !== null) {
      result[k] = v;
    }
  }
  return result;
}

function isBootstrapAdminUser(user: FirebaseUser | null = authUserState): boolean {
  return Boolean(
    user &&
      user.emailVerified &&
      user.email?.toLowerCase() === BOOTSTRAP_ADMIN_EMAIL.toLowerCase()
  );
}

function isVerifiedUserSession(user: FirebaseUser | null = authUserState): boolean {
  return Boolean(user && (user.emailVerified || isCurrentUserProvisionedActive));
}

function isAdminSession(): boolean {
  if (isBootstrapAdminUser()) return true;
  const cached = FirebaseService.getCurrentUser();
  return Boolean(isVerifiedUserSession() && isCurrentUserAdminMarker && cached.role === 'admin');
}

function getProvisioningAuth() {
  const workerName = 'admin-provisioning-worker';
  const workerApp = getApps().some((a) => a.name === workerName)
    ? getApp(workerName)
    : initializeApp(firebaseConfig, workerName);
  return getAuth(workerApp);
}

function formatDateLabel(value: unknown): string {
  if (!value) return 'Recent';
  if (typeof value === 'object' && value !== null && 'toDate' in value && typeof (value as { toDate: () => Date }).toDate === 'function') {
    const d = (value as { toDate: () => Date }).toDate();
    return d.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  }
  if (typeof value === 'string') {
    const d = new Date(value);
    if (Number.isNaN(d.getTime())) return value;
    return d.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  }
  return 'Recent';
}

function readJsonCache<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) {
      localStorage.setItem(key, JSON.stringify(fallback));
      return fallback;
    }
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

async function compressFileToDataUrl(file: File, isLogo = false): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read selected file.'));
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      if (!result) {
        reject(new Error('Empty file data.'));
        return;
      }
      // Preserve compact SVG or PNG/JPEG under Firestore rules' 300k char limit
      if (file.type === 'image/svg+xml' && result.length < 240_000) {
        resolve(result);
        return;
      }
      if (!file.type.startsWith('image/')) {
        if (result.length > 250_000) {
          reject(new Error('Selected document exceeds safe inline storage size (200 KB max).'));
          return;
        }
        resolve(result);
        return;
      }

      if (result.length < 220_000 && !isLogo) {
        resolve(result);
        return;
      }

      const img = new Image();
      img.onload = () => {
        const tryEncode = (maxDim: number, quality: number, preferPng: boolean): string => {
          let { width, height } = img;
          if (width > maxDim || height > maxDim) {
            const ratio = Math.min(maxDim / width, maxDim / height);
            width = Math.max(1, Math.round(width * ratio));
            height = Math.max(1, Math.round(height * ratio));
          }
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          if (!ctx) return result;
          ctx.drawImage(img, 0, 0, width, height);
          const mime = preferPng ? 'image/png' : 'image/jpeg';
          return canvas.toDataURL(mime, quality);
        };

        let encoded = tryEncode(isLogo ? 420 : 900, isLogo ? 0.9 : 0.72, file.type === 'image/png' && isLogo);
        if (encoded.length > 260_000) {
          encoded = tryEncode(isLogo ? 300 : 720, 0.65, false);
        }
        if (encoded.length > 280_000) {
          encoded = tryEncode(480, 0.52, false);
        }
        resolve(encoded);
      };
      img.onerror = () => resolve(result.slice(0, 260_000));
      img.src = result;
    };
    reader.readAsDataURL(file);
  });
}

function buildSettingsPayload(s: InstitutionSettings): Record<string, unknown> {
  return stripEmptyKeys({
    id: 'default',
    name: clipStr(s.name, 200, DEFAULT_SETTINGS.name),
    motto: clipStr(s.motto, 300, DEFAULT_SETTINGS.motto),
    address: clipStr(s.address, 400, DEFAULT_SETTINGS.address),
    phone: clipStr(s.phone, 60, DEFAULT_SETTINGS.phone),
    whatsappNumber: s.whatsappNumber ? clipStr(s.whatsappNumber, 60) : undefined,
    logoUrl: s.logoUrl ? clipStr(s.logoUrl, 300000) : undefined,
    admissionsEmail: clipStr(s.admissionsEmail, 200, DEFAULT_SETTINGS.admissionsEmail),
    supportEmail: clipStr(s.supportEmail, 200, DEFAULT_SETTINGS.supportEmail),
    officeHours: clipStr(s.officeHours, 160, DEFAULT_SETTINGS.officeHours),
    emergencyContact: clipStr(s.emergencyContact, 160, DEFAULT_SETTINGS.emergencyContact),
    accreditationText: clipStr(s.accreditationText, 500, DEFAULT_SETTINGS.accreditationText),
    foundedYear: clipStr(s.foundedYear, 16, '1999'),
    updatedAt: serverTimestamp(),
  });
}

function buildHeroPayload(h: HeroConfig): Record<string, unknown> {
  return stripEmptyKeys({
    id: 'default',
    badge: clipStr(h.badge, 160, DEFAULT_HERO.badge),
    headline: clipStr(h.headline, 300, DEFAULT_HERO.headline),
    subheadline: clipStr(h.subheadline, 1000, DEFAULT_HERO.subheadline),
    primaryCtaText: clipStr(h.primaryCtaText, 80, DEFAULT_HERO.primaryCtaText),
    secondaryCtaText: clipStr(h.secondaryCtaText, 80, DEFAULT_HERO.secondaryCtaText),
    feature1Title: clipStr(h.feature1Title, 160, DEFAULT_HERO.feature1Title),
    feature1Desc: clipStr(h.feature1Desc, 400, DEFAULT_HERO.feature1Desc),
    feature2Title: clipStr(h.feature2Title, 160, DEFAULT_HERO.feature2Title),
    feature2Desc: clipStr(h.feature2Desc, 400, DEFAULT_HERO.feature2Desc),
    feature3Title: clipStr(h.feature3Title, 160, DEFAULT_HERO.feature3Title),
    feature3Desc: clipStr(h.feature3Desc, 400, DEFAULT_HERO.feature3Desc),
    heroImage: h.heroImage ? clipStr(h.heroImage, 300000) : undefined,
    updatedAt: serverTimestamp(),
  });
}

function buildProgrammePayload(p: Programme): Record<string, unknown> {
  return stripEmptyKeys({
    id: sanitizeId(p.id),
    slug: clipStr(p.slug, 120, sanitizeId(p.id)),
    name: clipStr(p.name, 200, 'Nursing Programme'),
    category: p.category,
    department: clipStr(p.department, 160, 'Department of Nursing Science'),
    duration: clipStr(p.duration, 80, '4 Years'),
    entryType: clipStr(p.entryType, 120, 'Direct Entry'),
    qualification: clipStr(p.qualification, 120, 'Registered Nurse (RN)'),
    clinicalHours: Number(p.clinicalHours) || 0,
    description: clipStr(p.description, 2000, p.name || 'Academic Nursing Programme'),
    entryRequirements: (p.entryRequirements || []).slice(0, 20),
    curriculumOverview: (p.curriculumOverview || []).slice(0, 25),
    learningOutcomes: (p.learningOutcomes || []).slice(0, 20),
    careerPathways: (p.careerPathways || []).slice(0, 20),
    certification: clipStr(p.certification, 300, 'Registered Nurse (RN)'),
    isPopular: typeof p.isPopular === 'boolean' ? p.isPopular : undefined,
    code: p.code ? clipStr(p.code, 40) : undefined,
    tuition: p.tuition ? clipStr(p.tuition, 120) : undefined,
    imageUrl: p.imageUrl ? clipStr(p.imageUrl, 300000) : undefined,
    updatedAt: serverTimestamp(),
  });
}

function mapFirebaseAuthError(error: unknown, fallbackMessage: string): string {
  const code = (error as { code?: string })?.code || '';
  const msg = error instanceof Error ? error.message : String(error || '');
  if (code === 'auth/unauthorized-domain' || msg.includes('auth/unauthorized-domain')) {
    const currentHost =
      typeof window !== 'undefined' && window.location?.hostname
        ? window.location.hostname
        : 'this app domain';
    const projectId = app.options.projectId || 'your Firebase project';
    return `The domain "${currentHost}" is not yet authorized for Google Sign-In. Add "${currentHost}" in Firebase Console → Authentication → Settings → Authorized domains (project: ${projectId}), then retry.`;
  }
  if (code === 'auth/operation-not-allowed' || code === 'auth/admin-restricted-operation') {
    return 'Email/Password sign-in is not yet enabled in Firebase Console (Authentication → Sign-in method → Email/Password). Use "Continue with Google" or enable Email/Password in Firebase Console.';
  }
  if (code === 'auth/invalid-credential' || code === 'auth/wrong-password' || code === 'auth/user-not-found') {
    return 'Invalid email address or password. Double-check your credentials or sign in with Google.';
  }
  if (code === 'auth/email-already-in-use') {
    return 'An account with this email already exists in Firebase Auth. Switch to Login to sign in.';
  }
  if (code === 'auth/weak-password') {
    return 'Password must be at least 6 characters long.';
  }
  if (code === 'auth/popup-closed-by-user') {
    return 'Google sign-in popup was closed before completing authentication.';
  }
  if (code === 'auth/popup-blocked') {
    return 'Browser blocked the Google sign-in popup. Please allow popups for this preview and try again.';
  }
  if (code === 'auth/too-many-requests') {
    return 'Too many attempts. Please wait a moment and try again.';
  }
  return error instanceof Error ? error.message : fallbackMessage;
}

async function ensureUserProfile(
  fbUser: FirebaseUser,
  preferredRole?: UserRole
): Promise<User> {
  const defaultName =
    fbUser.displayName?.trim() || fbUser.email?.split('@')[0] || 'Fortune College Member';
  const email = fbUser.email || '';
  const isBootstrap =
    fbUser.emailVerified && email.toLowerCase() === BOOTSTRAP_ADMIN_EMAIL.toLowerCase();

  isCurrentUserProvisionedActive = false;

  // Bootstrap admin grants admin marker + admin profile automatically
  if (isBootstrap) {
    const adminRef = doc(db, 'admins', fbUser.uid);
    try {
      const adminSnap = await getDoc(adminRef);
      if (!adminSnap.exists()) {
        await setDoc(adminRef, {
          uid: fbUser.uid,
          email: clipStr(email, 200),
          createdAt: serverTimestamp(),
        });
      }
      isCurrentUserAdminMarker = true;
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `admins/${fbUser.uid}`);
    }
  } else {
    try {
      const adminSnap = await getDoc(doc(db, 'admins', fbUser.uid));
      isCurrentUserAdminMarker = adminSnap.exists();
    } catch {
      isCurrentUserAdminMarker = false;
    }
  }

  const profileRef = doc(db, 'user_profiles', fbUser.uid);
  try {
    const snap = await getDoc(profileRef);
    if (snap.exists()) {
      const data = snap.data() as Record<string, unknown>;
      const storedStatus = (data.status as User['status']) || 'Active';
      let storedRole = (data.role as UserRole) || 'applicant';

      if (storedStatus === 'Suspended' && !isBootstrap) {
        isCurrentUserProvisionedActive = false;
        return {
          id: fbUser.uid,
          name: String(data.name || defaultName),
          email: String(data.email || email),
          role: storedRole,
          status: 'Suspended',
          isCloudAuthenticated: false,
        };
      }

      // Ensure bootstrap admin always holds admin role
      if (isBootstrap && storedRole !== 'admin') {
        await updateDoc(profileRef, {
          role: 'admin',
          status: 'Active',
          updatedAt: serverTimestamp(),
        });
        storedRole = 'admin';
      }

      const isProvisionedActive =
        storedStatus === 'Active' &&
        (isCurrentUserAdminMarker || STAFF_AND_GOVERNANCE_ROLES.includes(storedRole));

      if (!fbUser.emailVerified && !isProvisionedActive) {
        isCurrentUserProvisionedActive = false;
        return {
          id: fbUser.uid,
          name: String(data.name || defaultName),
          email: String(data.email || email),
          role: storedRole,
          avatar: typeof data.avatar === 'string' ? data.avatar : fbUser.photoURL || undefined,
          status: 'Pending',
          isCloudAuthenticated: false,
        };
      }

      isCurrentUserProvisionedActive = isProvisionedActive;
      return {
        id: fbUser.uid,
        name: String(data.name || defaultName),
        email: String(data.email || email),
        role: storedRole,
        avatar: typeof data.avatar === 'string' ? data.avatar : fbUser.photoURL || undefined,
        title: typeof data.title === 'string' ? data.title : undefined,
        studentId: typeof data.studentId === 'string' ? data.studentId : undefined,
        applicantId: typeof data.applicantId === 'string' ? data.applicantId : undefined,
        department: typeof data.department === 'string' ? data.department : undefined,
        specialization: typeof data.specialization === 'string' ? data.specialization : undefined,
        status: isBootstrap ? 'Active' : storedStatus,
        joinedDate: typeof data.joinedDate === 'string' ? data.joinedDate : undefined,
        isCloudAuthenticated: true,
      };
    }

    // Self-created profiles require email verification first
    if (!fbUser.emailVerified && !isCurrentUserAdminMarker) {
      return {
        id: fbUser.uid,
        name: defaultName,
        email,
        role:
          preferredRole && ALLOWED_SELF_SIGNUP_ROLES.includes(preferredRole)
            ? preferredRole
            : 'applicant',
        avatar: fbUser.photoURL || undefined,
        status: 'Pending',
        isCloudAuthenticated: false,
      };
    }

    const assignedRole: UserRole = isBootstrap
      ? 'admin'
      : isCurrentUserAdminMarker
      ? 'admin'
      : preferredRole && ALLOWED_SELF_SIGNUP_ROLES.includes(preferredRole)
      ? preferredRole
      : 'applicant';

    const joinedDate = new Date().toISOString().split('T')[0];
    const studentId =
      assignedRole === 'student'
        ? `FCN-2026-${Math.floor(100 + Math.random() * 900)}`
        : undefined;
    const applicantId =
      assignedRole === 'applicant'
        ? `APP-2026-${Math.floor(1000 + Math.random() * 9000)}`
        : undefined;

    const newProfilePayload = stripEmptyKeys({
      uid: fbUser.uid,
      name: clipStr(defaultName, 160, 'College Member'),
      email: clipStr(email, 200),
      role: assignedRole,
      avatar: fbUser.photoURL ? clipStr(fbUser.photoURL, 300000) : undefined,
      title: isBootstrap
        ? 'College Provost & Super Administrator'
        : isCurrentUserAdminMarker
        ? 'School Administrator'
        : assignedRole === 'student'
        ? 'Nursing Student'
        : assignedRole === 'parent'
        ? 'Parent / Guardian'
        : assignedRole === 'alumni'
        ? 'College Alumni Member'
        : 'Prospective Nursing Applicant',
      department: isBootstrap || isCurrentUserAdminMarker ? 'Office of the College Provost' : undefined,
      studentId,
      applicantId,
      status: 'Active',
      joinedDate,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });

    await setDoc(profileRef, newProfilePayload);
    isCurrentUserProvisionedActive = isCurrentUserAdminMarker;

    return {
      id: fbUser.uid,
      name: String(newProfilePayload.name),
      email,
      role: assignedRole,
      avatar: fbUser.photoURL || undefined,
      title: newProfilePayload.title as string | undefined,
      department: newProfilePayload.department as string | undefined,
      studentId,
      applicantId,
      status: 'Active',
      joinedDate,
      isCloudAuthenticated: true,
    };
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `user_profiles/${fbUser.uid}`);
  }
}

function clearSnapshotList(list: Unsubscribe[]) {
  while (list.length > 0) {
    const unsub = list.pop();
    try {
      unsub?.();
    } catch {
      // Ignore cleanup error
    }
  }
}

async function writeDocument(
  collectionName: string,
  docId: string,
  payload: Record<string, unknown>,
  op: OperationType = OperationType.WRITE
): Promise<void> {
  const safeDocId = sanitizeId(docId);
  try {
    await setDoc(doc(db, collectionName, safeDocId), payload);
  } catch (err) {
    handleFirestoreError(err, op, `${collectionName}/${safeDocId}`);
  }
}

async function updateDocument(
  collectionName: string,
  docId: string,
  fields: Record<string, unknown>,
  fallbackFullDoc?: Record<string, unknown>
): Promise<void> {
  const safeDocId = sanitizeId(docId);
  const ref = doc(db, collectionName, safeDocId);
  try {
    const snap = await getDoc(ref);
    if (snap.exists()) {
      await updateDoc(ref, fields);
    } else if (fallbackFullDoc) {
      await setDoc(ref, fallbackFullDoc);
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `${collectionName}/${safeDocId}`);
  }
}

export const FirebaseService = {
  // --- Subscription & Firebase Cloud Sync ---
  onChange(listener: ChangeListener): () => void {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },

  isCloudConfigured(): boolean {
    return true;
  },

  getCloudStatus(): { configured: boolean; unreachable: boolean; reason: string | null } {
    return {
      configured: true,
      unreachable: false,
      reason: null,
    };
  },

  attachPublicRealtimeListeners(): void {
    if (activeSnapshots.length > 0) return;

    activeSnapshots.push(
      onSnapshot(
        doc(db, 'institution_settings', 'default'),
        (snap) => {
          if (snap.exists()) {
            const s = snap.data() as Record<string, unknown>;
            const mapped: InstitutionSettings = {
              name: String(s.name || DEFAULT_SETTINGS.name),
              motto: String(s.motto || DEFAULT_SETTINGS.motto),
              address: String(s.address || DEFAULT_SETTINGS.address),
              phone: String(s.phone || DEFAULT_SETTINGS.phone),
              whatsappNumber: String(s.whatsappNumber || s.phone || DEFAULT_SETTINGS.whatsappNumber),
              logoUrl: typeof s.logoUrl === 'string' ? s.logoUrl : '',
              admissionsEmail: String(s.admissionsEmail || DEFAULT_SETTINGS.admissionsEmail),
              supportEmail: String(s.supportEmail || DEFAULT_SETTINGS.supportEmail),
              officeHours: String(s.officeHours || DEFAULT_SETTINGS.officeHours),
              emergencyContact: String(s.emergencyContact || DEFAULT_SETTINGS.emergencyContact),
              accreditationText: String(s.accreditationText || DEFAULT_SETTINGS.accreditationText),
              foundedYear: String(s.foundedYear || '1999'),
            };
            localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(mapped));
            notifyListeners();
          }
        },
        (error) => {
          handleFirestoreError(error, OperationType.GET, 'institution_settings/default');
        }
      ),

      onSnapshot(
        doc(db, 'hero_config', 'default'),
        (snap) => {
          if (snap.exists()) {
            const h = snap.data() as Record<string, unknown>;
            const mapped: HeroConfig = {
              badge: String(h.badge || DEFAULT_HERO.badge),
              headline: String(h.headline || DEFAULT_HERO.headline),
              subheadline: String(h.subheadline || DEFAULT_HERO.subheadline),
              primaryCtaText: String(h.primaryCtaText || DEFAULT_HERO.primaryCtaText),
              secondaryCtaText: String(h.secondaryCtaText || DEFAULT_HERO.secondaryCtaText),
              feature1Title: String(h.feature1Title || DEFAULT_HERO.feature1Title),
              feature1Desc: String(h.feature1Desc || DEFAULT_HERO.feature1Desc),
              feature2Title: String(h.feature2Title || DEFAULT_HERO.feature2Title),
              feature2Desc: String(h.feature2Desc || DEFAULT_HERO.feature2Desc),
              feature3Title: String(h.feature3Title || DEFAULT_HERO.feature3Title),
              feature3Desc: String(h.feature3Desc || DEFAULT_HERO.feature3Desc),
              heroImage: typeof h.heroImage === 'string' ? h.heroImage : DEFAULT_HERO.heroImage,
            };
            localStorage.setItem(STORAGE_KEYS.HERO, JSON.stringify(mapped));
            notifyListeners();
          }
        },
        (error) => {
          handleFirestoreError(error, OperationType.GET, 'hero_config/default');
        }
      ),

      onSnapshot(
        collection(db, 'programmes'),
        (snap) => {
          if (!snap.empty) {
            const mapped: Programme[] = snap.docs.map((d) => {
              const p = d.data() as Record<string, unknown>;
              return {
                id: String(p.id || d.id),
                slug: String(p.slug || d.id),
                name: String(p.name || ''),
                category: (p.category as Programme['category']) || 'Undergraduate',
                department: String(p.department || ''),
                duration: String(p.duration || ''),
                entryType: String(p.entryType || ''),
                qualification: String(p.qualification || ''),
                clinicalHours: Number(p.clinicalHours) || 0,
                description: String(p.description || ''),
                entryRequirements: (p.entryRequirements as string[]) || [],
                curriculumOverview: (p.curriculumOverview as string[]) || [],
                learningOutcomes: (p.learningOutcomes as string[]) || [],
                careerPathways: (p.careerPathways as string[]) || [],
                certification: String(p.certification || ''),
                isPopular: Boolean(p.isPopular),
                code: typeof p.code === 'string' ? p.code : undefined,
                tuition: typeof p.tuition === 'string' ? p.tuition : undefined,
                imageUrl: typeof p.imageUrl === 'string' ? p.imageUrl : undefined,
              };
            });
            localStorage.setItem(STORAGE_KEYS.PROGRAMMES, JSON.stringify(mapped));
            notifyListeners();
          }
        },
        (error) => {
          handleFirestoreError(error, OperationType.LIST, 'programmes');
        }
      ),

      onSnapshot(
        collection(db, 'news_events'),
        (snap) => {
          if (!snap.empty) {
            const mapped: NewsEventItem[] = snap.docs.map((d) => {
              const n = d.data() as Record<string, unknown>;
              return {
                id: String(n.id || d.id),
                type: (n.type as NewsEventItem['type']) || 'news',
                title: String(n.title || ''),
                date: String(n.date || ''),
                category: String(n.category || ''),
                summary: String(n.summary || ''),
                content: String(n.content || ''),
                location: typeof n.location === 'string' ? n.location : undefined,
                time: typeof n.time === 'string' ? n.time : undefined,
                imageUrl: String(n.imageUrl || DEFAULT_NEWS_EVENTS[0].imageUrl),
                featured: Boolean(n.featured),
              };
            });
            localStorage.setItem(STORAGE_KEYS.NEWS_EVENTS, JSON.stringify(mapped));
            notifyListeners();
          }
        },
        (error) => {
          handleFirestoreError(error, OperationType.LIST, 'news_events');
        }
      ),

      onSnapshot(
        collection(db, 'gallery_items'),
        (snap) => {
          if (!snap.empty) {
            const mapped: GalleryItem[] = snap.docs.map((d) => {
              const g = d.data() as Record<string, unknown>;
              return {
                id: String(g.id || d.id),
                title: String(g.title || ''),
                category: (g.category as GalleryItem['category']) || 'Campus',
                imageUrl: String(g.imageUrl || DEFAULT_GALLERY[0].imageUrl),
                caption: String(g.caption || ''),
              };
            });
            localStorage.setItem(STORAGE_KEYS.GALLERY, JSON.stringify(mapped));
            notifyListeners();
          }
        },
        (error) => {
          handleFirestoreError(error, OperationType.LIST, 'gallery_items');
        }
      )
    );
  },

  attachPrivateRealtimeListeners(fbUser: FirebaseUser): void {
    clearSnapshotList(privateSnapshots);
    if (!fbUser || (!fbUser.emailVerified && !isCurrentUserProvisionedActive)) return;

    const isBootstrap = isBootstrapAdminUser(fbUser);
    const uid = fbUser.uid;

    const inquiriesQuery = isBootstrap
      ? collection(db, 'programme_inquiries')
      : query(collection(db, 'programme_inquiries'), where('userId', '==', uid));

    const appsQuery = isBootstrap
      ? collection(db, 'admission_applications')
      : query(collection(db, 'admission_applications'), where('userId', '==', uid));

    const logbookQuery = isBootstrap
      ? collection(db, 'clinical_logbook_entries')
      : query(collection(db, 'clinical_logbook_entries'), where('userId', '==', uid));

    privateSnapshots.push(
      onSnapshot(
        inquiriesQuery,
        (snap) => {
          if (!snap.empty) {
            const mapped: ProgrammeInquiry[] = snap.docs.map((d) => {
              const i = d.data() as Record<string, unknown>;
              return {
                id: String(i.id || d.id),
                fullName: String(i.fullName || ''),
                email: String(i.email || ''),
                phone: String(i.phone || ''),
                programmeId: String(i.programmeId || ''),
                programmeName: String(i.programmeName || ''),
                entryType: String(i.entryType || ''),
                academicSession: String(i.academicSession || ''),
                message: String(i.message || ''),
                createdAt: formatDateLabel(i.createdAt),
                status: (i.status as ProgrammeInquiry['status']) || 'New',
                notes: typeof i.notes === 'string' ? i.notes : undefined,
              };
            });
            localStorage.setItem(STORAGE_KEYS.INQUIRIES, JSON.stringify(mapped));
            notifyListeners();
          }
        },
        (error) => {
          handleFirestoreError(error, OperationType.LIST, 'programme_inquiries');
        }
      ),

      onSnapshot(
        appsQuery,
        (snap) => {
          if (!snap.empty) {
            const mapped: AdmissionApplication[] = snap.docs.map((d) => {
              const a = d.data() as Record<string, unknown>;
              return {
                id: String(a.id || d.id),
                applicantId: String(a.applicantId || ''),
                applicantName: String(a.applicantName || ''),
                email: String(a.email || ''),
                phone: String(a.phone || ''),
                programmeId: String(a.programmeId || ''),
                programmeName: String(a.programmeName || ''),
                entryType: String(a.entryType || ''),
                status: (a.status as AdmissionApplication['status']) || 'Submitted',
                submissionDate: String(a.submissionDate || ''),
                educationHistory:
                  (a.educationHistory as AdmissionApplication['educationHistory']) || [],
                uploadedDocuments:
                  (a.uploadedDocuments as AdmissionApplication['uploadedDocuments']) || [],
                interviewDate: typeof a.interviewDate === 'string' ? a.interviewDate : undefined,
                admissionRemarks:
                  typeof a.admissionRemarks === 'string' ? a.admissionRemarks : undefined,
              };
            });
            localStorage.setItem(STORAGE_KEYS.APPLICATIONS, JSON.stringify(mapped));
            notifyListeners();
          }
        },
        (error) => {
          handleFirestoreError(error, OperationType.LIST, 'admission_applications');
        }
      ),

      onSnapshot(
        logbookQuery,
        (snap) => {
          if (!snap.empty) {
            const mapped: ClinicalLogbookEntry[] = snap.docs.map((d) => {
              const l = d.data() as Record<string, unknown>;
              return {
                id: String(l.id || d.id),
                studentId: String(l.studentId || ''),
                studentName: String(l.studentName || ''),
                clinicalSite: String(l.clinicalSite || ''),
                wardUnit: String(l.wardUnit || ''),
                date: String(l.date || ''),
                hoursSpent: Number(l.hoursSpent) || 0,
                procedurePerformed: String(l.procedurePerformed || ''),
                patientCategory: (l.patientCategory as ClinicalLogbookEntry['patientCategory']) || 'Adult',
                reflections: String(l.reflections || ''),
                supervisorName: String(l.supervisorName || ''),
                verificationStatus:
                  (l.verificationStatus as ClinicalLogbookEntry['verificationStatus']) ||
                  'Pending Review',
                instructorFeedback:
                  typeof l.instructorFeedback === 'string' ? l.instructorFeedback : undefined,
              };
            });
            localStorage.setItem(STORAGE_KEYS.LOGBOOK, JSON.stringify(mapped));
            notifyListeners();
          }
        },
        (error) => {
          handleFirestoreError(error, OperationType.LIST, 'clinical_logbook_entries');
        }
      )
    );

    if (isBootstrap) {
      privateSnapshots.push(
        onSnapshot(
          collection(db, 'password_reset_requests'),
          (snap) => {
            const mapped: PasswordResetRequest[] = snap.docs.map((d) => {
              const r = d.data() as Record<string, unknown>;
              return {
                id: String(r.id || d.id),
                email: String(r.email || ''),
                portalRole: typeof r.portalRole === 'string' ? (r.portalRole as UserRole) : undefined,
                reason: typeof r.reason === 'string' ? r.reason : undefined,
                status: (r.status as PasswordResetRequest['status']) || 'Pending',
                processedBy: typeof r.processedBy === 'string' ? r.processedBy : undefined,
                adminNotes: typeof r.adminNotes === 'string' ? r.adminNotes : undefined,
                createdAt: formatDateLabel(r.createdAt),
                updatedAt: r.updatedAt ? formatDateLabel(r.updatedAt) : undefined,
              };
            });
            localStorage.setItem(STORAGE_KEYS.PASSWORD_RESET_REQUESTS, JSON.stringify(mapped));
            notifyListeners();
          },
          (error) => {
            handleFirestoreError(error, OperationType.LIST, 'password_reset_requests');
          }
        )
      );
    }
  },

  async initCloudSync(): Promise<void> {
    if (!cloudSyncInitialized) {
      cloudSyncInitialized = true;
      this.attachPublicRealtimeListeners();

      onAuthStateChanged(auth, async (fbUser) => {
        authUserState = fbUser;
        if (fbUser) {
          try {
            const profileUser = await ensureUserProfile(fbUser);
            if (profileUser.isCloudAuthenticated) {
              localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(profileUser));
              this.attachPrivateRealtimeListeners(fbUser);
              await this.syncFromCloud();
              notifyListeners();
              return;
            }
          } catch (err) {
            console.error('Auth hydration error:', err);
          }
        }

        isCurrentUserAdminMarker = false;
        isCurrentUserProvisionedActive = false;
        clearSnapshotList(privateSnapshots);
        const cached = this.getCurrentUser();
        if (cached.role !== 'public') {
          localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(PUBLIC_VISITOR));
          notifyListeners();
        }
      });
    }

    await this.syncFromCloud();
  },

  async syncFromCloud(): Promise<void> {
    // Public CMS collections (allow get, list: if true in firestore.rules)
    try {
      const [
        assetsSnap,
        highlightsSnap,
        metricsSnap,
        testimonialsSnap,
        departmentsSnap,
        facultySnap,
        librarySnap,
        alumniSnap,
      ] = await Promise.all([
        getDocs(collection(db, 'site_assets')).catch((e) => {
          handleFirestoreError(e, OperationType.LIST, 'site_assets');
        }),
        getDocs(collection(db, 'quick_highlights')).catch((e) => {
          handleFirestoreError(e, OperationType.LIST, 'quick_highlights');
        }),
        getDocs(collection(db, 'metrics')).catch((e) => {
          handleFirestoreError(e, OperationType.LIST, 'metrics');
        }),
        getDocs(collection(db, 'testimonials')).catch((e) => {
          handleFirestoreError(e, OperationType.LIST, 'testimonials');
        }),
        getDocs(collection(db, 'departments')).catch((e) => {
          handleFirestoreError(e, OperationType.LIST, 'departments');
        }),
        getDocs(collection(db, 'faculty_members')).catch((e) => {
          handleFirestoreError(e, OperationType.LIST, 'faculty_members');
        }),
        getDocs(collection(db, 'library_resources')).catch((e) => {
          handleFirestoreError(e, OperationType.LIST, 'library_resources');
        }),
        getDocs(collection(db, 'alumni_profiles')).catch((e) => {
          handleFirestoreError(e, OperationType.LIST, 'alumni_profiles');
        }),
      ]);

      if (assetsSnap && !assetsSnap.empty) {
        const currentImages = { ...DEFAULT_SITE_IMAGES };
        assetsSnap.docs.forEach((d) => {
          const data = d.data() as Record<string, unknown>;
          const assetKey = String(data.assetKey || d.id);
          if (assetKey in currentImages && typeof data.imageUrl === 'string') {
            (currentImages as Record<string, string>)[assetKey] = data.imageUrl;
          }
        });
        localStorage.setItem(STORAGE_KEYS.SITE_IMAGES, JSON.stringify(currentImages));
      }

      if (highlightsSnap && !highlightsSnap.empty) {
        const mapped = highlightsSnap.docs
          .map((d) => {
            const r = d.data() as Record<string, unknown>;
            return {
              id: String(r.id || d.id),
              title: String(r.title || ''),
              description: String(r.description || ''),
              iconName: String(r.iconName || 'Activity'),
              sortOrder: Number(r.sortOrder) || 0,
            };
          })
          .sort((a, b) => a.sortOrder - b.sortOrder)
          .map(({ sortOrder: _s, ...rest }) => rest);
        localStorage.setItem(STORAGE_KEYS.HIGHLIGHTS, JSON.stringify(mapped));
      }

      if (metricsSnap && !metricsSnap.empty) {
        const mapped = metricsSnap.docs
          .map((d) => {
            const m = d.data() as Record<string, unknown>;
            return {
              id: String(m.id || d.id),
              value: String(m.value || ''),
              label: String(m.label || ''),
              sublabel: String(m.sublabel || ''),
              iconName: String(m.iconName || 'Award'),
              sortOrder: Number(m.sortOrder) || 0,
            };
          })
          .sort((a, b) => a.sortOrder - b.sortOrder)
          .map(({ sortOrder: _s, ...rest }) => rest);
        localStorage.setItem(STORAGE_KEYS.METRICS, JSON.stringify(mapped));
      }

      if (testimonialsSnap && !testimonialsSnap.empty) {
        const mapped: Testimonial[] = testimonialsSnap.docs.map((d) => {
          const t = d.data() as Record<string, unknown>;
          return {
            id: String(t.id || d.id),
            name: String(t.name || ''),
            programme: String(t.programme || ''),
            graduationYear: String(t.graduationYear || ''),
            currentRole: String(t.currentRole || ''),
            facility: String(t.facility || ''),
            quote: String(t.quote || ''),
            avatarUrl: String(t.avatarUrl || DEFAULT_TESTIMONIALS[0].avatarUrl),
            isDemoData: Boolean(t.isDemoData),
          };
        });
        localStorage.setItem(STORAGE_KEYS.TESTIMONIALS, JSON.stringify(mapped));
      }

      if (departmentsSnap && !departmentsSnap.empty) {
        const mapped: DepartmentInfo[] = departmentsSnap.docs.map((d) => {
          const dep = d.data() as Record<string, unknown>;
          return {
            id: String(dep.id || d.id),
            name: String(dep.name || ''),
            code: String(dep.code || ''),
            hodName: String(dep.hodName || ''),
            hodTitle: String(dep.hodTitle || ''),
            description: String(dep.description || ''),
            programmesOffered: (dep.programmesOffered as string[]) || [],
            laboratories: (dep.laboratories as string[]) || [],
            facultyCount: Number(dep.facultyCount) || 0,
            studentCount: Number(dep.studentCount) || 0,
          };
        });
        localStorage.setItem(STORAGE_KEYS.DEPARTMENTS, JSON.stringify(mapped));
      }

      if (facultySnap && !facultySnap.empty) {
        const mapped: FacultyMember[] = facultySnap.docs.map((d) => {
          const f = d.data() as Record<string, unknown>;
          return {
            id: String(f.id || d.id),
            name: String(f.name || ''),
            designation: String(f.designation || ''),
            department: String(f.department || ''),
            qualifications: String(f.qualifications || ''),
            specialization: String(f.specialization || ''),
            email: String(f.email || ''),
            office: String(f.office || ''),
            avatarUrl: String(f.avatarUrl || DEFAULT_FACULTY[0].avatarUrl),
            bio: String(f.bio || ''),
            clinicalAffiliation: String(f.clinicalAffiliation || ''),
            coursesTaught: (f.coursesTaught as string[]) || [],
          };
        });
        localStorage.setItem(STORAGE_KEYS.FACULTY, JSON.stringify(mapped));
      }

      if (librarySnap && !librarySnap.empty) {
        const mapped: LibraryResource[] = librarySnap.docs.map((d) => {
          const l = d.data() as Record<string, unknown>;
          return {
            id: String(l.id || d.id),
            title: String(l.title || ''),
            authors: String(l.authors || ''),
            category: (l.category as LibraryResource['category']) || 'Nursing Sciences',
            isbn: String(l.isbn || ''),
            shelfLocation: String(l.shelfLocation || ''),
            totalCopies: Number(l.totalCopies) || 1,
            availableCopies: Number(l.availableCopies) || 0,
            accessType: (l.accessType as LibraryResource['accessType']) || 'Physical',
            databaseUrl: typeof l.databaseUrl === 'string' ? l.databaseUrl : undefined,
          };
        });
        localStorage.setItem(STORAGE_KEYS.LIBRARY, JSON.stringify(mapped));
      }

      if (alumniSnap && !alumniSnap.empty) {
        const mapped: AlumniProfile[] = alumniSnap.docs.map((d) => {
          const a = d.data() as Record<string, unknown>;
          return {
            id: String(a.id || d.id),
            name: String(a.name || ''),
            graduationYear: String(a.graduationYear || ''),
            programmeGraduated: String(a.programmeGraduated || ''),
            currentRole: String(a.currentRole || ''),
            employerHospital: String(a.employerHospital || ''),
            country: String(a.country || ''),
            licensingStatus: String(a.licensingStatus || ''),
            verifiedTranscript: Boolean(a.verifiedTranscript),
            avatarUrl: String(a.avatarUrl || DEFAULT_ALUMNI_PROFILES[0].avatarUrl),
            quote: typeof a.quote === 'string' ? a.quote : undefined,
          };
        });
        localStorage.setItem(STORAGE_KEYS.ALUMNI, JSON.stringify(mapped));
      }

      // Verified-user protected collections (list rules permit bootstrap admin full read or user-owned docs)
      if (isVerifiedUserSession(authUserState) && authUserState) {
        const isBootstrap = isBootstrapAdminUser(authUserState);
        const uid = authUserState.uid;

        const profilesQ = isBootstrap
          ? collection(db, 'user_profiles')
          : query(collection(db, 'user_profiles'), where('uid', '==', uid));

        const contactsQ = isBootstrap
          ? collection(db, 'contact_messages')
          : query(collection(db, 'contact_messages'), where('userId', '==', uid));

        const examsQ = isBootstrap
          ? collection(db, 'exam_records')
          : query(collection(db, 'exam_records'), where('studentUserId', '==', uid));

        const financeQ = isBootstrap
          ? collection(db, 'finance_invoices')
          : query(collection(db, 'finance_invoices'), where('studentUserId', '==', uid));

        const hostelsQ = isBootstrap
          ? collection(db, 'hostel_allocations')
          : query(collection(db, 'hostel_allocations'), where('studentUserId', '==', uid));

        const [profilesSnap, contactsSnap, compSnap, examsSnap, invoicesSnap, hostelsSnap] =
          await Promise.all([
            getDocs(profilesQ).catch((e) => {
              handleFirestoreError(e, OperationType.LIST, 'user_profiles');
            }),
            getDocs(contactsQ).catch((e) => {
              handleFirestoreError(e, OperationType.LIST, 'contact_messages');
            }),
            getDocs(collection(db, 'clinical_competencies')).catch((e) => {
              handleFirestoreError(e, OperationType.LIST, 'clinical_competencies');
            }),
            getDocs(examsQ).catch((e) => {
              handleFirestoreError(e, OperationType.LIST, 'exam_records');
            }),
            getDocs(financeQ).catch((e) => {
              handleFirestoreError(e, OperationType.LIST, 'finance_invoices');
            }),
            getDocs(hostelsQ).catch((e) => {
              handleFirestoreError(e, OperationType.LIST, 'hostel_allocations');
            }),
          ]);

        if (profilesSnap && !profilesSnap.empty) {
          const cloudProfiles: User[] = profilesSnap.docs.map((d) => {
            const u = d.data() as Record<string, unknown>;
            return {
              id: String(u.uid || d.id),
              name: String(u.name || ''),
              email: String(u.email || ''),
              role: (u.role as UserRole) || 'applicant',
              avatar: typeof u.avatar === 'string' ? u.avatar : undefined,
              title: typeof u.title === 'string' ? u.title : undefined,
              studentId: typeof u.studentId === 'string' ? u.studentId : undefined,
              applicantId: typeof u.applicantId === 'string' ? u.applicantId : undefined,
              department: typeof u.department === 'string' ? u.department : undefined,
              specialization: typeof u.specialization === 'string' ? u.specialization : undefined,
              status: (u.status as User['status']) || 'Active',
              joinedDate: typeof u.joinedDate === 'string' ? u.joinedDate : undefined,
              isCloudAuthenticated: d.id === uid,
            };
          });
          const cloudEmails = new Set(cloudProfiles.map((p) => p.email.toLowerCase()));
          const merged = [
            ...cloudProfiles,
            ...DEFAULT_USERS.filter((d) => !cloudEmails.has(d.email.toLowerCase())),
          ];
          localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(merged));
        }

        if (contactsSnap && !contactsSnap.empty) {
          const mapped: ContactMessage[] = contactsSnap.docs.map((d) => {
            const c = d.data() as Record<string, unknown>;
            return {
              id: String(c.id || d.id),
              name: String(c.name || ''),
              email: String(c.email || ''),
              phone: String(c.phone || ''),
              subject: String(c.subject || ''),
              department: String(c.department || ''),
              message: String(c.message || ''),
              createdAt: formatDateLabel(c.createdAt),
              status: (c.status as ContactMessage['status']) || 'New',
            };
          });
          localStorage.setItem(STORAGE_KEYS.CONTACT_MESSAGES, JSON.stringify(mapped));
        }

        if (compSnap && !compSnap.empty) {
          const mapped: ClinicalCompetency[] = compSnap.docs.map((d) => {
            const c = d.data() as Record<string, unknown>;
            return {
              id: String(c.id || d.id),
              code: String(c.code || ''),
              title: String(c.title || ''),
              category: (c.category as ClinicalCompetency['category']) || 'Fundamentals',
              requiredCount: Number(c.requiredCount) || 1,
              completedCount: Number(c.completedCount) || 0,
              status: (c.status as ClinicalCompetency['status']) || 'Not Started',
              verifiedDate: typeof c.verifiedDate === 'string' ? c.verifiedDate : undefined,
              verifiedBy: typeof c.verifiedBy === 'string' ? c.verifiedBy : undefined,
            };
          });
          localStorage.setItem(STORAGE_KEYS.COMPETENCIES, JSON.stringify(mapped));
        }

        if (examsSnap && !examsSnap.empty) {
          const mapped: ExamRecord[] = examsSnap.docs.map((d) => {
            const e = d.data() as Record<string, unknown>;
            return {
              id: String(e.id || d.id),
              studentId: String(e.studentId || ''),
              studentName: String(e.studentName || ''),
              courseCode: String(e.courseCode || ''),
              courseTitle: String(e.courseTitle || ''),
              continuousAssessment: Number(e.continuousAssessment) || 0,
              examScore: Number(e.examScore) || 0,
              totalScore: Number(e.totalScore) || 0,
              grade: (e.grade as ExamRecord['grade']) || 'C',
              gradePoint: Number(e.gradePoint) || 0,
              semester: String(e.semester || ''),
              status: (e.status as ExamRecord['status']) || 'Draft',
            };
          });
          localStorage.setItem(STORAGE_KEYS.EXAMS, JSON.stringify(mapped));
        }

        if (invoicesSnap && !invoicesSnap.empty) {
          const mapped: FinanceInvoice[] = invoicesSnap.docs.map((d) => {
            const f = d.data() as Record<string, unknown>;
            return {
              id: String(f.id || d.id),
              studentId: String(f.studentId || ''),
              studentName: String(f.studentName || ''),
              session: String(f.session || ''),
              semester: String(f.semester || ''),
              feeType: (f.feeType as FinanceInvoice['feeType']) || 'Tuition',
              amountDue: Number(f.amountDue) || 0,
              amountPaid: Number(f.amountPaid) || 0,
              dueDate: String(f.dueDate || ''),
              status: (f.status as FinanceInvoice['status']) || 'Pending',
              receiptNumber: typeof f.receiptNumber === 'string' ? f.receiptNumber : undefined,
              paidAt: typeof f.paidAt === 'string' ? f.paidAt : undefined,
            };
          });
          localStorage.setItem(STORAGE_KEYS.FINANCE, JSON.stringify(mapped));
        }

        if (hostelsSnap && !hostelsSnap.empty) {
          const mapped: HostelAllocation[] = hostelsSnap.docs.map((d) => {
            const h = d.data() as Record<string, unknown>;
            return {
              id: String(h.id || d.id),
              studentId: String(h.studentId || ''),
              studentName: String(h.studentName || ''),
              gender: (h.gender as HostelAllocation['gender']) || 'Female',
              hallName: String(h.hallName || ''),
              roomNumber: String(h.roomNumber || ''),
              bedSpace: String(h.bedSpace || ''),
              session: String(h.session || ''),
              status: (h.status as HostelAllocation['status']) || 'Allocated',
            };
          });
          localStorage.setItem(STORAGE_KEYS.HOSTELS, JSON.stringify(mapped));
        }

        if (isBootstrap) {
          const resetSnap = await getDocs(collection(db, 'password_reset_requests')).catch((e) => {
            handleFirestoreError(e, OperationType.LIST, 'password_reset_requests');
          });
          if (resetSnap) {
            const mappedResets: PasswordResetRequest[] = resetSnap.docs.map((d) => {
              const r = d.data() as Record<string, unknown>;
              return {
                id: String(r.id || d.id),
                email: String(r.email || ''),
                portalRole: typeof r.portalRole === 'string' ? (r.portalRole as UserRole) : undefined,
                reason: typeof r.reason === 'string' ? r.reason : undefined,
                status: (r.status as PasswordResetRequest['status']) || 'Pending',
                processedBy: typeof r.processedBy === 'string' ? r.processedBy : undefined,
                adminNotes: typeof r.adminNotes === 'string' ? r.adminNotes : undefined,
                createdAt: formatDateLabel(r.createdAt),
                updatedAt: r.updatedAt ? formatDateLabel(r.updatedAt) : undefined,
              };
            });
            localStorage.setItem(STORAGE_KEYS.PASSWORD_RESET_REQUESTS, JSON.stringify(mappedResets));
          }
        }
      }

      notifyListeners();
    } catch (err) {
      console.error('Firebase sync warning:', err);
    }
  },

  // --- Firebase Authentication Module ---
  auth: {
    isCloudAuthenticated(): boolean {
      return isVerifiedUserSession(authUserState || auth.currentUser);
    },

    isAuthenticated(): boolean {
      return isVerifiedUserSession(authUserState || auth.currentUser);
    },

    isSuperAdmin(): boolean {
      return isBootstrapAdminUser(authUserState || auth.currentUser);
    },

    getAuthProviders(): string[] {
      const fbUser = authUserState || auth.currentUser;
      return fbUser?.providerData?.map((p) => p.providerId).filter(Boolean) || [];
    },

    getCloudUser() {
      return authUserState || auth.currentUser;
    },

    async signInWithGoogle(preferredRole?: UserRole): Promise<{ user?: User; error?: string }> {
      try {
        const cred = await signInWithPopup(auth, googleProvider);
        authUserState = cred.user;
        const profile = await ensureUserProfile(cred.user, preferredRole);
        if (profile.status === 'Suspended') {
          await firebaseSignOut(auth);
          authUserState = null;
          return {
            error: 'Your institutional account is currently suspended. Contact the Super Admin.',
          };
        }
        localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(profile));
        FirebaseService.attachPrivateRealtimeListeners(cred.user);
        await FirebaseService.syncFromCloud();
        notifyListeners();
        return { user: profile };
      } catch (err) {
        return { error: mapFirebaseAuthError(err, 'Google Sign-In failed.') };
      }
    },

    async signInWithOAuth(provider: 'google'): Promise<{ user?: User; error?: string }> {
      if (provider !== 'google') {
        return { error: 'Only Google Sign-In is supported.' };
      }
      return this.signInWithGoogle();
    },

    async signUp(params: {
      name: string;
      email: string;
      password: string;
      role?: UserRole;
    }): Promise<{
      requireEmailVerification: boolean;
      user?: User;
      error?: string;
    }> {
      const normalizedEmail = params.email.trim();
      if (!normalizedEmail || !params.password) {
        return { requireEmailVerification: false, error: 'Email and password are required.' };
      }
      if (params.password.length < 6) {
        return { requireEmailVerification: false, error: 'Password must be at least 6 characters long.' };
      }

      try {
        const cred = await createUserWithEmailAndPassword(auth, normalizedEmail, params.password);
        if (params.name.trim()) {
          await updateProfile(cred.user, { displayName: params.name.trim() });
        }
        await sendEmailVerification(cred.user);
        authUserState = cred.user;

        if (!cred.user.emailVerified) {
          return { requireEmailVerification: true };
        }

        const profile = await ensureUserProfile(cred.user, params.role);
        localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(profile));
        FirebaseService.attachPrivateRealtimeListeners(cred.user);
        await FirebaseService.syncFromCloud();
        notifyListeners();
        return { requireEmailVerification: false, user: profile };
      } catch (err) {
        return {
          requireEmailVerification: false,
          error: mapFirebaseAuthError(err, 'Account registration failed.'),
        };
      }
    },

    async verifyEmail(params?: {
      name?: string;
      role?: UserRole;
    }): Promise<{ user?: User; error?: string }> {
      const fbUser = auth.currentUser;
      if (!fbUser) {
        return { error: 'Please sign in first to verify your email address.' };
      }
      try {
        await reload(fbUser);
        if (!fbUser.emailVerified) {
          return {
            error:
              'Email address is not verified yet. Click the verification link sent to your inbox, then click "Confirm Verification".',
          };
        }
        if (params?.name?.trim() && !fbUser.displayName) {
          await updateProfile(fbUser, { displayName: params.name.trim() });
        }
        authUserState = fbUser;
        const profile = await ensureUserProfile(fbUser, params?.role);
        localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(profile));
        FirebaseService.attachPrivateRealtimeListeners(fbUser);
        await FirebaseService.syncFromCloud();
        notifyListeners();
        return { user: profile };
      } catch (err) {
        return { error: mapFirebaseAuthError(err, 'Unable to check verification status.') };
      }
    },

    async resendVerificationEmail(): Promise<{ error?: string }> {
      const fbUser = auth.currentUser;
      if (!fbUser) {
        return { error: 'Sign in with your email and password first so we can resend the link.' };
      }
      try {
        await sendEmailVerification(fbUser);
        return {};
      } catch (err) {
        return { error: mapFirebaseAuthError(err, 'Failed to send verification email.') };
      }
    },

    async changeOwnPassword(params: {
      currentPassword?: string;
      newPassword: string;
    }): Promise<{ success: boolean; error?: string }> {
      const fbUser = auth.currentUser;
      if (!fbUser || !fbUser.email) {
        return { success: false, error: 'You must be signed in to manage your password.' };
      }
      if (!params.newPassword || params.newPassword.length < 6) {
        return { success: false, error: 'New password must be at least 6 characters long.' };
      }

      const providers = fbUser.providerData.map((p) => p.providerId);
      const hasPasswordProvider = providers.includes('password');

      try {
        if (hasPasswordProvider) {
          if (!params.currentPassword) {
            return {
              success: false,
              error: 'Enter your current password to authorize this password change.',
            };
          }
          const credential = EmailAuthProvider.credential(fbUser.email, params.currentPassword);
          await reauthenticateWithCredential(fbUser, credential);
          await updatePassword(fbUser, params.newPassword);
        } else {
          await reauthenticateWithPopup(fbUser, googleProvider);
          const emailCred = EmailAuthProvider.credential(fbUser.email, params.newPassword);
          await linkWithCredential(fbUser, emailCred);
        }
        return { success: true };
      } catch (err) {
        return {
          success: false,
          error: mapFirebaseAuthError(err, 'Unable to update password.'),
        };
      }
    },

    async sendPasswordReset(email: string): Promise<{ error?: string }> {
      const targetEmail = email.trim();
      if (!targetEmail) {
        return { error: 'Enter an email address to send a password reset link.' };
      }
      try {
        await sendPasswordResetEmail(auth, targetEmail);
        return {};
      } catch (err) {
        return { error: mapFirebaseAuthError(err, 'Unable to send password reset email.') };
      }
    },

    async signInWithPassword(params: {
      email: string;
      password: string;
    }): Promise<{ user?: User; needsVerification?: boolean; error?: string }> {
      const normalizedEmail = params.email.trim();
      if (!normalizedEmail || !params.password) {
        return { error: 'Please enter both your email address and password.' };
      }
      try {
        const cred = await signInWithEmailAndPassword(auth, normalizedEmail, params.password);
        authUserState = cred.user;
        const profile = await ensureUserProfile(cred.user);
        if (profile.status === 'Suspended') {
          await firebaseSignOut(auth);
          authUserState = null;
          return {
            error: 'Your institutional account has been suspended. Contact the Super Admin.',
          };
        }
        if (!profile.isCloudAuthenticated) {
          return { needsVerification: true };
        }
        localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(profile));
        FirebaseService.attachPrivateRealtimeListeners(cred.user);
        await FirebaseService.syncFromCloud();
        notifyListeners();
        return { user: profile };
      } catch (err) {
        return { error: mapFirebaseAuthError(err, 'Invalid email or password.') };
      }
    },

    async signOut(): Promise<void> {
      try {
        await firebaseSignOut(auth);
      } catch {
        // Ignore network error during sign out
      }
      authUserState = null;
      isCurrentUserAdminMarker = false;
      isCurrentUserProvisionedActive = false;
      clearSnapshotList(privateSnapshots);
      localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(PUBLIC_VISITOR));
      notifyListeners();
    },
  },

  // --- Optimized Image / Document Assets (Stored directly in Firestore under 300KB rule limit) ---
  async uploadMediaAsset(
    file: File,
    folder = 'cms'
  ): Promise<{ url?: string; key?: string; isLocalFallback?: boolean; error?: string }> {
    try {
      const isLogo = folder === 'branding';
      const dataUrl = await compressFileToDataUrl(file, isLogo);
      return { url: dataUrl, isLocalFallback: false };
    } catch (err) {
      return {
        error: err instanceof Error ? err.message : 'Unable to process selected image file.',
      };
    }
  },

  async uploadApplicationDocument(
    file: File,
    _applicationRef = 'dossier'
  ): Promise<{ url?: string; key?: string; name?: string; error?: string }> {
    try {
      if (file.type.startsWith('image/')) {
        const dataUrl = await compressFileToDataUrl(file, false);
        return { name: file.name, url: dataUrl };
      }
      return { name: file.name };
    } catch {
      return { name: file.name };
    }
  },

  // --- One-Click Admin Publish of Current CMS Content to Cloud Firestore ---
  async publishAllContentToCloud(): Promise<{ success: boolean; error?: string }> {
    if (!isAdminSession()) {
      return {
        success: false,
        error:
          'Sign in with Google as Administrator (wilson.umoh@gmail.com) before publishing institutional CMS content to Firestore.',
      };
    }

    const s = this.getSettings();
    const h = this.getHeroConfig();
    const siteImgs = this.getSiteImages();
    const highlights = this.getHighlights();
    const programmes = this.getProgrammes();
    const metrics = this.getMetrics();
    const testimonials = this.getTestimonials();
    const news = this.getNewsAndEvents();
    const gallery = this.getGallery();
    const departments = this.getDepartments();
    const faculty = this.getFaculty();
    const library = this.getLibraryResources();
    const alumni = this.getAlumni();
    const competencies = this.getCompetencies();

    try {
      await writeDocument('institution_settings', 'default', buildSettingsPayload(s));
      await writeDocument('hero_config', 'default', buildHeroPayload(h));

      await Promise.all([
        ...Object.entries(siteImgs).map(([assetKey, imageUrl]) =>
          writeDocument('site_assets', assetKey, {
            assetKey: sanitizeId(assetKey),
            imageUrl: clipStr(imageUrl, 300000, DEFAULT_SITE_IMAGES.heroImage),
            category: assetKey.startsWith('clinical')
              ? 'clinical'
              : assetKey.startsWith('campusLife')
              ? 'hostels'
              : assetKey.startsWith('about')
              ? 'about'
              : assetKey.startsWith('tour')
              ? 'tour'
              : 'home',
            updatedAt: serverTimestamp(),
          })
        ),
        ...highlights.map((item, idx) =>
          writeDocument('quick_highlights', item.id, {
            id: sanitizeId(item.id),
            title: clipStr(item.title, 160),
            description: clipStr(item.description, 400),
            iconName: clipStr(item.iconName, 60, 'Activity'),
            sortOrder: idx,
            updatedAt: serverTimestamp(),
          })
        ),
        ...programmes.map((p) => writeDocument('programmes', p.id, buildProgrammePayload(p))),
        ...metrics.map((m, idx) =>
          writeDocument('metrics', m.id, {
            id: sanitizeId(m.id),
            value: clipStr(m.value, 40),
            label: clipStr(m.label, 120),
            sublabel: clipStr(m.sublabel, 200),
            iconName: clipStr(m.iconName, 60, 'Award'),
            sortOrder: idx,
            updatedAt: serverTimestamp(),
          })
        ),
        ...testimonials.map((t) =>
          writeDocument(
            'testimonials',
            t.id,
            stripEmptyKeys({
              id: sanitizeId(t.id),
              name: clipStr(t.name, 160),
              programme: clipStr(t.programme, 160),
              graduationYear: clipStr(t.graduationYear, 20),
              currentRole: clipStr(t.currentRole, 160),
              facility: clipStr(t.facility, 200),
              quote: clipStr(t.quote, 1500),
              avatarUrl: clipStr(t.avatarUrl, 300000, DEFAULT_TESTIMONIALS[0].avatarUrl),
              isDemoData: Boolean(t.isDemoData),
              updatedAt: serverTimestamp(),
            })
          )
        ),
        ...news.map((n) =>
          writeDocument(
            'news_events',
            n.id,
            stripEmptyKeys({
              id: sanitizeId(n.id),
              type: n.type,
              title: clipStr(n.title, 240),
              date: clipStr(n.date, 60),
              category: clipStr(n.category, 80),
              summary: clipStr(n.summary, 600),
              content: clipStr(n.content, 6000, n.summary),
              location: n.location ? clipStr(n.location, 200) : undefined,
              time: n.time ? clipStr(n.time, 100) : undefined,
              imageUrl: clipStr(n.imageUrl, 300000, DEFAULT_NEWS_EVENTS[0].imageUrl),
              featured: Boolean(n.featured),
              updatedAt: serverTimestamp(),
            })
          )
        ),
        ...gallery.map((g) =>
          writeDocument('gallery_items', g.id, {
            id: sanitizeId(g.id),
            title: clipStr(g.title, 200),
            category: g.category,
            imageUrl: clipStr(g.imageUrl, 300000, DEFAULT_GALLERY[0].imageUrl),
            caption: clipStr(g.caption, 600, g.title),
            updatedAt: serverTimestamp(),
          })
        ),
        ...departments.map((d) =>
          writeDocument('departments', d.id, {
            id: sanitizeId(d.id),
            name: clipStr(d.name, 160),
            code: clipStr(d.code, 24),
            hodName: clipStr(d.hodName, 160),
            hodTitle: clipStr(d.hodTitle, 160),
            description: clipStr(d.description, 1500),
            programmesOffered: d.programmesOffered.slice(0, 20),
            laboratories: d.laboratories.slice(0, 20),
            facultyCount: Number(d.facultyCount) || 0,
            studentCount: Number(d.studentCount) || 0,
            updatedAt: serverTimestamp(),
          })
        ),
        ...faculty.map((f) =>
          writeDocument('faculty_members', f.id, {
            id: sanitizeId(f.id),
            name: clipStr(f.name, 160),
            designation: clipStr(f.designation, 160),
            department: clipStr(f.department, 160),
            qualifications: clipStr(f.qualifications, 200),
            specialization: clipStr(f.specialization, 200),
            email: clipStr(f.email, 200),
            office: clipStr(f.office, 160),
            avatarUrl: clipStr(f.avatarUrl, 300000, DEFAULT_FACULTY[0].avatarUrl),
            bio: clipStr(f.bio, 2000),
            clinicalAffiliation: clipStr(f.clinicalAffiliation, 200),
            coursesTaught: f.coursesTaught.slice(0, 20),
            updatedAt: serverTimestamp(),
          })
        ),
        ...library.map((l) =>
          writeDocument(
            'library_resources',
            l.id,
            stripEmptyKeys({
              id: sanitizeId(l.id),
              title: clipStr(l.title, 240),
              authors: clipStr(l.authors, 240),
              category: clipStr(l.category, 100),
              isbn: clipStr(l.isbn, 60),
              shelfLocation: clipStr(l.shelfLocation, 120),
              totalCopies: Number(l.totalCopies) || 1,
              availableCopies: Math.max(0, Math.min(Number(l.availableCopies) || 0, Number(l.totalCopies) || 1)),
              accessType: l.accessType,
              databaseUrl: l.databaseUrl ? clipStr(l.databaseUrl, 500) : undefined,
              updatedAt: serverTimestamp(),
            })
          )
        ),
        ...alumni.map((a) =>
          writeDocument(
            'alumni_profiles',
            a.id,
            stripEmptyKeys({
              id: sanitizeId(a.id),
              name: clipStr(a.name, 160),
              graduationYear: clipStr(a.graduationYear, 20),
              programmeGraduated: clipStr(a.programmeGraduated, 160),
              currentRole: clipStr(a.currentRole, 160),
              employerHospital: clipStr(a.employerHospital, 200),
              country: clipStr(a.country, 100),
              licensingStatus: clipStr(a.licensingStatus, 120),
              verifiedTranscript: Boolean(a.verifiedTranscript),
              avatarUrl: clipStr(a.avatarUrl, 300000, DEFAULT_ALUMNI_PROFILES[0].avatarUrl),
              quote: a.quote ? clipStr(a.quote, 1000) : undefined,
              updatedAt: serverTimestamp(),
            })
          )
        ),
        ...competencies.map((c) =>
          writeDocument(
            'clinical_competencies',
            c.id,
            stripEmptyKeys({
              id: sanitizeId(c.id),
              code: clipStr(c.code, 40),
              title: clipStr(c.title, 200),
              category: c.category,
              requiredCount: Number(c.requiredCount) || 1,
              completedCount: Number(c.completedCount) || 0,
              status: c.status,
              verifiedDate: c.verifiedDate ? clipStr(c.verifiedDate, 40) : undefined,
              verifiedBy: c.verifiedBy ? clipStr(c.verifiedBy, 160) : undefined,
              updatedAt: serverTimestamp(),
            })
          )
        ),
      ]);

      return { success: true };
    } catch (err) {
      return {
        success: false,
        error: err instanceof Error ? err.message : 'Failed to publish CMS content to Firestore.',
      };
    }
  },

  // --- Institution Settings ---
  getSettings(): InstitutionSettings {
    const parsed = readJsonCache<InstitutionSettings>(STORAGE_KEYS.SETTINGS, DEFAULT_SETTINGS);
    if (!parsed.address || !parsed.address.includes('Udo Usoro')) {
      const upgraded = { ...DEFAULT_SETTINGS, ...parsed, address: DEFAULT_SETTINGS.address };
      localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(upgraded));
      return upgraded;
    }
    if (!parsed.whatsappNumber) {
      parsed.whatsappNumber = DEFAULT_SETTINGS.whatsappNumber;
    }
    return parsed;
  },

  updateSettings(settings: InstitutionSettings): void {
    const updated: InstitutionSettings = { ...settings };
    delete updated.logoKey;
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(updated));
    notifyListeners();

    if (isAdminSession()) {
      void writeDocument('institution_settings', 'default', buildSettingsPayload(updated));
    }
  },

  // --- Hero Section ---
  getHeroConfig(): HeroConfig {
    return readJsonCache<HeroConfig>(STORAGE_KEYS.HERO, DEFAULT_HERO);
  },

  updateHeroConfig(config: HeroConfig): void {
    const updated: HeroConfig = { ...config };
    delete updated.heroImageKey;
    localStorage.setItem(STORAGE_KEYS.HERO, JSON.stringify(updated));
    notifyListeners();

    if (isAdminSession()) {
      void writeDocument('hero_config', 'default', buildHeroPayload(updated));
    }
  },

  // --- Site & Page Cards Image Assets CMS ---
  getSiteImages(): SiteCardImages {
    const stored = readJsonCache<Partial<SiteCardImages>>(STORAGE_KEYS.SITE_IMAGES, DEFAULT_SITE_IMAGES);
    return { ...DEFAULT_SITE_IMAGES, ...stored };
  },

  saveSiteImages(images: SiteCardImages): void {
    localStorage.setItem(STORAGE_KEYS.SITE_IMAGES, JSON.stringify(images));
    notifyListeners();

    if (isAdminSession()) {
      void Promise.all(
        Object.entries(images).map(([assetKey, imageUrl]) =>
          writeDocument('site_assets', assetKey, {
            assetKey: sanitizeId(assetKey),
            imageUrl: clipStr(imageUrl, 300000, DEFAULT_SITE_IMAGES.heroImage),
            category: assetKey.startsWith('clinical')
              ? 'clinical'
              : assetKey.startsWith('campusLife')
              ? 'hostels'
              : assetKey.startsWith('about')
              ? 'about'
              : assetKey.startsWith('tour')
              ? 'tour'
              : 'home',
            updatedAt: serverTimestamp(),
          })
        )
      );
    }
  },

  resetSiteImages(): SiteCardImages {
    localStorage.setItem(STORAGE_KEYS.SITE_IMAGES, JSON.stringify(DEFAULT_SITE_IMAGES));
    this.saveSiteImages(DEFAULT_SITE_IMAGES);
    return DEFAULT_SITE_IMAGES;
  },

  // --- Quick Highlights Ribbon ---
  getHighlights(): QuickHighlight[] {
    return readJsonCache<QuickHighlight[]>(STORAGE_KEYS.HIGHLIGHTS, DEFAULT_HIGHLIGHTS);
  },

  updateHighlights(highlights: QuickHighlight[]): void {
    localStorage.setItem(STORAGE_KEYS.HIGHLIGHTS, JSON.stringify(highlights));
    notifyListeners();

    if (isAdminSession()) {
      void Promise.all(
        highlights.map((h, idx) =>
          writeDocument('quick_highlights', h.id, {
            id: sanitizeId(h.id),
            title: clipStr(h.title, 160),
            description: clipStr(h.description, 400),
            iconName: clipStr(h.iconName, 60, 'Activity'),
            sortOrder: idx,
            updatedAt: serverTimestamp(),
          })
        )
      );
    }
  },

  // --- Academic Programmes ---
  getProgrammes(): Programme[] {
    return readJsonCache<Programme[]>(STORAGE_KEYS.PROGRAMMES, DEFAULT_PROGRAMMES);
  },

  getProgrammeBySlug(slug: string): Programme | undefined {
    return this.getProgrammes().find((p) => p.slug === slug);
  },

  saveProgramme(programme: Programme): void {
    const itemToSave: Programme = { ...programme, id: sanitizeId(programme.id) };
    delete itemToSave.imageKey;
    const programmes = this.getProgrammes();
    const index = programmes.findIndex((p) => p.id === itemToSave.id);
    if (index >= 0) {
      programmes[index] = itemToSave;
    } else {
      programmes.push(itemToSave);
    }
    localStorage.setItem(STORAGE_KEYS.PROGRAMMES, JSON.stringify(programmes));
    notifyListeners();

    if (isAdminSession()) {
      void writeDocument('programmes', itemToSave.id, buildProgrammePayload(itemToSave));
    }
  },

  deleteProgramme(id: string): void {
    const safeId = sanitizeId(id);
    const programmes = this.getProgrammes().filter((p) => p.id !== safeId);
    localStorage.setItem(STORAGE_KEYS.PROGRAMMES, JSON.stringify(programmes));
    notifyListeners();

    if (isAdminSession()) {
      void (async () => {
        try {
          await deleteDoc(doc(db, 'programmes', safeId));
        } catch (err) {
          handleFirestoreError(err, OperationType.DELETE, `programmes/${safeId}`);
        }
      })();
    }
  },

  // --- Lead Form Enquiries ---
  getInquiries(): ProgrammeInquiry[] {
    return readJsonCache<ProgrammeInquiry[]>(STORAGE_KEYS.INQUIRIES, DEFAULT_INQUIRIES);
  },

  createInquiry(data: Omit<ProgrammeInquiry, 'id' | 'createdAt' | 'status'>): ProgrammeInquiry {
    const inquiries = this.getInquiries();
    const newId = `inq-${Date.now()}`;
    const newInquiry: ProgrammeInquiry = {
      ...data,
      id: newId,
      createdAt: new Date().toLocaleString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
      status: 'New',
    };
    inquiries.unshift(newInquiry);
    localStorage.setItem(STORAGE_KEYS.INQUIRIES, JSON.stringify(inquiries));
    notifyListeners();

    const payload = stripEmptyKeys({
      id: newId,
      userId: auth.currentUser?.uid,
      fullName: clipStr(newInquiry.fullName, 160, 'Prospective Applicant'),
      email: clipStr(newInquiry.email, 200),
      phone: clipStr(newInquiry.phone, 60, 'Not provided'),
      programmeId: clipStr(newInquiry.programmeId, 80, 'prog-1'),
      programmeName: clipStr(newInquiry.programmeName, 200, 'Nursing Science'),
      entryType: clipStr(newInquiry.entryType, 120, 'Direct Entry'),
      academicSession: clipStr(newInquiry.academicSession, 60, '2026/2027 Fall'),
      message: clipStr(newInquiry.message, 2000, 'Programme information enquiry'),
      status: 'New',
      notes: newInquiry.notes ? clipStr(newInquiry.notes, 1000) : undefined,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    void writeDocument('programme_inquiries', newId, payload, OperationType.CREATE);

    return newInquiry;
  },

  updateInquiryStatus(id: string, status: ProgrammeInquiry['status'], notes?: string): void {
    const inquiries = this.getInquiries();
    const inq = inquiries.find((i) => i.id === id);
    if (inq) {
      inq.status = status;
      if (notes !== undefined) inq.notes = notes;
      localStorage.setItem(STORAGE_KEYS.INQUIRIES, JSON.stringify(inquiries));
      notifyListeners();

      if (isVerifiedUserSession()) {
        const updateFields = stripEmptyKeys({
          status,
          notes: notes !== undefined ? clipStr(notes, 1000) : undefined,
          updatedAt: serverTimestamp(),
        });
        void updateDocument('programme_inquiries', id, updateFields);
      }
    }
  },

  updateInquiry(id: string, updates: Partial<ProgrammeInquiry>): void {
    const inquiries = this.getInquiries();
    const idx = inquiries.findIndex((i) => i.id === id);
    if (idx >= 0) {
      inquiries[idx] = { ...inquiries[idx], ...updates };
      localStorage.setItem(STORAGE_KEYS.INQUIRIES, JSON.stringify(inquiries));
      notifyListeners();

      if (isVerifiedUserSession()) {
        const updateFields = stripEmptyKeys({
          status: updates.status,
          notes: updates.notes !== undefined ? clipStr(updates.notes, 1000) : undefined,
          updatedAt: serverTimestamp(),
        });
        if (Object.keys(updateFields).length > 0) {
          void updateDocument('programme_inquiries', id, updateFields);
        }
      }
    }
  },

  // --- Admission Applications ---
  getApplications(): AdmissionApplication[] {
    return readJsonCache<AdmissionApplication[]>(STORAGE_KEYS.APPLICATIONS, DEFAULT_APPLICATIONS);
  },

  createApplication(appData: Partial<AdmissionApplication>): AdmissionApplication {
    const apps = this.getApplications();
    const appId = `APP-2026-${Math.floor(1000 + Math.random() * 9000)}-${Date.now().toString().slice(-3)}`;
    const newApp: AdmissionApplication = {
      id: appId,
      applicantId: appData.applicantId || auth.currentUser?.uid || `usr-${Date.now()}`,
      applicantName: appData.applicantName || 'Prospective Applicant',
      email: appData.email || auth.currentUser?.email || '',
      phone: appData.phone || 'Not provided',
      programmeId: appData.programmeId || 'prog-1',
      programmeName: appData.programmeName || 'Bachelor of Nursing Science (B.N.Sc.)',
      entryType: appData.entryType || 'Direct Entry',
      status: 'Submitted',
      submissionDate: new Date().toISOString().split('T')[0],
      educationHistory: (appData.educationHistory || []).slice(0, 10),
      uploadedDocuments: (
        appData.uploadedDocuments || [
          { name: 'Academic_Transcripts.pdf', type: 'Transcript', uploadedAt: 'Today', status: 'Pending' },
          { name: 'Identification_Card.pdf', type: 'ID Proof', uploadedAt: 'Today', status: 'Pending' },
        ]
      )
        .slice(0, 10)
        .map((d) =>
          stripEmptyKeys({
            name: d.name,
            type: d.type,
            fileUrl: d.fileUrl && d.fileUrl.length < 150000 ? d.fileUrl : undefined,
            uploadedAt: d.uploadedAt || 'Today',
            status: d.status || 'Pending',
          }) as AdmissionApplication['uploadedDocuments'][number]
        ),
      admissionRemarks: 'Application received. Pending initial verification by Admissions Office.',
    };
    apps.unshift(newApp);
    localStorage.setItem(STORAGE_KEYS.APPLICATIONS, JSON.stringify(apps));
    notifyListeners();

    const payload = stripEmptyKeys({
      id: newApp.id,
      userId: auth.currentUser?.uid,
      applicantId: clipStr(newApp.applicantId, 64),
      applicantName: clipStr(newApp.applicantName, 160, 'Prospective Applicant'),
      email: clipStr(newApp.email, 200),
      phone: clipStr(newApp.phone, 60, 'Not provided'),
      programmeId: clipStr(newApp.programmeId, 80),
      programmeName: clipStr(newApp.programmeName, 200),
      entryType: clipStr(newApp.entryType, 120),
      status: 'Submitted',
      submissionDate: clipStr(newApp.submissionDate, 40),
      educationHistory: newApp.educationHistory,
      uploadedDocuments: newApp.uploadedDocuments,
      admissionRemarks: clipStr(newApp.admissionRemarks, 1000),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    void writeDocument('admission_applications', newApp.id, payload, OperationType.CREATE);

    return newApp;
  },

  updateApplication(id: string, updates: Partial<AdmissionApplication>): void {
    const apps = this.getApplications();
    const index = apps.findIndex((a) => a.id === id);
    if (index >= 0) {
      apps[index] = { ...apps[index], ...updates };
      localStorage.setItem(STORAGE_KEYS.APPLICATIONS, JSON.stringify(apps));
      notifyListeners();

      if (isVerifiedUserSession()) {
        const updateFields = stripEmptyKeys({
          status: updates.status,
          interviewDate:
            updates.interviewDate !== undefined ? clipStr(updates.interviewDate, 80) : undefined,
          admissionRemarks:
            updates.admissionRemarks !== undefined
              ? clipStr(updates.admissionRemarks, 1000)
              : undefined,
          uploadedDocuments: updates.uploadedDocuments
            ? updates.uploadedDocuments.slice(0, 10).map((d) =>
                stripEmptyKeys({
                  name: d.name,
                  type: d.type,
                  fileUrl: d.fileUrl,
                  uploadedAt: d.uploadedAt,
                  status: d.status,
                })
              )
            : undefined,
          educationHistory: updates.educationHistory?.slice(0, 10),
          updatedAt: serverTimestamp(),
        });
        if (Object.keys(updateFields).length > 0) {
          void updateDocument('admission_applications', id, updateFields);
        }
      }
    }
  },

  // --- Clinical Logbook Management ---
  getLogbookEntries(): ClinicalLogbookEntry[] {
    return readJsonCache<ClinicalLogbookEntry[]>(STORAGE_KEYS.LOGBOOK, DEFAULT_LOGBOOK_ENTRIES);
  },

  addLogbookEntry(
    entry: Omit<ClinicalLogbookEntry, 'id' | 'verificationStatus'>
  ): ClinicalLogbookEntry {
    const entries = this.getLogbookEntries();
    const entryId = `log-${Date.now()}`;
    const newEntry: ClinicalLogbookEntry = {
      ...entry,
      id: entryId,
      verificationStatus: 'Pending Review',
    };
    entries.unshift(newEntry);
    localStorage.setItem(STORAGE_KEYS.LOGBOOK, JSON.stringify(entries));
    notifyListeners();

    const fbUser = auth.currentUser;
    if (fbUser && fbUser.emailVerified) {
      const payload = stripEmptyKeys({
        id: entryId,
        userId: fbUser.uid,
        studentId: clipStr(newEntry.studentId, 64, 'FCN-2024-089'),
        studentName: clipStr(newEntry.studentName, 160, fbUser.displayName || 'Nursing Student'),
        clinicalSite: clipStr(newEntry.clinicalSite, 200),
        wardUnit: clipStr(newEntry.wardUnit, 160),
        date: clipStr(newEntry.date, 40),
        hoursSpent: Math.max(0, Math.min(24, Number(newEntry.hoursSpent) || 1)),
        procedurePerformed: clipStr(newEntry.procedurePerformed, 300),
        patientCategory: newEntry.patientCategory,
        reflections: clipStr(newEntry.reflections, 2000),
        supervisorName: clipStr(newEntry.supervisorName, 160),
        verificationStatus: 'Pending Review',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      void writeDocument('clinical_logbook_entries', entryId, payload, OperationType.CREATE);
    }

    return newEntry;
  },

  verifyLogbookEntry(
    id: string,
    status: ClinicalLogbookEntry['verificationStatus'],
    feedback?: string
  ): void {
    const entries = this.getLogbookEntries();
    const item = entries.find((e) => e.id === id);
    if (item) {
      item.verificationStatus = status;
      if (feedback) item.instructorFeedback = feedback;
      localStorage.setItem(STORAGE_KEYS.LOGBOOK, JSON.stringify(entries));
      notifyListeners();

      if (isVerifiedUserSession()) {
        const updateFields = stripEmptyKeys({
          verificationStatus: status,
          instructorFeedback:
            feedback !== undefined ? clipStr(feedback, 1000) : undefined,
          updatedAt: serverTimestamp(),
        });
        void updateDocument('clinical_logbook_entries', id, updateFields);
      }
    }
  },

  // --- Competencies ---
  getCompetencies(): ClinicalCompetency[] {
    return readJsonCache<ClinicalCompetency[]>(STORAGE_KEYS.COMPETENCIES, DEFAULT_COMPETENCIES);
  },

  updateCompetency(id: string, updates: Partial<ClinicalCompetency>): void {
    const comps = this.getCompetencies();
    const index = comps.findIndex((c) => c.id === id);
    if (index >= 0) {
      comps[index] = { ...comps[index], ...updates };
      localStorage.setItem(STORAGE_KEYS.COMPETENCIES, JSON.stringify(comps));
      notifyListeners();

      if (isVerifiedUserSession()) {
        const updated = comps[index];
        const updateFields = stripEmptyKeys({
          completedCount: Number(updated.completedCount) || 0,
          status: updated.status,
          verifiedDate: updated.verifiedDate ? clipStr(updated.verifiedDate, 40) : undefined,
          verifiedBy: updated.verifiedBy ? clipStr(updated.verifiedBy, 160) : undefined,
          updatedAt: serverTimestamp(),
        });
        const fullFallback = stripEmptyKeys({
          id: sanitizeId(updated.id),
          code: clipStr(updated.code, 40),
          title: clipStr(updated.title, 200),
          category: updated.category,
          requiredCount: Number(updated.requiredCount) || 1,
          completedCount: Number(updated.completedCount) || 0,
          status: updated.status,
          verifiedDate: updated.verifiedDate ? clipStr(updated.verifiedDate, 40) : undefined,
          verifiedBy: updated.verifiedBy ? clipStr(updated.verifiedBy, 160) : undefined,
          updatedAt: serverTimestamp(),
        });
        void updateDocument('clinical_competencies', id, updateFields, fullFallback);
      }
    }
  },

  // --- Metrics ---
  getMetrics(): MetricStat[] {
    return readJsonCache<MetricStat[]>(STORAGE_KEYS.METRICS, DEFAULT_METRICS);
  },

  updateMetrics(metrics: MetricStat[]): void {
    localStorage.setItem(STORAGE_KEYS.METRICS, JSON.stringify(metrics));
    notifyListeners();

    if (isAdminSession()) {
      void Promise.all(
        metrics.map((m, idx) =>
          writeDocument('metrics', m.id, {
            id: sanitizeId(m.id),
            value: clipStr(m.value, 40),
            label: clipStr(m.label, 120),
            sublabel: clipStr(m.sublabel, 200),
            iconName: clipStr(m.iconName, 60, 'Award'),
            sortOrder: idx,
            updatedAt: serverTimestamp(),
          })
        )
      );
    }
  },

  // --- Testimonials ---
  getTestimonials(): Testimonial[] {
    return readJsonCache<Testimonial[]>(STORAGE_KEYS.TESTIMONIALS, DEFAULT_TESTIMONIALS);
  },

  saveTestimonials(testimonials: Testimonial[]): void {
    localStorage.setItem(STORAGE_KEYS.TESTIMONIALS, JSON.stringify(testimonials));
    notifyListeners();

    if (isAdminSession()) {
      void Promise.all(
        testimonials.map((t) =>
          writeDocument(
            'testimonials',
            t.id,
            stripEmptyKeys({
              id: sanitizeId(t.id),
              name: clipStr(t.name, 160),
              programme: clipStr(t.programme, 160),
              graduationYear: clipStr(t.graduationYear, 20),
              currentRole: clipStr(t.currentRole, 160),
              facility: clipStr(t.facility, 200),
              quote: clipStr(t.quote, 1500),
              avatarUrl: clipStr(t.avatarUrl, 300000, DEFAULT_TESTIMONIALS[0].avatarUrl),
              isDemoData: Boolean(t.isDemoData),
              updatedAt: serverTimestamp(),
            })
          )
        )
      );
    }
  },

  updateTestimonial(id: string, partial: Partial<Testimonial>): void {
    const list = this.getTestimonials().map((t) => (t.id === id ? { ...t, ...partial } : t));
    this.saveTestimonials(list);
  },

  // --- News & Events ---
  getNewsAndEvents(): NewsEventItem[] {
    return readJsonCache<NewsEventItem[]>(STORAGE_KEYS.NEWS_EVENTS, DEFAULT_NEWS_EVENTS);
  },

  saveNewsEvent(item: NewsEventItem): void {
    const itemToSave: NewsEventItem = { ...item, id: sanitizeId(item.id) };
    delete itemToSave.imageKey;
    const list = this.getNewsAndEvents();
    const idx = list.findIndex((i) => i.id === itemToSave.id);
    if (idx >= 0) {
      list[idx] = itemToSave;
    } else {
      list.unshift(itemToSave);
    }
    localStorage.setItem(STORAGE_KEYS.NEWS_EVENTS, JSON.stringify(list));
    notifyListeners();

    if (isAdminSession()) {
      void writeDocument(
        'news_events',
        itemToSave.id,
        stripEmptyKeys({
          id: itemToSave.id,
          type: itemToSave.type,
          title: clipStr(itemToSave.title, 240),
          date: clipStr(itemToSave.date, 60),
          category: clipStr(itemToSave.category, 80),
          summary: clipStr(itemToSave.summary, 600),
          content: clipStr(itemToSave.content, 6000, itemToSave.summary),
          location: itemToSave.location ? clipStr(itemToSave.location, 200) : undefined,
          time: itemToSave.time ? clipStr(itemToSave.time, 100) : undefined,
          imageUrl: clipStr(itemToSave.imageUrl, 300000, DEFAULT_NEWS_EVENTS[0].imageUrl),
          featured: Boolean(itemToSave.featured),
          updatedAt: serverTimestamp(),
        })
      );
    }
  },

  deleteNewsEvent(id: string): void {
    const safeId = sanitizeId(id);
    const list = this.getNewsAndEvents().filter((i) => i.id !== safeId);
    localStorage.setItem(STORAGE_KEYS.NEWS_EVENTS, JSON.stringify(list));
    notifyListeners();

    if (isAdminSession()) {
      void (async () => {
        try {
          await deleteDoc(doc(db, 'news_events', safeId));
        } catch (err) {
          handleFirestoreError(err, OperationType.DELETE, `news_events/${safeId}`);
        }
      })();
    }
  },

  // --- Gallery ---
  getGallery(): GalleryItem[] {
    return readJsonCache<GalleryItem[]>(STORAGE_KEYS.GALLERY, DEFAULT_GALLERY);
  },

  addGalleryItem(item: GalleryItem): void {
    this.saveGalleryItem(item);
  },

  saveGalleryItem(item: GalleryItem): void {
    const itemToSave: GalleryItem = { ...item, id: sanitizeId(item.id) };
    delete itemToSave.imageKey;
    const list = this.getGallery();
    const idx = list.findIndex((g) => g.id === itemToSave.id);
    if (idx >= 0) {
      list[idx] = itemToSave;
    } else {
      list.unshift(itemToSave);
    }
    localStorage.setItem(STORAGE_KEYS.GALLERY, JSON.stringify(list));
    notifyListeners();

    if (isAdminSession()) {
      void writeDocument('gallery_items', itemToSave.id, {
        id: itemToSave.id,
        title: clipStr(itemToSave.title, 200),
        category: itemToSave.category,
        imageUrl: clipStr(itemToSave.imageUrl, 300000, DEFAULT_GALLERY[0].imageUrl),
        caption: clipStr(itemToSave.caption, 600, itemToSave.title),
        updatedAt: serverTimestamp(),
      });
    }
  },

  deleteGalleryItem(id: string): void {
    const safeId = sanitizeId(id);
    const list = this.getGallery().filter((g) => g.id !== safeId);
    localStorage.setItem(STORAGE_KEYS.GALLERY, JSON.stringify(list));
    notifyListeners();

    if (isAdminSession()) {
      void (async () => {
        try {
          await deleteDoc(doc(db, 'gallery_items', safeId));
        } catch (err) {
          handleFirestoreError(err, OperationType.DELETE, `gallery_items/${safeId}`);
        }
      })();
    }
  },

  // --- Newsletter ---
  getSubscribers(): string[] {
    return readJsonCache<string[]>(STORAGE_KEYS.SUBSCRIBERS, [
      'alumni.relations@fcn.edu',
      'clinical.partners@healthnet.org',
    ]);
  },

  subscribeNewsletter(email: string): { success: boolean; message: string } {
    const normalized = email.trim().toLowerCase();
    const subscribers = this.getSubscribers();
    if (subscribers.includes(normalized)) {
      return { success: true, message: 'You are already subscribed to campus updates!' };
    }
    subscribers.push(normalized);
    localStorage.setItem(STORAGE_KEYS.SUBSCRIBERS, JSON.stringify(subscribers));

    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized)) {
      const subId = `sub-${Date.now()}`;
      void writeDocument(
        'newsletter_subscribers',
        subId,
        {
          id: subId,
          email: clipStr(normalized, 200),
          createdAt: serverTimestamp(),
        },
        OperationType.CREATE
      );
    }

    return { success: true, message: 'Thank you for subscribing to Fortune College updates.' };
  },

  // --- Current User Session ---
  getCurrentUser(): User {
    return readJsonCache<User>(STORAGE_KEYS.CURRENT_USER, PUBLIC_VISITOR);
  },

  setCurrentUser(user: User): void {
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
    notifyListeners();
  },

  // --- User Directory & Roles Management ---
  getUsers(): User[] {
    return readJsonCache<User[]>(STORAGE_KEYS.USERS, DEFAULT_USERS);
  },

  saveUser(user: User): User {
    const users = this.getUsers();
    const safeId = sanitizeId(user.id || `usr-${Date.now()}`);
    const index = users.findIndex((u) => u.id === safeId);
    const prevUser = index >= 0 ? users[index] : undefined;
    let updatedUser: User = {
      ...user,
      id: safeId,
      status: user.status || 'Active',
      joinedDate: user.joinedDate || new Date().toISOString().split('T')[0],
    };
    if (index >= 0) {
      users[index] = { ...users[index], ...updatedUser };
      updatedUser = users[index];
    } else {
      users.push(updatedUser);
    }
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
    notifyListeners();

    if (isAdminSession() && updatedUser.role !== 'public') {
      const updateFields = stripEmptyKeys({
        name: clipStr(updatedUser.name, 160),
        email: clipStr(updatedUser.email, 200),
        role: updatedUser.role,
        avatar: updatedUser.avatar ? clipStr(updatedUser.avatar, 300000) : undefined,
        title: updatedUser.title ? clipStr(updatedUser.title, 200) : undefined,
        studentId: updatedUser.studentId ? clipStr(updatedUser.studentId, 64) : undefined,
        applicantId: updatedUser.applicantId ? clipStr(updatedUser.applicantId, 64) : undefined,
        department: updatedUser.department ? clipStr(updatedUser.department, 160) : undefined,
        specialization: updatedUser.specialization
          ? clipStr(updatedUser.specialization, 200)
          : undefined,
        status: updatedUser.status || 'Active',
        joinedDate: updatedUser.joinedDate ? clipStr(updatedUser.joinedDate, 40) : undefined,
        updatedAt: serverTimestamp(),
      });
      const fullCreate = {
        uid: safeId,
        ...updateFields,
        createdAt: serverTimestamp(),
      };
      void updateDocument('user_profiles', safeId, updateFields, fullCreate);

      // Sync admins/{uid} marker when Super Admin assigns or revokes School Admin role
      if (isBootstrapAdminUser() && !safeId.startsWith('usr-')) {
        if (updatedUser.role === 'admin') {
          void writeDocument(
            'admins',
            safeId,
            {
              uid: safeId,
              email: clipStr(updatedUser.email, 200),
              createdAt: serverTimestamp(),
            },
            OperationType.CREATE
          );
        } else if (prevUser?.role === 'admin') {
          void deleteDoc(doc(db, 'admins', safeId)).catch(() => {
            // Ignore if marker does not exist
          });
        }
      }
    }

    return updatedUser;
  },

  async provisionStaffOrAdminUser(params: {
    user: Omit<User, 'id'>;
    password: string;
  }): Promise<{ user?: User; alreadyExists?: boolean; error?: string }> {
    if (!isAdminSession()) {
      return { error: 'Only an authorized Administrator can provision accounts.' };
    }
    if (params.user.role === 'admin' && !isBootstrapAdminUser()) {
      return { error: 'Only the Super Admin can create School Admin accounts.' };
    }
    const email = params.user.email.trim();
    if (!email || !params.password || params.password.length < 6) {
      return { error: 'Valid email and initial password (min 6 characters) are required.' };
    }

    try {
      const workerAuth = getProvisioningAuth();
      const cred = await createUserWithEmailAndPassword(workerAuth, email, params.password);
      if (params.user.name.trim()) {
        await updateProfile(cred.user, { displayName: params.user.name.trim() });
      }
      const realUid = cred.user.uid;
      await firebaseSignOut(workerAuth);

      const joinedDate = params.user.joinedDate || new Date().toISOString().split('T')[0];
      const profileDoc: User = {
        ...params.user,
        id: realUid,
        email,
        status: params.user.status || 'Active',
        joinedDate,
      };

      const firestorePayload = stripEmptyKeys({
        uid: realUid,
        name: clipStr(profileDoc.name, 160),
        email: clipStr(email, 200),
        role: profileDoc.role,
        avatar: profileDoc.avatar ? clipStr(profileDoc.avatar, 300000) : undefined,
        title: profileDoc.title ? clipStr(profileDoc.title, 200) : undefined,
        studentId: profileDoc.studentId ? clipStr(profileDoc.studentId, 64) : undefined,
        applicantId: profileDoc.applicantId ? clipStr(profileDoc.applicantId, 64) : undefined,
        department: profileDoc.department ? clipStr(profileDoc.department, 160) : undefined,
        specialization: profileDoc.specialization
          ? clipStr(profileDoc.specialization, 200)
          : undefined,
        status: profileDoc.status || 'Active',
        joinedDate: clipStr(joinedDate, 40),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });

      await setDoc(doc(db, 'user_profiles', realUid), firestorePayload);

      if (profileDoc.role === 'admin' && isBootstrapAdminUser()) {
        await setDoc(doc(db, 'admins', realUid), {
          uid: realUid,
          email: clipStr(email, 200),
          createdAt: serverTimestamp(),
        });
      }

      // Replace any seed placeholder entry for this email in local cache
      const currentUsers = this.getUsers().filter(
        (u) => u.id !== realUid && u.email.toLowerCase() !== email.toLowerCase()
      );
      currentUsers.unshift(profileDoc);
      localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(currentUsers));
      notifyListeners();

      return { user: profileDoc };
    } catch (err) {
      const code = (err as { code?: string })?.code || '';
      if (code === 'auth/email-already-in-use') {
        return {
          alreadyExists: true,
          error: `An account for ${email} already exists in Firebase Authentication.`,
        };
      }
      return {
        error: mapFirebaseAuthError(err, 'Unable to provision Firebase Auth account.'),
      };
    }
  },

  async provisionAllStaffTestAccounts(initialPassword: string): Promise<{
    created: string[];
    alreadyExists: string[];
    failed: Array<{ email: string; error: string }>;
  }> {
    if (!isBootstrapAdminUser()) {
      return {
        created: [],
        alreadyExists: [],
        failed: [
          {
            email: 'all',
            error: 'Only the Super Admin can batch-provision Staff & Governance logins.',
          },
        ],
      };
    }
    const staffRoster = DEFAULT_USERS.filter((u) => STAFF_AND_GOVERNANCE_ROLES.includes(u.role));
    const created: string[] = [];
    const alreadyExists: string[] = [];
    const failed: Array<{ email: string; error: string }> = [];

    for (const member of staffRoster) {
      const res = await this.provisionStaffOrAdminUser({
        user: {
          name: member.name,
          email: member.email,
          role: member.role,
          avatar: member.avatar,
          title: member.title,
          department: member.department,
          specialization: member.specialization,
          status: 'Active',
        },
        password: initialPassword,
      });

      if (res.user) {
        created.push(member.email);
      } else if (res.alreadyExists) {
        alreadyExists.push(member.email);
      } else {
        failed.push({ email: member.email, error: res.error || 'Provisioning failed.' });
        // Abort early if Email/Password sign-in provider itself is disabled
        if ((res.error || '').includes('Email/Password sign-in is not yet enabled')) {
          break;
        }
      }
    }

    return { created, alreadyExists, failed };
  },

  deleteUser(userId: string): void {
    const safeId = sanitizeId(userId);
    const users = this.getUsers().filter((u) => u.id !== safeId);
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
    notifyListeners();

    if (isAdminSession()) {
      void (async () => {
        try {
          await deleteDoc(doc(db, 'user_profiles', safeId));
          if (isBootstrapAdminUser()) {
            await deleteDoc(doc(db, 'admins', safeId)).catch(() => {
              // Ignore if not an admin
            });
          }
        } catch (err) {
          handleFirestoreError(err, OperationType.DELETE, `user_profiles/${safeId}`);
        }
      })();
    }
  },

  toggleUserStatus(userId: string): User | undefined {
    const users = this.getUsers();
    const user = users.find((u) => u.id === userId);
    if (user) {
      user.status = user.status === 'Suspended' ? 'Active' : 'Suspended';
      localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
      notifyListeners();

      if (isAdminSession()) {
        void updateDocument('user_profiles', userId, {
          status: user.status,
          updatedAt: serverTimestamp(),
        });
      }
      return user;
    }
    return undefined;
  },

  resetUsers(): User[] {
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(DEFAULT_USERS));
    notifyListeners();
    return DEFAULT_USERS;
  },

  getAvailablePresetUsers(): User[] {
    return this.getUsers();
  },

  // --- Super Admin Forgotten Password Reset Management ---
  getPasswordResetRequests(): PasswordResetRequest[] {
    return readJsonCache<PasswordResetRequest[]>(STORAGE_KEYS.PASSWORD_RESET_REQUESTS, []);
  },

  async submitPasswordResetRequest(params: {
    email: string;
    portalRole?: UserRole;
    reason?: string;
  }): Promise<{ success: boolean; error?: string }> {
    const cleanEmail = clipStr(params.email, 200);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      return { success: false, error: 'Please enter a valid email address.' };
    }
    const reqId = `prr-${Date.now()}-${Math.floor(100 + Math.random() * 900)}`;
    const payload = stripEmptyKeys({
      id: reqId,
      email: cleanEmail,
      portalRole: params.portalRole && params.portalRole !== 'public' ? clipStr(params.portalRole, 40) : undefined,
      reason: params.reason?.trim() ? clipStr(params.reason, 500) : undefined,
      status: 'Pending',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });

    try {
      await setDoc(doc(db, 'password_reset_requests', reqId), payload);
      return { success: true };
    } catch (err) {
      return {
        success: false,
        error: mapFirebaseAuthError(err, 'Unable to submit password reset request.'),
      };
    }
  },

  async sendAdminPasswordResetLink(
    email: string,
    requestId?: string
  ): Promise<{ success: boolean; error?: string }> {
    if (!isBootstrapAdminUser()) {
      return {
        success: false,
        error: 'Only the Super Admin can dispatch forgotten password resets.',
      };
    }
    const targetEmail = email.trim();
    if (!targetEmail) {
      return { success: false, error: 'Target user email is required.' };
    }
    try {
      await sendPasswordResetEmail(auth, targetEmail);
      if (requestId) {
        await this.updatePasswordResetRequestStatus(
          requestId,
          'Reset Link Sent',
          'Firebase password reset link dispatched by Super Admin.'
        );
      }
      return { success: true };
    } catch (err) {
      return {
        success: false,
        error: mapFirebaseAuthError(err, 'Failed to dispatch password reset email.'),
      };
    }
  },

  async updatePasswordResetRequestStatus(
    requestId: string,
    status: PasswordResetRequest['status'],
    adminNotes?: string
  ): Promise<void> {
    if (!isBootstrapAdminUser()) return;
    const safeId = sanitizeId(requestId);
    const processor = authUserState?.email || BOOTSTRAP_ADMIN_EMAIL;
    const list = this.getPasswordResetRequests().map((r) =>
      r.id === safeId
        ? {
            ...r,
            status,
            processedBy: processor,
            adminNotes: adminNotes ?? r.adminNotes,
            updatedAt: 'Just now',
          }
        : r
    );
    localStorage.setItem(STORAGE_KEYS.PASSWORD_RESET_REQUESTS, JSON.stringify(list));
    notifyListeners();

    const updateFields = stripEmptyKeys({
      status,
      processedBy: clipStr(processor, 200),
      adminNotes: adminNotes ? clipStr(adminNotes, 1000) : undefined,
      updatedAt: serverTimestamp(),
    });
    await updateDocument('password_reset_requests', safeId, updateFields);
  },

  async deletePasswordResetRequest(requestId: string): Promise<void> {
    if (!isBootstrapAdminUser()) return;
    const safeId = sanitizeId(requestId);
    const next = this.getPasswordResetRequests().filter((r) => r.id !== safeId);
    localStorage.setItem(STORAGE_KEYS.PASSWORD_RESET_REQUESTS, JSON.stringify(next));
    notifyListeners();
    try {
      await deleteDoc(doc(db, 'password_reset_requests', safeId));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `password_reset_requests/${safeId}`);
    }
  },

  // --- Student Academics ---
  getStudentCourses(): CourseRecord[] {
    return [
      {
        code: 'NUR 301',
        title: 'Medical-Surgical Nursing Practicum II',
        creditUnits: 4,
        semester: 'First Semester',
        grade: 'A',
        score: 88,
        status: 'Passed',
        lecturerName: 'Dr. Samuel Thorne',
        schedule: 'Mon & Wed 09:00 - 11:30',
      },
      {
        code: 'NUR 305',
        title: 'Clinical Pharmacology & Dosage Calculation',
        creditUnits: 3,
        semester: 'First Semester',
        grade: 'A-',
        score: 84,
        status: 'Passed',
        lecturerName: 'Dr. Samuel Thorne',
        schedule: 'Tue & Thu 10:00 - 11:30',
      },
      {
        code: 'NUR 308',
        title: 'Pediatric & Neonatal Nursing Care',
        creditUnits: 3,
        semester: 'Second Semester',
        status: 'Enrolled',
        lecturerName: 'Dr. Amina Bello',
        schedule: 'Tue 08:30 - 11:00',
      },
      {
        code: 'NUR 312',
        title: 'Maternal-Child Clinical Rotations',
        creditUnits: 4,
        semester: 'Second Semester',
        status: 'Enrolled',
        lecturerName: 'Dr. Amina Bello & Dr. Linda Morris',
        schedule: 'Thu & Fri Hospital Ward',
      },
      {
        code: 'NUR 320',
        title: 'Nursing Ethics & Healthcare Law',
        creditUnits: 2,
        semester: 'Second Semester',
        status: 'Enrolled',
        lecturerName: 'Prof. Arthur Vance',
        schedule: 'Mon 14:00 - 16:00',
      },
    ];
  },

  // --- Departments ---
  getDepartments(): DepartmentInfo[] {
    return readJsonCache<DepartmentInfo[]>(STORAGE_KEYS.DEPARTMENTS, DEFAULT_DEPARTMENTS);
  },

  // --- Faculty ---
  getFaculty(): FacultyMember[] {
    return readJsonCache<FacultyMember[]>(STORAGE_KEYS.FACULTY, DEFAULT_FACULTY);
  },

  saveFaculty(facultyMember: FacultyMember): void {
    const itemToSave: FacultyMember = { ...facultyMember, id: sanitizeId(facultyMember.id) };
    delete itemToSave.avatarKey;
    const list = this.getFaculty();
    const idx = list.findIndex((f) => f.id === itemToSave.id);
    if (idx >= 0) {
      list[idx] = itemToSave;
    } else {
      list.push(itemToSave);
    }
    localStorage.setItem(STORAGE_KEYS.FACULTY, JSON.stringify(list));
    notifyListeners();

    if (isVerifiedUserSession()) {
      void writeDocument('faculty_members', itemToSave.id, {
        id: itemToSave.id,
        name: clipStr(itemToSave.name, 160),
        designation: clipStr(itemToSave.designation, 160),
        department: clipStr(itemToSave.department, 160),
        qualifications: clipStr(itemToSave.qualifications, 200),
        specialization: clipStr(itemToSave.specialization, 200),
        email: clipStr(itemToSave.email, 200),
        office: clipStr(itemToSave.office, 160),
        avatarUrl: clipStr(itemToSave.avatarUrl, 300000, DEFAULT_FACULTY[0].avatarUrl),
        bio: clipStr(itemToSave.bio, 2000),
        clinicalAffiliation: clipStr(itemToSave.clinicalAffiliation, 200),
        coursesTaught: itemToSave.coursesTaught.slice(0, 20),
        updatedAt: serverTimestamp(),
      });
    }
  },

  // --- Examinations & CGPA Audit ---
  getExams(): ExamRecord[] {
    return readJsonCache<ExamRecord[]>(STORAGE_KEYS.EXAMS, DEFAULT_EXAMS);
  },

  updateExam(id: string, updates: Partial<ExamRecord>): void {
    const list = this.getExams();
    const idx = list.findIndex((e) => e.id === id);
    if (idx >= 0) {
      list[idx] = { ...list[idx], ...updates };
      localStorage.setItem(STORAGE_KEYS.EXAMS, JSON.stringify(list));
      notifyListeners();

      if (isVerifiedUserSession()) {
        const updated = list[idx];
        const updateFields = stripEmptyKeys({
          continuousAssessment: Number(updated.continuousAssessment) || 0,
          examScore: Number(updated.examScore) || 0,
          totalScore: Number(updated.totalScore) || 0,
          grade: updated.grade,
          gradePoint: Number(updated.gradePoint) || 0,
          status: updated.status,
          updatedAt: serverTimestamp(),
        });
        const fullFallback = {
          id: sanitizeId(updated.id),
          studentId: clipStr(updated.studentId, 64),
          studentName: clipStr(updated.studentName, 160),
          courseCode: clipStr(updated.courseCode, 40),
          courseTitle: clipStr(updated.courseTitle, 200),
          continuousAssessment: Number(updated.continuousAssessment) || 0,
          examScore: Number(updated.examScore) || 0,
          totalScore: Number(updated.totalScore) || 0,
          grade: updated.grade,
          gradePoint: Number(updated.gradePoint) || 0,
          semester: clipStr(updated.semester, 80),
          status: updated.status,
          updatedAt: serverTimestamp(),
        };
        void updateDocument('exam_records', id, updateFields, fullFallback);
      }
    }
  },

  getExamRecords(): ExamRecord[] {
    return this.getExams();
  },

  updateExamRecord(id: string, updates: Partial<ExamRecord>): void {
    this.updateExam(id, updates);
  },

  // --- Finance & Billing ---
  getInvoices(): FinanceInvoice[] {
    return readJsonCache<FinanceInvoice[]>(STORAGE_KEYS.FINANCE, DEFAULT_INVOICES);
  },

  payInvoice(id: string, amount: number): FinanceInvoice | undefined {
    const list = this.getInvoices();
    const inv = list.find((i) => i.id === id);
    if (inv) {
      inv.amountPaid += amount;
      if (inv.amountPaid >= inv.amountDue) {
        inv.status = 'Paid';
        inv.receiptNumber = `RCP-FCN-${Date.now().toString().slice(-5)}`;
        inv.paidAt = new Date().toISOString().split('T')[0];
      } else {
        inv.status = 'Partial';
      }
      localStorage.setItem(STORAGE_KEYS.FINANCE, JSON.stringify(list));
      notifyListeners();

      if (isVerifiedUserSession()) {
        const updateFields = stripEmptyKeys({
          amountPaid: Number(inv.amountPaid) || 0,
          status: inv.status,
          receiptNumber: inv.receiptNumber ? clipStr(inv.receiptNumber, 80) : undefined,
          paidAt: inv.paidAt ? clipStr(inv.paidAt, 40) : undefined,
          updatedAt: serverTimestamp(),
        });
        const fullFallback = stripEmptyKeys({
          id: sanitizeId(inv.id),
          studentId: clipStr(inv.studentId, 64),
          studentName: clipStr(inv.studentName, 160),
          session: clipStr(inv.session, 40),
          semester: clipStr(inv.semester, 80),
          feeType: inv.feeType,
          amountDue: Number(inv.amountDue) || 0,
          amountPaid: Number(inv.amountPaid) || 0,
          dueDate: clipStr(inv.dueDate, 40),
          status: inv.status,
          receiptNumber: inv.receiptNumber ? clipStr(inv.receiptNumber, 80) : undefined,
          paidAt: inv.paidAt ? clipStr(inv.paidAt, 40) : undefined,
          updatedAt: serverTimestamp(),
        });
        void updateDocument('finance_invoices', id, updateFields, fullFallback);
      }
      return inv;
    }
    return undefined;
  },

  // --- Health Sciences Library ---
  getLibraryResources(): LibraryResource[] {
    return readJsonCache<LibraryResource[]>(STORAGE_KEYS.LIBRARY, DEFAULT_LIBRARY_RESOURCES);
  },

  borrowBook(id: string): boolean {
    const list = this.getLibraryResources();
    const item = list.find((b) => b.id === id);
    if (item && item.availableCopies > 0) {
      item.availableCopies -= 1;
      localStorage.setItem(STORAGE_KEYS.LIBRARY, JSON.stringify(list));
      notifyListeners();

      if (isVerifiedUserSession()) {
        void updateDocument('library_resources', id, {
          availableCopies: item.availableCopies,
          updatedAt: serverTimestamp(),
        });
      }
      return true;
    }
    return false;
  },

  returnBook(id: string): void {
    const list = this.getLibraryResources();
    const item = list.find((b) => b.id === id);
    if (item && item.availableCopies < item.totalCopies) {
      item.availableCopies += 1;
      localStorage.setItem(STORAGE_KEYS.LIBRARY, JSON.stringify(list));
      notifyListeners();

      if (isVerifiedUserSession()) {
        void updateDocument('library_resources', id, {
          availableCopies: item.availableCopies,
          updatedAt: serverTimestamp(),
        });
      }
    }
  },

  // --- Student Affairs & Hostels ---
  getHostels(): HostelAllocation[] {
    return readJsonCache<HostelAllocation[]>(STORAGE_KEYS.HOSTELS, DEFAULT_HOSTEL_ALLOCATIONS);
  },

  allocateHostel(allocation: Omit<HostelAllocation, 'id'>): HostelAllocation {
    const list = this.getHostels();
    const allocId = `hst-${Date.now()}`;
    const created: HostelAllocation = {
      ...allocation,
      id: allocId,
    };
    list.push(created);
    localStorage.setItem(STORAGE_KEYS.HOSTELS, JSON.stringify(list));
    notifyListeners();

    if (isVerifiedUserSession()) {
      void writeDocument(
        'hostel_allocations',
        allocId,
        stripEmptyKeys({
          id: allocId,
          studentId: clipStr(created.studentId, 64),
          studentName: clipStr(created.studentName, 160),
          gender: created.gender,
          hallName: clipStr(created.hallName, 120),
          roomNumber: clipStr(created.roomNumber, 40),
          bedSpace: clipStr(created.bedSpace, 40),
          session: clipStr(created.session, 40),
          status: created.status,
          updatedAt: serverTimestamp(),
        }),
        OperationType.CREATE
      );
    }

    return created;
  },

  // --- Alumni Network ---
  getAlumni(): AlumniProfile[] {
    return readJsonCache<AlumniProfile[]>(STORAGE_KEYS.ALUMNI, DEFAULT_ALUMNI_PROFILES);
  },

  // --- Contact Messages ---
  getContactMessages(): ContactMessage[] {
    return readJsonCache<ContactMessage[]>(STORAGE_KEYS.CONTACT_MESSAGES, DEFAULT_CONTACT_MESSAGES);
  },

  sendContactMessage(msg: Omit<ContactMessage, 'id' | 'createdAt' | 'status'>): ContactMessage {
    const list = this.getContactMessages();
    const msgId = `msg-${Date.now()}`;
    const created: ContactMessage = {
      ...msg,
      id: msgId,
      createdAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
      status: 'New',
    };
    list.unshift(created);
    localStorage.setItem(STORAGE_KEYS.CONTACT_MESSAGES, JSON.stringify(list));
    notifyListeners();

    const payload = stripEmptyKeys({
      id: msgId,
      userId: auth.currentUser?.uid,
      name: clipStr(created.name, 160, 'Visitor'),
      email: clipStr(created.email, 200),
      phone: created.phone ? clipStr(created.phone, 60) : undefined,
      subject: clipStr(created.subject, 200, 'Campus Inquiry'),
      department: clipStr(created.department, 120, 'Admissions Office'),
      message: clipStr(created.message, 3000, 'General contact inquiry'),
      status: 'New',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    void writeDocument('contact_messages', msgId, payload, OperationType.CREATE);

    return created;
  },

  updateContactMessageStatus(id: string, status: ContactMessage['status']): void {
    const list = this.getContactMessages();
    const item = list.find((m) => m.id === id);
    if (item) {
      item.status = status;
      localStorage.setItem(STORAGE_KEYS.CONTACT_MESSAGES, JSON.stringify(list));
      notifyListeners();

      if (isVerifiedUserSession()) {
        void updateDocument('contact_messages', id, {
          status,
          updatedAt: serverTimestamp(),
        });
      }
    }
  },
};
