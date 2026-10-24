import { insforge, isInsForgeConfigured } from '../lib/insforgeClient';
import {
  InstitutionSettings,
  HeroConfig,
  SiteCardImages,
  QuickHighlight,
  Programme,
  ProgrammeInquiry,
  AdmissionApplication,
  ClinicalLogbookEntry,
  ClinicalCompetency,
  MetricStat,
  Testimonial,
  NewsEventItem,
  GalleryItem,
  User,
  UserRole,
  CourseRecord,
  FacultyMember,
  DepartmentInfo,
  ExamRecord,
  FinanceInvoice,
  LibraryResource,
  HostelAllocation,
  AlumniProfile,
  ContactMessage,
} from '../types';

const STORAGE_KEYS = {
  SETTINGS: 'fcn_settings',
  HERO: 'fcn_hero',
  SITE_IMAGES: 'fcn_site_images',
  SITE_IMAGE_KEYS: 'fcn_site_image_keys',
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
};

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// Realistic Institutional Default Data (Fallback before/alongside Cloud Sync)
const DEFAULT_SETTINGS: InstitutionSettings = {
  name: 'Fortune College of Nursing',
  motto: 'Excellence in Nursing Science, Compassionate Clinical Care',
  address: '#6 Udo Usoro Lane, Efiat Offot, P.M.B. 1012, Uyo. Akwa Ibom State. Nigeria.',
  phone: '+234 803 459 3220',
  whatsappNumber: '+234 803 459 3220',
  logoUrl: '',
  logoKey: '',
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
    studentId: 'STU-2024-001',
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
    studentId: 'STU-2024-001',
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
    avatar:
      'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=200',
  },
  {
    id: 'usr-parent',
    name: 'Chief & Mrs. Richard Jenkins',
    email: 'parent@fortunecollege.edu.ng',
    role: 'parent',
    title: 'Parent/Guardian of Sarah Jenkins (Year 3)',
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
    session: '2026/2027 Academic Session',
    semester: 'Second Semester',
    studentName: 'Sarah Jenkins',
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

// --- Subscribers & Cloud Session State ---
type ChangeListener = () => void;
const listeners = new Set<ChangeListener>();
let cloudSyncInitialized = false;
let cloudAuthUser: { id: string; email: string; name?: string | null; emailVerified?: boolean } | null = null;

function notifyListeners(): void {
  listeners.forEach((fn) => {
    try {
      fn();
    } catch {
      // Ignore subscriber errors
    }
  });
}

function getSiteImageKeyMap(): Record<string, string> {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.SITE_IMAGE_KEYS);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function setSiteImageKey(urlOrField: string, key: string): void {
  const map = getSiteImageKeyMap();
  map[urlOrField] = key;
  localStorage.setItem(STORAGE_KEYS.SITE_IMAGE_KEYS, JSON.stringify(map));
}

function resolveKeyForUrl(url?: string, fallbackKey?: string): string | null {
  if (fallbackKey) return fallbackKey;
  if (!url) return null;
  const map = getSiteImageKeyMap();
  return map[url] || null;
}

function formatDateLabel(iso?: string): string {
  if (!iso) return 'Recent';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

async function ensureUserProfile(
  authUser: { id: string; email: string; name?: string | null },
  preferredRole?: UserRole
): Promise<User> {
  const defaultName = authUser.name || authUser.email.split('@')[0] || 'College Member';
  if (!insforge) {
    return {
      id: authUser.id,
      name: defaultName,
      email: authUser.email,
      role: preferredRole && preferredRole !== 'public' ? preferredRole : 'applicant',
      isCloudAuthenticated: true,
    };
  }

  // 1. Check if profile already exists
  const { data: existing } = await insforge.database
    .from('user_profiles')
    .select(
      'id, name, email, role, avatar_url, avatar_key, title, student_id, applicant_id, department, specialization, status, joined_date'
    )
    .eq('id', authUser.id)
    .maybeSingle();

  if (existing) {
    return {
      id: existing.id,
      name: existing.name,
      email: existing.email,
      role: (existing.role as UserRole) || 'applicant',
      avatar: existing.avatar_url || undefined,
      avatarKey: existing.avatar_key || undefined,
      title: existing.title || undefined,
      studentId: existing.student_id || undefined,
      applicantId: existing.applicant_id || undefined,
      department: existing.department || undefined,
      specialization: existing.specialization || undefined,
      status: existing.status || 'Active',
      joinedDate: existing.joined_date || undefined,
      isCloudAuthenticated: true,
    };
  }

  // 2. Try first-user admin bootstrap (succeeds under RLS only when NOT public.has_any_admin())
  const { data: adminBootstrap, error: adminErr } = await insforge.database
    .from('user_profiles')
    .insert([
      {
        id: authUser.id,
        name: defaultName,
        email: authUser.email,
        role: 'admin',
        title: 'College Administrator',
        department: 'Office of the College Provost',
        status: 'Active',
      },
    ])
    .select(
      'id, name, email, role, avatar_url, avatar_key, title, student_id, applicant_id, department, specialization, status, joined_date'
    )
    .maybeSingle();

  if (!adminErr && adminBootstrap) {
    return {
      id: adminBootstrap.id,
      name: adminBootstrap.name,
      email: adminBootstrap.email,
      role: 'admin',
      title: adminBootstrap.title || undefined,
      department: adminBootstrap.department || undefined,
      status: 'Active',
      isCloudAuthenticated: true,
    };
  }

  // 3. Otherwise insert self-service role allowed by RLS ('applicant' | 'student' | 'parent' | 'alumni')
  const allowedSelfRoles: UserRole[] = ['applicant', 'student', 'parent', 'alumni'];
  const roleToInsert: UserRole =
    preferredRole && allowedSelfRoles.includes(preferredRole) ? preferredRole : 'applicant';

  const { data: created } = await insforge.database
    .from('user_profiles')
    .insert([
      {
        id: authUser.id,
        name: defaultName,
        email: authUser.email,
        role: roleToInsert,
        applicant_id: roleToInsert === 'applicant' ? `APP-2026-${Math.floor(1000 + Math.random() * 9000)}` : null,
        student_id: roleToInsert === 'student' ? `FCN-2026-${Math.floor(100 + Math.random() * 900)}` : null,
        status: 'Active',
      },
    ])
    .select(
      'id, name, email, role, avatar_url, avatar_key, title, student_id, applicant_id, department, specialization, status, joined_date'
    )
    .maybeSingle();

  return {
    id: authUser.id,
    name: created?.name || defaultName,
    email: authUser.email,
    role: (created?.role as UserRole) || roleToInsert,
    applicantId: created?.applicant_id || undefined,
    studentId: created?.student_id || undefined,
    status: 'Active',
    isCloudAuthenticated: true,
  };
}

export const InsForgeService = {
  // --- Subscription & Cloud Sync ---
  onChange(listener: ChangeListener): () => void {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },

  isCloudConfigured(): boolean {
    return isInsForgeConfigured;
  },

  async initCloudSync(): Promise<void> {
    if (!insforge) return;
    if (!cloudSyncInitialized) {
      cloudSyncInitialized = true;
      insforge.auth.onAuthStateChange((event) => {
        if (event === 'signedOut') {
          cloudAuthUser = null;
        }
      });
    }

    // 1. Hydrate authenticated session if present
    try {
      const { data } = await insforge.auth.getCurrentUser();
      if (data?.user) {
        cloudAuthUser = {
          id: data.user.id,
          email: data.user.email,
          name: (data.user as { name?: string | null }).name ?? null,
          emailVerified: data.user.emailVerified,
        };
        const profileUser = await ensureUserProfile(cloudAuthUser);
        localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(profileUser));
      } else {
        cloudAuthUser = null;
        const cached = this.getCurrentUser();
        if (cached.role !== 'public') {
          localStorage.setItem(
            STORAGE_KEYS.CURRENT_USER,
            JSON.stringify({
              id: 'usr-public',
              name: 'Prospective Visitor',
              email: '',
              role: 'public',
            })
          );
          notifyListeners();
        }
      }
    } catch {
      cloudAuthUser = null;
    }

    await this.syncFromCloud();
  },

  async syncFromCloud(): Promise<void> {
    if (!insforge) return;

    try {
      const [
        settingsRes,
        heroRes,
        assetsRes,
        highlightsRes,
        programmesRes,
        metricsRes,
        testimonialsRes,
        newsRes,
        galleryRes,
        departmentsRes,
        facultyRes,
        libraryRes,
        alumniRes,
      ] = await Promise.all([
        insforge.database
          .from('institution_settings')
          .select(
            'id, name, motto, address, phone, whatsapp_number, logo_url, logo_key, admissions_email, support_email, office_hours, emergency_contact, accreditation_text, founded_year'
          )
          .eq('id', 'default')
          .maybeSingle(),
        insforge.database
          .from('hero_config')
          .select(
            'id, badge, headline, subheadline, primary_cta_text, secondary_cta_text, feature1_title, feature1_desc, feature2_title, feature2_desc, feature3_title, feature3_desc, hero_image, hero_image_key'
          )
          .eq('id', 'default')
          .maybeSingle(),
        insforge.database
          .from('site_assets')
          .select('asset_key, image_url, storage_key, category')
          .limit(50),
        insforge.database
          .from('quick_highlights')
          .select('id, title, description, icon_name, sort_order')
          .order('sort_order', { ascending: true })
          .limit(20),
        insforge.database
          .from('programmes')
          .select(
            'id, slug, name, category, department, duration, entry_type, qualification, clinical_hours, description, entry_requirements, curriculum_overview, learning_outcomes, career_pathways, certification, is_popular, code, tuition, image_url, image_key'
          )
          .order('created_at', { ascending: true })
          .limit(50),
        insforge.database
          .from('metrics')
          .select('id, value, label, sublabel, icon_name, sort_order')
          .order('sort_order', { ascending: true })
          .limit(20),
        insforge.database
          .from('testimonials')
          .select(
            'id, name, programme, graduation_year, job_role, facility, quote, avatar_url, avatar_key, is_demo_data'
          )
          .order('created_at', { ascending: true })
          .limit(30),
        insforge.database
          .from('news_events')
          .select(
            'id, type, title, date_label, category, summary, content, location, time_label, image_url, image_key, featured'
          )
          .order('created_at', { ascending: false })
          .limit(50),
        insforge.database
          .from('gallery_items')
          .select('id, title, category, image_url, image_key, caption')
          .order('created_at', { ascending: false })
          .limit(60),
        insforge.database
          .from('departments')
          .select(
            'id, name, code, hod_name, hod_title, description, programmes_offered, laboratories, faculty_count, student_count'
          )
          .limit(25),
        insforge.database
          .from('faculty_members')
          .select(
            'id, name, designation, department, qualifications, specialization, email, office, avatar_url, avatar_key, bio, clinical_affiliation, courses_taught'
          )
          .limit(50),
        insforge.database
          .from('library_resources')
          .select(
            'id, title, authors, category, isbn, shelf_location, total_copies, available_copies, access_type, database_url'
          )
          .limit(100),
        insforge.database
          .from('alumni_profiles')
          .select(
            'id, name, graduation_year, programme_graduated, job_role, employer_hospital, country, licensing_status, verified_transcript, avatar_url, avatar_key, quote'
          )
          .limit(50),
      ]);

      if (settingsRes.data) {
        const s = settingsRes.data;
        const mapped: InstitutionSettings = {
          name: s.name,
          motto: s.motto,
          address: s.address,
          phone: s.phone,
          whatsappNumber: s.whatsapp_number || s.phone,
          logoUrl: s.logo_url || '',
          logoKey: s.logo_key || '',
          admissionsEmail: s.admissions_email,
          supportEmail: s.support_email,
          officeHours: s.office_hours,
          emergencyContact: s.emergency_contact,
          accreditationText: s.accreditation_text,
          foundedYear: s.founded_year || '1999',
        };
        localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(mapped));
      }

      if (heroRes.data) {
        const h = heroRes.data;
        const mapped: HeroConfig = {
          badge: h.badge,
          headline: h.headline,
          subheadline: h.subheadline,
          primaryCtaText: h.primary_cta_text,
          secondaryCtaText: h.secondary_cta_text,
          feature1Title: h.feature1_title,
          feature1Desc: h.feature1_desc,
          feature2Title: h.feature2_title,
          feature2Desc: h.feature2_desc,
          feature3Title: h.feature3_title,
          feature3Desc: h.feature3_desc,
          heroImage: h.hero_image || DEFAULT_HERO.heroImage,
          heroImageKey: h.hero_image_key || undefined,
        };
        localStorage.setItem(STORAGE_KEYS.HERO, JSON.stringify(mapped));
      }

      if (assetsRes.data && assetsRes.data.length > 0) {
        const currentImages = { ...DEFAULT_SITE_IMAGES };
        for (const row of assetsRes.data) {
          if (row.asset_key in currentImages) {
            (currentImages as Record<string, string>)[row.asset_key] = row.image_url;
          }
          if (row.storage_key) {
            setSiteImageKey(row.image_url, row.storage_key);
          }
        }
        localStorage.setItem(STORAGE_KEYS.SITE_IMAGES, JSON.stringify(currentImages));
      }

      if (highlightsRes.data && highlightsRes.data.length > 0) {
        const mapped: QuickHighlight[] = highlightsRes.data.map((r: any) => ({
          id: r.id,
          title: r.title,
          description: r.description,
          iconName: r.icon_name,
        }));
        localStorage.setItem(STORAGE_KEYS.HIGHLIGHTS, JSON.stringify(mapped));
      }

      if (programmesRes.data && programmesRes.data.length > 0) {
        const mapped: Programme[] = programmesRes.data.map((p: any) => ({
          id: p.id,
          slug: p.slug,
          name: p.name,
          category: p.category,
          department: p.department,
          duration: p.duration,
          entryType: p.entry_type,
          qualification: p.qualification,
          clinicalHours: Number(p.clinical_hours) || 0,
          description: p.description,
          entryRequirements: p.entry_requirements || [],
          curriculumOverview: p.curriculum_overview || [],
          learningOutcomes: p.learning_outcomes || [],
          careerPathways: p.career_pathways || [],
          certification: p.certification,
          isPopular: Boolean(p.is_popular),
          code: p.code || undefined,
          tuition: p.tuition || undefined,
          imageUrl: p.image_url || undefined,
          imageKey: p.image_key || undefined,
        }));
        localStorage.setItem(STORAGE_KEYS.PROGRAMMES, JSON.stringify(mapped));
      }

      if (metricsRes.data && metricsRes.data.length > 0) {
        const mapped: MetricStat[] = metricsRes.data.map((m: any) => ({
          id: m.id,
          value: m.value,
          label: m.label,
          sublabel: m.sublabel,
          iconName: m.icon_name,
        }));
        localStorage.setItem(STORAGE_KEYS.METRICS, JSON.stringify(mapped));
      }

      if (testimonialsRes.data && testimonialsRes.data.length > 0) {
        const mapped: Testimonial[] = testimonialsRes.data.map((t: any) => ({
          id: t.id,
          name: t.name,
          programme: t.programme,
          graduationYear: t.graduation_year,
          currentRole: t.job_role,
          facility: t.facility,
          quote: t.quote,
          avatarUrl: t.avatar_url,
          avatarKey: t.avatar_key || undefined,
          isDemoData: Boolean(t.is_demo_data),
        }));
        localStorage.setItem(STORAGE_KEYS.TESTIMONIALS, JSON.stringify(mapped));
      }

      if (newsRes.data && newsRes.data.length > 0) {
        const mapped: NewsEventItem[] = newsRes.data.map((n: any) => ({
          id: n.id,
          type: n.type,
          title: n.title,
          date: n.date_label,
          category: n.category,
          summary: n.summary,
          content: n.content,
          location: n.location || undefined,
          time: n.time_label || undefined,
          imageUrl: n.image_url,
          imageKey: n.image_key || undefined,
          featured: Boolean(n.featured),
        }));
        localStorage.setItem(STORAGE_KEYS.NEWS_EVENTS, JSON.stringify(mapped));
      }

      if (galleryRes.data && galleryRes.data.length > 0) {
        const mapped: GalleryItem[] = galleryRes.data.map((g: any) => ({
          id: g.id,
          title: g.title,
          category: g.category,
          imageUrl: g.image_url,
          imageKey: g.image_key || undefined,
          caption: g.caption,
        }));
        localStorage.setItem(STORAGE_KEYS.GALLERY, JSON.stringify(mapped));
      }

      if (departmentsRes.data && departmentsRes.data.length > 0) {
        const mapped: DepartmentInfo[] = departmentsRes.data.map((d: any) => ({
          id: d.id,
          name: d.name,
          code: d.code,
          hodName: d.hod_name,
          hodTitle: d.hod_title,
          description: d.description,
          programmesOffered: d.programmes_offered || [],
          laboratories: d.laboratories || [],
          facultyCount: Number(d.faculty_count) || 0,
          studentCount: Number(d.student_count) || 0,
        }));
        localStorage.setItem(STORAGE_KEYS.DEPARTMENTS, JSON.stringify(mapped));
      }

      if (facultyRes.data && facultyRes.data.length > 0) {
        const mapped: FacultyMember[] = facultyRes.data.map((f: any) => ({
          id: f.id,
          name: f.name,
          designation: f.designation,
          department: f.department,
          qualifications: f.qualifications,
          specialization: f.specialization,
          email: f.email,
          office: f.office,
          avatarUrl: f.avatar_url,
          avatarKey: f.avatar_key || undefined,
          bio: f.bio,
          clinicalAffiliation: f.clinical_affiliation,
          coursesTaught: f.courses_taught || [],
        }));
        localStorage.setItem(STORAGE_KEYS.FACULTY, JSON.stringify(mapped));
      }

      if (libraryRes.data && libraryRes.data.length > 0) {
        const mapped: LibraryResource[] = libraryRes.data.map((l: any) => ({
          id: l.id,
          title: l.title,
          authors: l.authors,
          category: l.category,
          isbn: l.isbn,
          shelfLocation: l.shelf_location,
          totalCopies: Number(l.total_copies) || 1,
          availableCopies: Number(l.available_copies) || 0,
          accessType: l.access_type,
          databaseUrl: l.database_url || undefined,
        }));
        localStorage.setItem(STORAGE_KEYS.LIBRARY, JSON.stringify(mapped));
      }

      if (alumniRes.data && alumniRes.data.length > 0) {
        const mapped: AlumniProfile[] = alumniRes.data.map((a: any) => ({
          id: a.id,
          name: a.name,
          graduationYear: a.graduation_year,
          programmeGraduated: a.programme_graduated,
          currentRole: a.job_role,
          employerHospital: a.employer_hospital,
          country: a.country,
          licensingStatus: a.licensing_status,
          verifiedTranscript: Boolean(a.verified_transcript),
          avatarUrl: a.avatar_url,
          avatarKey: a.avatar_key || undefined,
          quote: a.quote || undefined,
        }));
        localStorage.setItem(STORAGE_KEYS.ALUMNI, JSON.stringify(mapped));
      }

      // Authenticated role-scoped queries
      if (cloudAuthUser) {
        const [
          profilesRes,
          inquiriesRes,
          contactsRes,
          appsRes,
          logbookRes,
          compRes,
          examsRes,
          invoicesRes,
          hostelsRes,
        ] = await Promise.all([
          insforge.database
            .from('user_profiles')
            .select(
              'id, name, email, role, avatar_url, avatar_key, title, student_id, applicant_id, department, specialization, status, joined_date'
            )
            .limit(100),
          insforge.database
            .from('programme_inquiries')
            .select(
              'id, full_name, email, phone, programme_id, programme_name, entry_type, academic_session, message, status, notes, created_at'
            )
            .order('created_at', { ascending: false })
            .limit(100),
          insforge.database
            .from('contact_messages')
            .select('id, name, email, phone, subject, department, message, status, created_at')
            .order('created_at', { ascending: false })
            .limit(100),
          insforge.database
            .from('admission_applications')
            .select(
              'id, applicant_id, applicant_name, email, phone, programme_id, programme_name, entry_type, status, submission_date, interview_date, admission_remarks, application_education_history(institution, qualification, year_completed), application_documents(name, doc_type, file_url, file_key, uploaded_at, status)'
            )
            .order('created_at', { ascending: false })
            .limit(100),
          insforge.database
            .from('clinical_logbook_entries')
            .select(
              'id, student_id, student_name, clinical_site, ward_unit, entry_date, hours_spent, procedure_performed, patient_category, reflections, supervisor_name, verification_status, instructor_feedback'
            )
            .order('created_at', { ascending: false })
            .limit(100),
          insforge.database
            .from('clinical_competencies')
            .select(
              'id, code, title, category, required_count, completed_count, status, verified_date, verified_by'
            )
            .limit(50),
          insforge.database
            .from('exam_records')
            .select(
              'id, student_id, student_name, course_code, course_title, continuous_assessment, exam_score, total_score, grade, grade_point, semester, status'
            )
            .limit(100),
          insforge.database
            .from('finance_invoices')
            .select(
              'id, student_id, student_name, session, semester, fee_type, amount_due, amount_paid, due_date, status, receipt_number, paid_at'
            )
            .limit(100),
          insforge.database
            .from('hostel_allocations')
            .select(
              'id, student_id, student_name, gender, hall_name, room_number, bed_space, session, status'
            )
            .limit(100),
        ]);

        if (profilesRes.data && profilesRes.data.length > 0) {
          const cloudProfiles: User[] = profilesRes.data.map((u: any) => ({
            id: u.id,
            name: u.name,
            email: u.email,
            role: u.role as UserRole,
            avatar: u.avatar_url || undefined,
            avatarKey: u.avatar_key || undefined,
            title: u.title || undefined,
            studentId: u.student_id || undefined,
            applicantId: u.applicant_id || undefined,
            department: u.department || undefined,
            specialization: u.specialization || undefined,
            status: u.status || 'Active',
            joinedDate: u.joined_date || undefined,
            isCloudAuthenticated: u.id === cloudAuthUser?.id,
          }));
          // Merge cloud profiles at top while retaining demo portal test personas with non-colliding IDs
          const cloudEmails = new Set(cloudProfiles.map((p) => p.email.toLowerCase()));
          const merged = [
            ...cloudProfiles,
            ...DEFAULT_USERS.filter((d) => !cloudEmails.has(d.email.toLowerCase())),
          ];
          localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(merged));
        }

        if (inquiriesRes.data && inquiriesRes.data.length > 0) {
          const mapped: ProgrammeInquiry[] = inquiriesRes.data.map((i: any) => ({
            id: i.id,
            fullName: i.full_name,
            email: i.email,
            phone: i.phone,
            programmeId: i.programme_id,
            programmeName: i.programme_name,
            entryType: i.entry_type,
            academicSession: i.academic_session,
            message: i.message,
            createdAt: formatDateLabel(i.created_at),
            status: i.status,
            notes: i.notes || undefined,
          }));
          localStorage.setItem(STORAGE_KEYS.INQUIRIES, JSON.stringify(mapped));
        }

        if (contactsRes.data && contactsRes.data.length > 0) {
          const mapped: ContactMessage[] = contactsRes.data.map((c: any) => ({
            id: c.id,
            name: c.name,
            email: c.email,
            phone: c.phone || '',
            subject: c.subject,
            department: c.department,
            message: c.message,
            createdAt: formatDateLabel(c.created_at),
            status: c.status,
          }));
          localStorage.setItem(STORAGE_KEYS.CONTACT_MESSAGES, JSON.stringify(mapped));
        }

        if (appsRes.data && appsRes.data.length > 0) {
          const mapped: AdmissionApplication[] = appsRes.data.map((a: any) => ({
            id: a.id,
            applicantId: a.applicant_id,
            applicantName: a.applicant_name,
            email: a.email,
            phone: a.phone,
            programmeId: a.programme_id,
            programmeName: a.programme_name,
            entryType: a.entry_type,
            status: a.status,
            submissionDate: String(a.submission_date),
            educationHistory: (a.application_education_history || []).map((e: any) => ({
              institution: e.institution,
              qualification: e.qualification,
              yearCompleted: e.year_completed,
            })),
            uploadedDocuments: (a.application_documents || []).map((d: any) => ({
              name: d.name,
              type: d.doc_type,
              fileUrl: d.file_url || undefined,
              fileKey: d.file_key || undefined,
              uploadedAt: d.uploaded_at,
              status: d.status,
            })),
            interviewDate: a.interview_date || undefined,
            admissionRemarks: a.admission_remarks || undefined,
          }));
          localStorage.setItem(STORAGE_KEYS.APPLICATIONS, JSON.stringify(mapped));
        }

        if (logbookRes.data && logbookRes.data.length > 0) {
          const mapped: ClinicalLogbookEntry[] = logbookRes.data.map((l: any) => ({
            id: l.id,
            studentId: l.student_id,
            studentName: l.student_name,
            clinicalSite: l.clinical_site,
            wardUnit: l.ward_unit,
            date: l.entry_date,
            hoursSpent: Number(l.hours_spent) || 0,
            procedurePerformed: l.procedure_performed,
            patientCategory: l.patient_category,
            reflections: l.reflections,
            supervisorName: l.supervisor_name,
            verificationStatus: l.verification_status,
            instructorFeedback: l.instructor_feedback || undefined,
          }));
          localStorage.setItem(STORAGE_KEYS.LOGBOOK, JSON.stringify(mapped));
        }

        if (compRes.data && compRes.data.length > 0) {
          const mapped: ClinicalCompetency[] = compRes.data.map((c: any) => ({
            id: c.id,
            code: c.code,
            title: c.title,
            category: c.category,
            requiredCount: Number(c.required_count) || 1,
            completedCount: Number(c.completed_count) || 0,
            status: c.status,
            verifiedDate: c.verified_date || undefined,
            verifiedBy: c.verified_by || undefined,
          }));
          localStorage.setItem(STORAGE_KEYS.COMPETENCIES, JSON.stringify(mapped));
        }

        if (examsRes.data && examsRes.data.length > 0) {
          const mapped: ExamRecord[] = examsRes.data.map((e: any) => ({
            id: e.id,
            studentId: e.student_id,
            studentName: e.student_name,
            courseCode: e.course_code,
            courseTitle: e.course_title,
            continuousAssessment: Number(e.continuous_assessment) || 0,
            examScore: Number(e.exam_score) || 0,
            totalScore: Number(e.total_score) || 0,
            grade: e.grade,
            gradePoint: Number(e.grade_point) || 0,
            semester: e.semester,
            status: e.status,
          }));
          localStorage.setItem(STORAGE_KEYS.EXAMS, JSON.stringify(mapped));
        }

        if (invoicesRes.data && invoicesRes.data.length > 0) {
          const mapped: FinanceInvoice[] = invoicesRes.data.map((f: any) => ({
            id: f.id,
            studentId: f.student_id,
            studentName: f.student_name,
            session: f.session,
            semester: f.semester,
            feeType: f.fee_type,
            amountDue: Number(f.amount_due) || 0,
            amountPaid: Number(f.amount_paid) || 0,
            dueDate: f.due_date,
            status: f.status,
            receiptNumber: f.receipt_number || undefined,
            paidAt: f.paid_at || undefined,
          }));
          localStorage.setItem(STORAGE_KEYS.FINANCE, JSON.stringify(mapped));
        }

        if (hostelsRes.data && hostelsRes.data.length > 0) {
          const mapped: HostelAllocation[] = hostelsRes.data.map((h: any) => ({
            id: h.id,
            studentId: h.student_id,
            studentName: h.student_name,
            gender: h.gender,
            hallName: h.hall_name,
            roomNumber: h.room_number,
            bedSpace: h.bed_space,
            session: h.session,
            status: h.status,
          }));
          localStorage.setItem(STORAGE_KEYS.HOSTELS, JSON.stringify(mapped));
        }
      }

      notifyListeners();
    } catch {
      // Fall back silently to local institutional cache on transient offline errors
    }
  },

  // --- InsForge Authentication Module ---
  auth: {
    isAuthenticated(): boolean {
      return Boolean(cloudAuthUser);
    },

    getCloudUser() {
      return cloudAuthUser;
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
      if (!insforge) return { requireEmailVerification: false, error: 'InsForge backend is not configured.' };

      const { data, error } = await insforge.auth.signUp({
        name: params.name,
        email: params.email,
        password: params.password,
        redirectTo: window.location.origin,
      });

      if (error) {
        return { requireEmailVerification: false, error: error.message || 'Sign up failed.' };
      }

      if (data?.requireEmailVerification) {
        return { requireEmailVerification: true };
      }

      if (data?.user) {
        cloudAuthUser = {
          id: data.user.id,
          email: data.user.email,
          name: (data.user as { name?: string | null }).name ?? params.name,
          emailVerified: data.user.emailVerified,
        };
        const profile = await ensureUserProfile(cloudAuthUser, params.role);
        localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(profile));
        await InsForgeService.syncFromCloud();
        return { requireEmailVerification: false, user: profile };
      }

      return { requireEmailVerification: true };
    },

    async verifyEmail(params: {
      email: string;
      otp: string;
      name?: string;
      role?: UserRole;
    }): Promise<{ user?: User; error?: string }> {
      if (!insforge) return { error: 'InsForge backend is not configured.' };

      const { data, error } = await insforge.auth.verifyEmail({
        email: params.email,
        otp: params.otp.trim(),
      });

      if (error || !data?.user) {
        return { error: error?.message || 'Invalid or expired verification code.' };
      }

      cloudAuthUser = {
        id: data.user.id,
        email: data.user.email,
        name: (data.user as { name?: string | null }).name ?? params.name ?? null,
        emailVerified: true,
      };
      const profile = await ensureUserProfile(cloudAuthUser, params.role);
      localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(profile));
      await InsForgeService.syncFromCloud();
      return { user: profile };
    },

    async resendVerificationEmail(email: string): Promise<{ error?: string }> {
      if (!insforge) return { error: 'InsForge backend is not configured.' };
      const { error } = await insforge.auth.resendVerificationEmail({
        email,
        redirectTo: window.location.origin,
      });
      return { error: error?.message };
    },

    async signInWithPassword(params: {
      email: string;
      password: string;
    }): Promise<{ user?: User; needsVerification?: boolean; error?: string }> {
      if (!insforge) return { error: 'InsForge backend is not configured.' };

      const { data, error } = await insforge.auth.signInWithPassword({
        email: params.email,
        password: params.password,
      });

      if (error || !data?.user) {
        const needsVerification = error?.statusCode === 403;
        return {
          needsVerification,
          error: error?.message || 'Invalid email or password.',
        };
      }

      cloudAuthUser = {
        id: data.user.id,
        email: data.user.email,
        name: (data.user as { name?: string | null }).name ?? null,
        emailVerified: data.user.emailVerified,
      };
      const profile = await ensureUserProfile(cloudAuthUser);
      localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(profile));
      await InsForgeService.syncFromCloud();
      return { user: profile };
    },

    async signInWithOtp(email: string): Promise<{ error?: string }> {
      if (!insforge) return { error: 'InsForge backend is not configured.' };
      const { error } = await insforge.auth.signInWithOtp({ email });
      return { error: error?.message };
    },

    async verifyOtp(params: {
      email: string;
      otp: string;
      name?: string;
    }): Promise<{ user?: User; error?: string }> {
      if (!insforge) return { error: 'InsForge backend is not configured.' };
      const { data, error } = await insforge.auth.verifyOtp({
        email: params.email,
        otp: params.otp.trim(),
        name: params.name,
      });

      if (error || !data?.user) {
        return { error: error?.message || 'Invalid or expired one-time code.' };
      }

      cloudAuthUser = {
        id: data.user.id,
        email: data.user.email,
        name: (data.user as { name?: string | null }).name ?? params.name ?? null,
        emailVerified: true,
      };
      const profile = await ensureUserProfile(cloudAuthUser);
      localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(profile));
      await InsForgeService.syncFromCloud();
      return { user: profile };
    },

    async signInWithOAuth(provider: 'google' | 'github'): Promise<{ error?: string }> {
      if (!insforge) return { error: 'InsForge backend is not configured.' };
      const { error } = await insforge.auth.signInWithOAuth(provider, {
        redirectTo: window.location.origin,
      });
      return { error: error?.message };
    },

    async signOut(): Promise<void> {
      if (insforge) {
        await insforge.auth.signOut();
      }
      cloudAuthUser = null;
      const publicUser: User = {
        id: 'usr-public',
        name: 'Prospective Visitor',
        email: '',
        role: 'public',
      };
      localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(publicUser));
      notifyListeners();
    },
  },

  // --- InsForge Storage Uploads ('media' public bucket & 'documents' private bucket) ---
  async uploadMediaAsset(
    file: File,
    folder = 'cms'
  ): Promise<{ url?: string; key?: string; error?: string }> {
    if (!insforge) {
      return { error: 'InsForge backend is not configured.' };
    }
    if (!cloudAuthUser) {
      return {
        error: 'Sign in with your InsForge account (Admin/Staff) to upload files to cloud storage.',
      };
    }

    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '-');
    const storagePath = `${folder}/${Date.now()}-${safeName}`;
    const { data, error } = await insforge.storage.from('media').upload(storagePath, file);

    if (error || !data) {
      return { error: error?.message || 'Failed to upload image to InsForge Storage.' };
    }

    setSiteImageKey(data.url, data.key);
    return { url: data.url, key: data.key };
  },

  async uploadApplicationDocument(
    file: File,
    applicationRef = 'dossier'
  ): Promise<{ url?: string; key?: string; name?: string; error?: string }> {
    if (!insforge) {
      return { error: 'InsForge backend is not configured.' };
    }
    if (!cloudAuthUser) {
      return {
        error: 'Please sign in first to upload encrypted credential files to InsForge Storage.',
      };
    }

    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '-');
    const storagePath = `${cloudAuthUser.id}/${applicationRef}/${Date.now()}-${safeName}`;
    const { data, error } = await insforge.storage.from('documents').upload(storagePath, file);

    if (error || !data) {
      return { error: error?.message || 'Document upload failed.' };
    }

    return { url: data.url, key: data.key, name: file.name };
  },

  // --- One-Click Admin Publish of Current CMS Content to InsForge Cloud ---
  async publishAllContentToCloud(): Promise<{ success: boolean; error?: string }> {
    if (!insforge) return { success: false, error: 'InsForge client is not configured.' };
    if (!cloudAuthUser) {
      return {
        success: false,
        error: 'Please sign in with an InsForge Admin account before publishing to cloud.',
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

    const { error: settingsErr } = await insforge.database.from('institution_settings').upsert([
      {
        id: 'default',
        name: s.name,
        motto: s.motto,
        address: s.address,
        phone: s.phone,
        whatsapp_number: s.whatsappNumber || s.phone,
        logo_url: s.logoUrl || null,
        logo_key: resolveKeyForUrl(s.logoUrl, s.logoKey),
        admissions_email: s.admissionsEmail,
        support_email: s.supportEmail,
        office_hours: s.officeHours,
        emergency_contact: s.emergencyContact,
        accreditation_text: s.accreditationText,
        founded_year: s.foundedYear || '1999',
      },
    ]);

    if (settingsErr) {
      return {
        success: false,
        error: settingsErr.message || 'Admin permission required to publish institutional content.',
      };
    }

    await Promise.all([
      insforge.database.from('hero_config').upsert([
        {
          id: 'default',
          badge: h.badge,
          headline: h.headline,
          subheadline: h.subheadline,
          primary_cta_text: h.primaryCtaText,
          secondary_cta_text: h.secondaryCtaText,
          feature1_title: h.feature1Title,
          feature1_desc: h.feature1Desc,
          feature2_title: h.feature2Title,
          feature2_desc: h.feature2Desc,
          feature3_title: h.feature3Title,
          feature3_desc: h.feature3Desc,
          hero_image: h.heroImage || null,
          hero_image_key: resolveKeyForUrl(h.heroImage, h.heroImageKey),
        },
      ]),
      insforge.database.from('site_assets').upsert(
        Object.entries(siteImgs).map(([assetKey, imageUrl]) => ({
          asset_key: assetKey,
          image_url: imageUrl,
          storage_key: resolveKeyForUrl(imageUrl),
          category: assetKey.startsWith('clinical')
            ? 'clinical'
            : assetKey.startsWith('campusLife')
            ? 'hostels'
            : assetKey.startsWith('about')
            ? 'about'
            : assetKey.startsWith('tour')
            ? 'tour'
            : 'home',
        }))
      ),
      insforge.database.from('quick_highlights').upsert(
        highlights.map((item, idx) => ({
          id: item.id,
          title: item.title,
          description: item.description,
          icon_name: item.iconName,
          sort_order: idx,
        }))
      ),
      insforge.database.from('programmes').upsert(
        programmes.map((p) => ({
          id: p.id,
          slug: p.slug,
          name: p.name,
          category: p.category,
          department: p.department,
          duration: p.duration,
          entry_type: p.entryType,
          qualification: p.qualification,
          clinical_hours: p.clinicalHours,
          description: p.description,
          entry_requirements: p.entryRequirements,
          curriculum_overview: p.curriculumOverview,
          learning_outcomes: p.learningOutcomes,
          career_pathways: p.careerPathways,
          certification: p.certification,
          is_popular: Boolean(p.isPopular),
          code: p.code || null,
          tuition: p.tuition || null,
          image_url: p.imageUrl || null,
          image_key: resolveKeyForUrl(p.imageUrl, p.imageKey),
        }))
      ),
      insforge.database.from('metrics').upsert(
        metrics.map((m, idx) => ({
          id: m.id,
          value: m.value,
          label: m.label,
          sublabel: m.sublabel,
          icon_name: m.iconName,
          sort_order: idx,
        }))
      ),
      insforge.database.from('testimonials').upsert(
        testimonials.map((t) => ({
          id: t.id,
          name: t.name,
          programme: t.programme,
          graduation_year: t.graduationYear,
          job_role: t.currentRole,
          facility: t.facility,
          quote: t.quote,
          avatar_url: t.avatarUrl,
          avatar_key: resolveKeyForUrl(t.avatarUrl, t.avatarKey),
          is_demo_data: Boolean(t.isDemoData),
        }))
      ),
      insforge.database.from('news_events').upsert(
        news.map((n) => ({
          id: n.id,
          type: n.type,
          title: n.title,
          date_label: n.date,
          category: n.category,
          summary: n.summary,
          content: n.content,
          location: n.location || null,
          time_label: n.time || null,
          image_url: n.imageUrl,
          image_key: resolveKeyForUrl(n.imageUrl, n.imageKey),
          featured: Boolean(n.featured),
        }))
      ),
      insforge.database.from('gallery_items').upsert(
        gallery.map((g) => ({
          id: g.id,
          title: g.title,
          category: g.category,
          image_url: g.imageUrl,
          image_key: resolveKeyForUrl(g.imageUrl, g.imageKey),
          caption: g.caption,
        }))
      ),
      insforge.database.from('departments').upsert(
        departments.map((d) => ({
          id: d.id,
          name: d.name,
          code: d.code,
          hod_name: d.hodName,
          hod_title: d.hodTitle,
          description: d.description,
          programmes_offered: d.programmesOffered,
          laboratories: d.laboratories,
          faculty_count: d.facultyCount,
          student_count: d.studentCount,
        }))
      ),
      insforge.database.from('faculty_members').upsert(
        faculty.map((f) => ({
          id: f.id,
          name: f.name,
          designation: f.designation,
          department: f.department,
          qualifications: f.qualifications,
          specialization: f.specialization,
          email: f.email,
          office: f.office,
          avatar_url: f.avatarUrl,
          avatar_key: resolveKeyForUrl(f.avatarUrl, f.avatarKey),
          bio: f.bio,
          clinical_affiliation: f.clinicalAffiliation,
          courses_taught: f.coursesTaught,
        }))
      ),
      insforge.database.from('library_resources').upsert(
        library.map((l) => ({
          id: l.id,
          title: l.title,
          authors: l.authors,
          category: l.category,
          isbn: l.isbn,
          shelf_location: l.shelfLocation,
          total_copies: l.totalCopies,
          available_copies: l.availableCopies,
          access_type: l.accessType,
          database_url: l.databaseUrl || null,
        }))
      ),
      insforge.database.from('alumni_profiles').upsert(
        alumni.map((a) => ({
          id: a.id,
          name: a.name,
          graduation_year: a.graduationYear,
          programme_graduated: a.programmeGraduated,
          job_role: a.currentRole,
          employer_hospital: a.employerHospital,
          country: a.country,
          licensing_status: a.licensingStatus,
          verified_transcript: Boolean(a.verifiedTranscript),
          avatar_url: a.avatarUrl,
          avatar_key: resolveKeyForUrl(a.avatarUrl, a.avatarKey),
          quote: a.quote || null,
        }))
      ),
    ]);

    return { success: true };
  },

  // --- Institution Settings ---
  getSettings(): InstitutionSettings {
    const raw = localStorage.getItem(STORAGE_KEYS.SETTINGS);
    if (!raw) {
      localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(DEFAULT_SETTINGS));
      return DEFAULT_SETTINGS;
    }
    const parsed: InstitutionSettings = JSON.parse(raw);
    if (
      !parsed.address ||
      parsed.address.includes('Healthcare Boulevard') ||
      !parsed.address.includes('Udo Usoro')
    ) {
      parsed.address = '#6 Udo Usoro Lane, Efiat Offot, P.M.B. 1012, Uyo. Akwa Ibom State. Nigeria.';
      parsed.phone = '+234 803 459 3220';
      parsed.officeHours = 'Monday – Friday: 8:00 AM – 5:00 PM (WAT)';
      parsed.emergencyContact = 'Campus Clinical Unit: +234 802 399 1012';
      parsed.admissionsEmail = 'admissions@fortunecollege.edu.ng';
      parsed.supportEmail = 'registrar@fortunecollege.edu.ng';
      parsed.accreditationText =
        'Accredited by the Nursing & Midwifery Council of Nigeria (NMCN) & National Board for Technical Education (NBTE)';
      localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(parsed));
    }
    if (!parsed.whatsappNumber) {
      parsed.whatsappNumber = '+234 803 459 3220';
    }
    return parsed;
  },

  updateSettings(settings: InstitutionSettings): void {
    const resolvedLogoKey = resolveKeyForUrl(settings.logoUrl, settings.logoKey) || undefined;
    const updated: InstitutionSettings = { ...settings, logoKey: resolvedLogoKey };
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(updated));
    notifyListeners();

    if (insforge && cloudAuthUser) {
      void insforge.database.from('institution_settings').upsert([
        {
          id: 'default',
          name: updated.name,
          motto: updated.motto,
          address: updated.address,
          phone: updated.phone,
          whatsapp_number: updated.whatsappNumber || updated.phone,
          logo_url: updated.logoUrl || null,
          logo_key: resolvedLogoKey || null,
          admissions_email: updated.admissionsEmail,
          support_email: updated.supportEmail,
          office_hours: updated.officeHours,
          emergency_contact: updated.emergencyContact,
          accreditation_text: updated.accreditationText,
          founded_year: updated.foundedYear || '1999',
        },
      ]);
    }
  },

  // --- Hero Section ---
  getHeroConfig(): HeroConfig {
    const raw = localStorage.getItem(STORAGE_KEYS.HERO);
    if (!raw) {
      localStorage.setItem(STORAGE_KEYS.HERO, JSON.stringify(DEFAULT_HERO));
      return DEFAULT_HERO;
    }
    return JSON.parse(raw);
  },

  updateHeroConfig(config: HeroConfig): void {
    const resolvedHeroKey = resolveKeyForUrl(config.heroImage, config.heroImageKey) || undefined;
    const updated: HeroConfig = { ...config, heroImageKey: resolvedHeroKey };
    localStorage.setItem(STORAGE_KEYS.HERO, JSON.stringify(updated));
    notifyListeners();

    if (insforge && cloudAuthUser) {
      void insforge.database.from('hero_config').upsert([
        {
          id: 'default',
          badge: updated.badge,
          headline: updated.headline,
          subheadline: updated.subheadline,
          primary_cta_text: updated.primaryCtaText,
          secondary_cta_text: updated.secondaryCtaText,
          feature1_title: updated.feature1Title,
          feature1_desc: updated.feature1Desc,
          feature2_title: updated.feature2Title,
          feature2_desc: updated.feature2Desc,
          feature3_title: updated.feature3Title,
          feature3_desc: updated.feature3Desc,
          hero_image: updated.heroImage || null,
          hero_image_key: resolvedHeroKey || null,
        },
      ]);
    }
  },

  // --- Site & Page Cards Image Assets CMS ---
  getSiteImages(): SiteCardImages {
    const raw = localStorage.getItem(STORAGE_KEYS.SITE_IMAGES);
    if (!raw) {
      localStorage.setItem(STORAGE_KEYS.SITE_IMAGES, JSON.stringify(DEFAULT_SITE_IMAGES));
      return DEFAULT_SITE_IMAGES;
    }
    try {
      const parsed = JSON.parse(raw);
      return { ...DEFAULT_SITE_IMAGES, ...parsed };
    } catch {
      return DEFAULT_SITE_IMAGES;
    }
  },

  saveSiteImages(images: SiteCardImages): void {
    localStorage.setItem(STORAGE_KEYS.SITE_IMAGES, JSON.stringify(images));
    notifyListeners();

    if (insforge && cloudAuthUser) {
      const rows = Object.entries(images).map(([assetKey, imageUrl]) => ({
        asset_key: assetKey,
        image_url: imageUrl,
        storage_key: resolveKeyForUrl(imageUrl),
        category: assetKey.startsWith('clinical')
          ? 'clinical'
          : assetKey.startsWith('campusLife')
          ? 'hostels'
          : assetKey.startsWith('about')
          ? 'about'
          : assetKey.startsWith('tour')
          ? 'tour'
          : 'home',
      }));
      void insforge.database.from('site_assets').upsert(rows);
    }
  },

  resetSiteImages(): SiteCardImages {
    localStorage.setItem(STORAGE_KEYS.SITE_IMAGES, JSON.stringify(DEFAULT_SITE_IMAGES));
    this.saveSiteImages(DEFAULT_SITE_IMAGES);
    return DEFAULT_SITE_IMAGES;
  },

  // --- Quick Highlights Ribbon ---
  getHighlights(): QuickHighlight[] {
    const raw = localStorage.getItem(STORAGE_KEYS.HIGHLIGHTS);
    if (!raw) {
      localStorage.setItem(STORAGE_KEYS.HIGHLIGHTS, JSON.stringify(DEFAULT_HIGHLIGHTS));
      return DEFAULT_HIGHLIGHTS;
    }
    return JSON.parse(raw);
  },

  updateHighlights(highlights: QuickHighlight[]): void {
    localStorage.setItem(STORAGE_KEYS.HIGHLIGHTS, JSON.stringify(highlights));
    notifyListeners();

    if (insforge && cloudAuthUser) {
      void insforge.database.from('quick_highlights').upsert(
        highlights.map((h, idx) => ({
          id: h.id,
          title: h.title,
          description: h.description,
          icon_name: h.iconName,
          sort_order: idx,
        }))
      );
    }
  },

  // --- Academic Programmes ---
  getProgrammes(): Programme[] {
    const raw = localStorage.getItem(STORAGE_KEYS.PROGRAMMES);
    if (!raw) {
      localStorage.setItem(STORAGE_KEYS.PROGRAMMES, JSON.stringify(DEFAULT_PROGRAMMES));
      return DEFAULT_PROGRAMMES;
    }
    return JSON.parse(raw);
  },

  getProgrammeBySlug(slug: string): Programme | undefined {
    return this.getProgrammes().find((p) => p.slug === slug);
  },

  saveProgramme(programme: Programme): void {
    const resolvedKey = resolveKeyForUrl(programme.imageUrl, programme.imageKey) || undefined;
    const itemToSave: Programme = { ...programme, imageKey: resolvedKey };
    const programmes = this.getProgrammes();
    const index = programmes.findIndex((p) => p.id === itemToSave.id);
    if (index >= 0) {
      programmes[index] = itemToSave;
    } else {
      programmes.push(itemToSave);
    }
    localStorage.setItem(STORAGE_KEYS.PROGRAMMES, JSON.stringify(programmes));
    notifyListeners();

    if (insforge && cloudAuthUser) {
      void insforge.database.from('programmes').upsert([
        {
          id: itemToSave.id,
          slug: itemToSave.slug,
          name: itemToSave.name,
          category: itemToSave.category,
          department: itemToSave.department,
          duration: itemToSave.duration,
          entry_type: itemToSave.entryType,
          qualification: itemToSave.qualification,
          clinical_hours: itemToSave.clinicalHours,
          description: itemToSave.description,
          entry_requirements: itemToSave.entryRequirements,
          curriculum_overview: itemToSave.curriculumOverview,
          learning_outcomes: itemToSave.learningOutcomes,
          career_pathways: itemToSave.careerPathways,
          certification: itemToSave.certification,
          is_popular: Boolean(itemToSave.isPopular),
          code: itemToSave.code || null,
          tuition: itemToSave.tuition || null,
          image_url: itemToSave.imageUrl || null,
          image_key: resolvedKey || null,
        },
      ]);
    }
  },

  deleteProgramme(id: string): void {
    const programmes = this.getProgrammes().filter((p) => p.id !== id);
    localStorage.setItem(STORAGE_KEYS.PROGRAMMES, JSON.stringify(programmes));
    notifyListeners();

    if (insforge && cloudAuthUser) {
      void insforge.database.from('programmes').delete().eq('id', id);
    }
  },

  // --- Lead Form Enquiries (Public Insert; Staff Read/Manage) ---
  getInquiries(): ProgrammeInquiry[] {
    const raw = localStorage.getItem(STORAGE_KEYS.INQUIRIES);
    if (!raw) {
      const initial: ProgrammeInquiry[] = [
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
      localStorage.setItem(STORAGE_KEYS.INQUIRIES, JSON.stringify(initial));
      return initial;
    }
    return JSON.parse(raw);
  },

  createInquiry(data: Omit<ProgrammeInquiry, 'id' | 'createdAt' | 'status'>): ProgrammeInquiry {
    const inquiries = this.getInquiries();
    const newInquiry: ProgrammeInquiry = {
      ...data,
      id: `inq-${Date.now().toString().slice(-6)}`,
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

    // Public/anon safe insert — NO .select() chained because anon has INSERT-only RLS
    if (insforge) {
      void insforge.database.from('programme_inquiries').insert([
        {
          id: newInquiry.id,
          full_name: newInquiry.fullName,
          email: newInquiry.email,
          phone: newInquiry.phone || '',
          programme_id: newInquiry.programmeId,
          programme_name: newInquiry.programmeName,
          entry_type: newInquiry.entryType,
          academic_session: newInquiry.academicSession,
          message: newInquiry.message || '',
          status: 'New',
        },
      ]);
    }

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

      if (insforge && cloudAuthUser) {
        const payload: Record<string, unknown> = { status };
        if (notes !== undefined) payload.notes = notes;
        void insforge.database.from('programme_inquiries').update(payload).eq('id', id);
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

      if (insforge && cloudAuthUser) {
        const payload: Record<string, unknown> = {};
        if (updates.status) payload.status = updates.status;
        if (updates.notes !== undefined) payload.notes = updates.notes;
        if (Object.keys(payload).length > 0) {
          void insforge.database.from('programme_inquiries').update(payload).eq('id', id);
        }
      }
    }
  },

  // --- Admission Applications ---
  getApplications(): AdmissionApplication[] {
    const raw = localStorage.getItem(STORAGE_KEYS.APPLICATIONS);
    if (!raw) {
      const initial: AdmissionApplication[] = [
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
      localStorage.setItem(STORAGE_KEYS.APPLICATIONS, JSON.stringify(initial));
      return initial;
    }
    return JSON.parse(raw);
  },

  createApplication(appData: Partial<AdmissionApplication>): AdmissionApplication {
    const apps = this.getApplications();
    const newApp: AdmissionApplication = {
      id: `APP-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      applicantId: appData.applicantId || cloudAuthUser?.id || `usr-${Date.now()}`,
      applicantName: appData.applicantName || 'Prospective Applicant',
      email: appData.email || cloudAuthUser?.email || '',
      phone: appData.phone || '',
      programmeId: appData.programmeId || 'prog-1',
      programmeName: appData.programmeName || 'Bachelor of Nursing Science (B.N.Sc.)',
      entryType: appData.entryType || 'Direct Entry',
      status: 'Submitted',
      submissionDate: new Date().toISOString().split('T')[0],
      educationHistory: appData.educationHistory || [],
      uploadedDocuments: appData.uploadedDocuments || [
        { name: 'Academic_Transcripts.pdf', type: 'Transcript', uploadedAt: 'Today', status: 'Pending' },
        { name: 'Identification_Card.pdf', type: 'ID Proof', uploadedAt: 'Today', status: 'Pending' },
      ],
      admissionRemarks: 'Application received. Pending initial verification by Admissions Office.',
    };
    apps.unshift(newApp);
    localStorage.setItem(STORAGE_KEYS.APPLICATIONS, JSON.stringify(apps));
    notifyListeners();

    if (insforge) {
      const userId = cloudAuthUser?.id ?? null;
      void (async () => {
        const { error: appErr } = await insforge.database.from('admission_applications').insert([
          {
            id: newApp.id,
            user_id: userId,
            applicant_id: newApp.applicantId,
            applicant_name: newApp.applicantName,
            email: newApp.email,
            phone: newApp.phone,
            programme_id: newApp.programmeId,
            programme_name: newApp.programmeName,
            entry_type: newApp.entryType,
            status: 'Submitted',
            submission_date: newApp.submissionDate,
            admission_remarks: newApp.admissionRemarks,
          },
        ]);

        if (!appErr) {
          if (newApp.educationHistory.length > 0) {
            await insforge.database.from('application_education_history').insert(
              newApp.educationHistory.map((e) => ({
                application_id: newApp.id,
                user_id: userId,
                institution: e.institution,
                qualification: e.qualification,
                year_completed: e.yearCompleted,
              }))
            );
          }

          if (newApp.uploadedDocuments.length > 0) {
            await insforge.database.from('application_documents').insert(
              newApp.uploadedDocuments.map((d) => ({
                application_id: newApp.id,
                user_id: userId,
                name: d.name,
                doc_type: d.type,
                file_url: d.fileUrl || null,
                file_key: d.fileKey || null,
                uploaded_at: d.uploadedAt || 'Today',
                status: d.status || 'Pending',
              }))
            );
          }
        }
      })();
    }

    return newApp;
  },

  updateApplication(id: string, updates: Partial<AdmissionApplication>): void {
    const apps = this.getApplications();
    const index = apps.findIndex((a) => a.id === id);
    if (index >= 0) {
      apps[index] = { ...apps[index], ...updates };
      localStorage.setItem(STORAGE_KEYS.APPLICATIONS, JSON.stringify(apps));
      notifyListeners();

      if (insforge && cloudAuthUser) {
        const payload: Record<string, unknown> = {};
        if (updates.status) payload.status = updates.status;
        if (updates.interviewDate !== undefined) payload.interview_date = updates.interviewDate;
        if (updates.admissionRemarks !== undefined) payload.admission_remarks = updates.admissionRemarks;
        if (Object.keys(payload).length > 0) {
          void insforge.database.from('admission_applications').update(payload).eq('id', id);
        }
      }
    }
  },

  // --- Clinical Logbook Management ---
  getLogbookEntries(): ClinicalLogbookEntry[] {
    const raw = localStorage.getItem(STORAGE_KEYS.LOGBOOK);
    if (!raw) {
      localStorage.setItem(STORAGE_KEYS.LOGBOOK, JSON.stringify(DEFAULT_LOGBOOK_ENTRIES));
      return DEFAULT_LOGBOOK_ENTRIES;
    }
    return JSON.parse(raw);
  },

  addLogbookEntry(entry: Omit<ClinicalLogbookEntry, 'id' | 'verificationStatus'>): ClinicalLogbookEntry {
    const entries = this.getLogbookEntries();
    const newEntry: ClinicalLogbookEntry = {
      ...entry,
      id: `log-${Date.now().toString().slice(-6)}`,
      verificationStatus: 'Pending Review',
    };
    entries.unshift(newEntry);
    localStorage.setItem(STORAGE_KEYS.LOGBOOK, JSON.stringify(entries));
    notifyListeners();

    if (insforge && cloudAuthUser) {
      void insforge.database.from('clinical_logbook_entries').insert([
        {
          id: newEntry.id,
          user_id: cloudAuthUser.id,
          student_id: newEntry.studentId,
          student_name: newEntry.studentName,
          clinical_site: newEntry.clinicalSite,
          ward_unit: newEntry.wardUnit,
          entry_date: newEntry.date,
          hours_spent: newEntry.hoursSpent,
          procedure_performed: newEntry.procedurePerformed,
          patient_category: newEntry.patientCategory,
          reflections: newEntry.reflections,
          supervisor_name: newEntry.supervisorName,
          verification_status: 'Pending Review',
        },
      ]);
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

      if (insforge && cloudAuthUser) {
        const payload: Record<string, unknown> = { verification_status: status };
        if (feedback !== undefined) payload.instructor_feedback = feedback;
        void insforge.database.from('clinical_logbook_entries').update(payload).eq('id', id);
      }
    }
  },

  // --- Competencies ---
  getCompetencies(): ClinicalCompetency[] {
    const raw = localStorage.getItem(STORAGE_KEYS.COMPETENCIES);
    if (!raw) {
      localStorage.setItem(STORAGE_KEYS.COMPETENCIES, JSON.stringify(DEFAULT_COMPETENCIES));
      return DEFAULT_COMPETENCIES;
    }
    return JSON.parse(raw);
  },

  updateCompetency(id: string, updates: Partial<ClinicalCompetency>): void {
    const comps = this.getCompetencies();
    const index = comps.findIndex((c) => c.id === id);
    if (index >= 0) {
      comps[index] = { ...comps[index], ...updates };
      localStorage.setItem(STORAGE_KEYS.COMPETENCIES, JSON.stringify(comps));
      notifyListeners();

      if (insforge && cloudAuthUser) {
        const updated = comps[index];
        void insforge.database.from('clinical_competencies').upsert([
          {
            id: updated.id,
            code: updated.code,
            title: updated.title,
            category: updated.category,
            required_count: updated.requiredCount,
            completed_count: updated.completedCount,
            status: updated.status,
            verified_date: updated.verifiedDate || null,
            verified_by: updated.verifiedBy || null,
          },
        ]);
      }
    }
  },

  // --- Metrics ---
  getMetrics(): MetricStat[] {
    const raw = localStorage.getItem(STORAGE_KEYS.METRICS);
    if (!raw) {
      localStorage.setItem(STORAGE_KEYS.METRICS, JSON.stringify(DEFAULT_METRICS));
      return DEFAULT_METRICS;
    }
    return JSON.parse(raw);
  },

  updateMetrics(metrics: MetricStat[]): void {
    localStorage.setItem(STORAGE_KEYS.METRICS, JSON.stringify(metrics));
    notifyListeners();

    if (insforge && cloudAuthUser) {
      void insforge.database.from('metrics').upsert(
        metrics.map((m, idx) => ({
          id: m.id,
          value: m.value,
          label: m.label,
          sublabel: m.sublabel,
          icon_name: m.iconName,
          sort_order: idx,
        }))
      );
    }
  },

  // --- Testimonials ---
  getTestimonials(): Testimonial[] {
    const raw = localStorage.getItem(STORAGE_KEYS.TESTIMONIALS);
    if (!raw) {
      localStorage.setItem(STORAGE_KEYS.TESTIMONIALS, JSON.stringify(DEFAULT_TESTIMONIALS));
      return DEFAULT_TESTIMONIALS;
    }
    return JSON.parse(raw);
  },

  saveTestimonials(testimonials: Testimonial[]): void {
    localStorage.setItem(STORAGE_KEYS.TESTIMONIALS, JSON.stringify(testimonials));
    notifyListeners();

    if (insforge && cloudAuthUser) {
      void insforge.database.from('testimonials').upsert(
        testimonials.map((t) => ({
          id: t.id,
          name: t.name,
          programme: t.programme,
          graduation_year: t.graduationYear,
          job_role: t.currentRole,
          facility: t.facility,
          quote: t.quote,
          avatar_url: t.avatarUrl,
          avatar_key: resolveKeyForUrl(t.avatarUrl, t.avatarKey),
          is_demo_data: Boolean(t.isDemoData),
        }))
      );
    }
  },

  updateTestimonial(id: string, partial: Partial<Testimonial>): void {
    const list = this.getTestimonials().map((t) => (t.id === id ? { ...t, ...partial } : t));
    this.saveTestimonials(list);
  },

  // --- News & Events ---
  getNewsAndEvents(): NewsEventItem[] {
    const raw = localStorage.getItem(STORAGE_KEYS.NEWS_EVENTS);
    if (!raw) {
      localStorage.setItem(STORAGE_KEYS.NEWS_EVENTS, JSON.stringify(DEFAULT_NEWS_EVENTS));
      return DEFAULT_NEWS_EVENTS;
    }
    return JSON.parse(raw);
  },

  saveNewsEvent(item: NewsEventItem): void {
    const resolvedKey = resolveKeyForUrl(item.imageUrl, item.imageKey) || undefined;
    const itemToSave: NewsEventItem = { ...item, imageKey: resolvedKey };
    const list = this.getNewsAndEvents();
    const idx = list.findIndex((i) => i.id === itemToSave.id);
    if (idx >= 0) {
      list[idx] = itemToSave;
    } else {
      list.unshift(itemToSave);
    }
    localStorage.setItem(STORAGE_KEYS.NEWS_EVENTS, JSON.stringify(list));
    notifyListeners();

    if (insforge && cloudAuthUser) {
      void insforge.database.from('news_events').upsert([
        {
          id: itemToSave.id,
          type: itemToSave.type,
          title: itemToSave.title,
          date_label: itemToSave.date,
          category: itemToSave.category,
          summary: itemToSave.summary,
          content: itemToSave.content,
          location: itemToSave.location || null,
          time_label: itemToSave.time || null,
          image_url: itemToSave.imageUrl,
          image_key: resolvedKey || null,
          featured: Boolean(itemToSave.featured),
        },
      ]);
    }
  },

  deleteNewsEvent(id: string): void {
    const list = this.getNewsAndEvents().filter((i) => i.id !== id);
    localStorage.setItem(STORAGE_KEYS.NEWS_EVENTS, JSON.stringify(list));
    notifyListeners();

    if (insforge && cloudAuthUser) {
      void insforge.database.from('news_events').delete().eq('id', id);
    }
  },

  // --- Gallery ---
  getGallery(): GalleryItem[] {
    const raw = localStorage.getItem(STORAGE_KEYS.GALLERY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEYS.GALLERY, JSON.stringify(DEFAULT_GALLERY));
      return DEFAULT_GALLERY;
    }
    return JSON.parse(raw);
  },

  addGalleryItem(item: GalleryItem): void {
    this.saveGalleryItem(item);
  },

  saveGalleryItem(item: GalleryItem): void {
    const resolvedKey = resolveKeyForUrl(item.imageUrl, item.imageKey) || undefined;
    const itemToSave: GalleryItem = { ...item, imageKey: resolvedKey };
    const list = this.getGallery();
    const idx = list.findIndex((g) => g.id === itemToSave.id);
    if (idx >= 0) {
      list[idx] = itemToSave;
    } else {
      list.unshift(itemToSave);
    }
    localStorage.setItem(STORAGE_KEYS.GALLERY, JSON.stringify(list));
    notifyListeners();

    if (insforge && cloudAuthUser) {
      void insforge.database.from('gallery_items').upsert([
        {
          id: itemToSave.id,
          title: itemToSave.title,
          category: itemToSave.category,
          image_url: itemToSave.imageUrl,
          image_key: resolvedKey || null,
          caption: itemToSave.caption,
        },
      ]);
    }
  },

  deleteGalleryItem(id: string): void {
    const list = this.getGallery().filter((g) => g.id !== id);
    localStorage.setItem(STORAGE_KEYS.GALLERY, JSON.stringify(list));
    notifyListeners();

    if (insforge && cloudAuthUser) {
      void insforge.database.from('gallery_items').delete().eq('id', id);
    }
  },

  // --- Newsletter ---
  getSubscribers(): string[] {
    const raw = localStorage.getItem(STORAGE_KEYS.SUBSCRIBERS);
    if (!raw) return ['alumni.relations@fcn.edu', 'clinical.partners@healthnet.org'];
    return JSON.parse(raw);
  },

  subscribeNewsletter(email: string): { success: boolean; message: string } {
    const normalized = email.trim().toLowerCase();
    const subscribers = this.getSubscribers();
    if (subscribers.includes(normalized)) {
      return { success: true, message: 'You are already subscribed to campus updates!' };
    }
    subscribers.push(normalized);
    localStorage.setItem(STORAGE_KEYS.SUBSCRIBERS, JSON.stringify(subscribers));

    if (insforge && normalized.includes('@')) {
      void insforge.database.from('newsletter_subscribers').insert([{ email: normalized }]);
    }

    return { success: true, message: 'Thank you for subscribing to Fortune College updates.' };
  },

  // --- Users & Authentication ---
  getCurrentUser(): User {
    const raw = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
    if (!raw) {
      return {
        id: 'usr-public',
        name: 'Prospective Visitor',
        email: '',
        role: 'public',
      };
    }
    return JSON.parse(raw);
  },

  setCurrentUser(user: User): void {
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
    notifyListeners();
  },

  // --- User Directory & Roles Management ---
  getUsers(): User[] {
    const raw = localStorage.getItem(STORAGE_KEYS.USERS);
    if (!raw) {
      localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(DEFAULT_USERS));
      return DEFAULT_USERS;
    }
    return JSON.parse(raw);
  },

  saveUser(user: User): User {
    const users = this.getUsers();
    const index = users.findIndex((u) => u.id === user.id);
    let updatedUser = { ...user };
    if (index >= 0) {
      users[index] = { ...users[index], ...user };
      updatedUser = users[index];
    } else {
      updatedUser = {
        ...user,
        id: user.id || `usr-${Date.now()}`,
        status: user.status || 'Active',
        joinedDate: user.joinedDate || new Date().toISOString().split('T')[0],
      };
      users.push(updatedUser);
    }
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
    notifyListeners();

    if (insforge && cloudAuthUser && UUID_REGEX.test(updatedUser.id) && updatedUser.role !== 'public') {
      void insforge.database
        .from('user_profiles')
        .update({
          name: updatedUser.name,
          email: updatedUser.email,
          role: updatedUser.role,
          avatar_url: updatedUser.avatar || null,
          avatar_key: resolveKeyForUrl(updatedUser.avatar, updatedUser.avatarKey),
          title: updatedUser.title || null,
          student_id: updatedUser.studentId || null,
          applicant_id: updatedUser.applicantId || null,
          department: updatedUser.department || null,
          specialization: updatedUser.specialization || null,
          status: updatedUser.status || 'Active',
        })
        .eq('id', updatedUser.id);
    }

    return updatedUser;
  },

  deleteUser(userId: string): void {
    const users = this.getUsers().filter((u) => u.id !== userId);
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
    notifyListeners();

    if (insforge && cloudAuthUser && UUID_REGEX.test(userId)) {
      void insforge.database.from('user_profiles').delete().eq('id', userId);
    }
  },

  toggleUserStatus(userId: string): User | undefined {
    const users = this.getUsers();
    const user = users.find((u) => u.id === userId);
    if (user) {
      user.status = user.status === 'Suspended' ? 'Active' : 'Suspended';
      localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
      notifyListeners();

      if (insforge && cloudAuthUser && UUID_REGEX.test(userId)) {
        void insforge.database
          .from('user_profiles')
          .update({ status: user.status })
          .eq('id', userId);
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

  // Student Academics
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
    const raw = localStorage.getItem(STORAGE_KEYS.DEPARTMENTS);
    if (!raw) {
      localStorage.setItem(STORAGE_KEYS.DEPARTMENTS, JSON.stringify(DEFAULT_DEPARTMENTS));
      return DEFAULT_DEPARTMENTS;
    }
    return JSON.parse(raw);
  },

  // --- Faculty ---
  getFaculty(): FacultyMember[] {
    const raw = localStorage.getItem(STORAGE_KEYS.FACULTY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEYS.FACULTY, JSON.stringify(DEFAULT_FACULTY));
      return DEFAULT_FACULTY;
    }
    return JSON.parse(raw);
  },

  saveFaculty(facultyMember: FacultyMember): void {
    const resolvedKey = resolveKeyForUrl(facultyMember.avatarUrl, facultyMember.avatarKey) || undefined;
    const itemToSave: FacultyMember = { ...facultyMember, avatarKey: resolvedKey };
    const list = this.getFaculty();
    const idx = list.findIndex((f) => f.id === itemToSave.id);
    if (idx >= 0) {
      list[idx] = itemToSave;
    } else {
      list.push(itemToSave);
    }
    localStorage.setItem(STORAGE_KEYS.FACULTY, JSON.stringify(list));
    notifyListeners();

    if (insforge && cloudAuthUser) {
      void insforge.database.from('faculty_members').upsert([
        {
          id: itemToSave.id,
          name: itemToSave.name,
          designation: itemToSave.designation,
          department: itemToSave.department,
          qualifications: itemToSave.qualifications,
          specialization: itemToSave.specialization,
          email: itemToSave.email,
          office: itemToSave.office,
          avatar_url: itemToSave.avatarUrl,
          avatar_key: resolvedKey || null,
          bio: itemToSave.bio,
          clinical_affiliation: itemToSave.clinicalAffiliation,
          courses_taught: itemToSave.coursesTaught,
        },
      ]);
    }
  },

  // --- Examinations & CGPA Audit ---
  getExams(): ExamRecord[] {
    const raw = localStorage.getItem(STORAGE_KEYS.EXAMS);
    if (!raw) {
      localStorage.setItem(STORAGE_KEYS.EXAMS, JSON.stringify(DEFAULT_EXAMS));
      return DEFAULT_EXAMS;
    }
    return JSON.parse(raw);
  },

  updateExam(id: string, updates: Partial<ExamRecord>): void {
    const list = this.getExams();
    const idx = list.findIndex((e) => e.id === id);
    if (idx >= 0) {
      list[idx] = { ...list[idx], ...updates };
      localStorage.setItem(STORAGE_KEYS.EXAMS, JSON.stringify(list));
      notifyListeners();

      if (insforge && cloudAuthUser) {
        const updated = list[idx];
        void insforge.database.from('exam_records').upsert([
          {
            id: updated.id,
            student_id: updated.studentId,
            student_name: updated.studentName,
            course_code: updated.courseCode,
            course_title: updated.courseTitle,
            continuous_assessment: updated.continuousAssessment,
            exam_score: updated.examScore,
            total_score: updated.totalScore,
            grade: updated.grade,
            grade_point: updated.gradePoint,
            semester: updated.semester,
            status: updated.status,
          },
        ]);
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
    const raw = localStorage.getItem(STORAGE_KEYS.FINANCE);
    if (!raw) {
      localStorage.setItem(STORAGE_KEYS.FINANCE, JSON.stringify(DEFAULT_INVOICES));
      return DEFAULT_INVOICES;
    }
    return JSON.parse(raw);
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

      if (insforge && cloudAuthUser) {
        void insforge.database
          .from('finance_invoices')
          .update({
            amount_paid: inv.amountPaid,
            status: inv.status,
            receipt_number: inv.receiptNumber || null,
            paid_at: inv.paidAt || null,
          })
          .eq('id', id);
      }

      return inv;
    }
    return undefined;
  },

  // --- Health Sciences Library ---
  getLibraryResources(): LibraryResource[] {
    const raw = localStorage.getItem(STORAGE_KEYS.LIBRARY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEYS.LIBRARY, JSON.stringify(DEFAULT_LIBRARY_RESOURCES));
      return DEFAULT_LIBRARY_RESOURCES;
    }
    return JSON.parse(raw);
  },

  borrowBook(id: string): boolean {
    const list = this.getLibraryResources();
    const item = list.find((b) => b.id === id);
    if (item && item.availableCopies > 0) {
      item.availableCopies -= 1;
      localStorage.setItem(STORAGE_KEYS.LIBRARY, JSON.stringify(list));
      notifyListeners();

      if (insforge && cloudAuthUser) {
        void insforge.database
          .from('library_resources')
          .update({ available_copies: item.availableCopies })
          .eq('id', id);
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

      if (insforge && cloudAuthUser) {
        void insforge.database
          .from('library_resources')
          .update({ available_copies: item.availableCopies })
          .eq('id', id);
      }
    }
  },

  // --- Student Affairs & Hostels ---
  getHostels(): HostelAllocation[] {
    const raw = localStorage.getItem(STORAGE_KEYS.HOSTELS);
    if (!raw) {
      localStorage.setItem(STORAGE_KEYS.HOSTELS, JSON.stringify(DEFAULT_HOSTEL_ALLOCATIONS));
      return DEFAULT_HOSTEL_ALLOCATIONS;
    }
    return JSON.parse(raw);
  },

  allocateHostel(allocation: Omit<HostelAllocation, 'id'>): HostelAllocation {
    const list = this.getHostels();
    const created: HostelAllocation = {
      ...allocation,
      id: `hst-${Date.now().toString().slice(-4)}`,
    };
    list.push(created);
    localStorage.setItem(STORAGE_KEYS.HOSTELS, JSON.stringify(list));
    notifyListeners();

    if (insforge && cloudAuthUser) {
      void insforge.database.from('hostel_allocations').insert([
        {
          id: created.id,
          student_id: created.studentId,
          student_name: created.studentName,
          gender: created.gender,
          hall_name: created.hallName,
          room_number: created.roomNumber,
          bed_space: created.bedSpace,
          session: created.session,
          status: created.status,
        },
      ]);
    }

    return created;
  },

  // --- Alumni Network ---
  getAlumni(): AlumniProfile[] {
    const raw = localStorage.getItem(STORAGE_KEYS.ALUMNI);
    if (!raw) {
      localStorage.setItem(STORAGE_KEYS.ALUMNI, JSON.stringify(DEFAULT_ALUMNI_PROFILES));
      return DEFAULT_ALUMNI_PROFILES;
    }
    return JSON.parse(raw);
  },

  // --- Contact Messages ---
  getContactMessages(): ContactMessage[] {
    const raw = localStorage.getItem(STORAGE_KEYS.CONTACT_MESSAGES);
    if (!raw) {
      localStorage.setItem(STORAGE_KEYS.CONTACT_MESSAGES, JSON.stringify(DEFAULT_CONTACT_MESSAGES));
      return DEFAULT_CONTACT_MESSAGES;
    }
    return JSON.parse(raw);
  },

  sendContactMessage(msg: Omit<ContactMessage, 'id' | 'createdAt' | 'status'>): ContactMessage {
    const list = this.getContactMessages();
    const created: ContactMessage = {
      ...msg,
      id: `msg-${Date.now().toString().slice(-4)}`,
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

    // Public/anon safe insert — NO .select() chained
    if (insforge) {
      void insforge.database.from('contact_messages').insert([
        {
          id: created.id,
          name: created.name,
          email: created.email,
          phone: created.phone || '',
          subject: created.subject,
          department: created.department,
          message: created.message,
          status: 'New',
        },
      ]);
    }

    return created;
  },

  updateContactMessageStatus(id: string, status: ContactMessage['status']): void {
    const list = this.getContactMessages();
    const item = list.find((m) => m.id === id);
    if (item) {
      item.status = status;
      localStorage.setItem(STORAGE_KEYS.CONTACT_MESSAGES, JSON.stringify(list));
      notifyListeners();

      if (insforge && cloudAuthUser) {
        void insforge.database.from('contact_messages').update({ status }).eq('id', id);
      }
    }
  },
};
