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

// Realistic Seed Data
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
  accreditationText: 'Accredited by the Nursing & Midwifery Council of Nigeria (NMCN) & National Board for Technical Education (NBTE)',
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
  feature1Desc: 'Academic curricula rigorously designed around national nursing council standards and licensing requirements.',
  feature2Title: 'Modern Skills & Simulation Labs',
  feature2Desc: 'High-fidelity simulation manikins, realistic ICU/trauma suites, and controlled medication dispensing units.',
  feature3Title: 'Clinical & Career Development',
  feature3Desc: 'Structured rotations across premier teaching hospitals with 1-on-1 preceptor guidance and NCLEX readiness.',
  heroImage: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=1200',
};

const DEFAULT_SITE_IMAGES: SiteCardImages = {
  // Hero & General Landing Cards
  heroImage: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=1200',
  whyChooseImage: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&q=80&w=900',
  simulationPreviewImage: 'https://images.unsplash.com/photo-1581056771107-24ca5f033842?auto=format&fit=crop&q=80&w=1000',

  // Clinical Training & Simulation Labs Cards
  clinicalIcuLab: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=700&q=80',
  clinicalObstetricsLab: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=700&q=80',
  clinicalTraumaLab: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=700&q=80',
  clinicalFoundationalLab: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=700&q=80',

  // Campus Life & Residential Halls Cards
  campusLifeNightingale: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=700&q=80',
  campusLifeMarySeacole: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=700&q=80',
  campusLifeClaraBarton: 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=700&q=80',

  // About Us Leadership & Provost
  aboutProvostPhoto: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=600&q=80',
  aboutDeanPhoto: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80',
  aboutAffiliationsDirectorPhoto: 'https://images.unsplash.com/photo-1594824813576-96bca5e3cfa0?auto=format&fit=crop&w=600&q=80',
  aboutResearchDirectorPhoto: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80',
  aboutProvostMessageImage: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=700&q=80',

  // Campus Tour Modal Stops Cards
  tourStop1: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=1000',
  tourStop2: 'https://images.unsplash.com/photo-1581056771107-24ca5f033842?auto=format&fit=crop&w=1000',
  tourStop3: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1000',
  tourStop4: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1000',
};

const DEFAULT_HIGHLIGHTS: QuickHighlight[] = [
  {
    id: 'hl-1',
    title: 'Clinical Skills Training',
    description: 'Structured procedural immersion from foundational asepsis to complex emergency resuscitation.',
    iconName: 'Activity',
  },
  {
    id: 'hl-2',
    title: 'Simulation-Based Learning',
    description: 'Master high-stakes clinical decision making safely on high-fidelity simulation manikins.',
    iconName: 'Cpu',
  },
  {
    id: 'hl-3',
    title: 'Clinical Partnerships',
    description: 'Direct clinical postings across 18 regional tertiary hospitals and community healthcare centers.',
    iconName: 'Building2',
  },
  {
    id: 'hl-4',
    title: 'Student Mentorship',
    description: 'Personalized academic advising, preceptor matching, and licensing board preparation support.',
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
    imageUrl: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=600',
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
    careerPathways: ['Staff Nurse in Inpatient Facilities', 'Outpatient Clinic Nurse', 'Occupational Health Nurse'],
    certification: 'Registered Nurse (RN) Board Certified',
    isPopular: true,
    imageUrl: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=600',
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
    imageUrl: 'https://images.unsplash.com/photo-1551190822-a9333d879b1f?auto=format&fit=crop&q=80&w=600',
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
    imageUrl: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=600',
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
    careerPathways: ['Intensive Care Unit (ICU) Nurse', 'Cardiovascular ICU Specialist', 'Critical Care Flight Nurse'],
    certification: 'CCRN Professional Credential',
    isPopular: false,
    imageUrl: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=600',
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
    avatarUrl: 'https://images.unsplash.com/photo-1594824813589-3221b6d17b48?auto=format&fit=crop&q=80&w=400',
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
    avatarUrl: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=400',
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
    avatarUrl: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400',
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
    imageUrl: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=600',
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
    imageUrl: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=600',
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
    imageUrl: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=600',
    featured: false,
  },
];

const DEFAULT_GALLERY: GalleryItem[] = [
  {
    id: 'g-1',
    title: 'Clinical Skills & Anatomy Laboratory',
    category: 'Skills Laboratory',
    imageUrl: 'https://images.unsplash.com/photo-1581056771107-24ca5f033842?auto=format&fit=crop&q=80&w=800',
    caption: 'Students practicing sterile IV cannulation and aseptic wound dressing under instructor supervision.',
  },
  {
    id: 'g-2',
    title: 'High-Fidelity ICU Simulation Suite',
    category: 'Skills Laboratory',
    imageUrl: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=800',
    caption: 'Advanced computerized simulation manikins for acute resuscitation and airway management drills.',
  },
  {
    id: 'g-3',
    title: 'Hospital Clinical Rotation Ward Rounds',
    category: 'Clinical Training',
    imageUrl: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800',
    caption: 'Senior nursing students conducting morning medication rounds and vitals assessment in the pediatric ward.',
  },
  {
    id: 'g-4',
    title: 'College Main Campus & Healthcare Quadrangle',
    category: 'Campus',
    imageUrl: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&q=80&w=800',
    caption: 'Lush collegiate grounds featuring lecture halls, clinical labs, and student study gardens.',
  },
  {
    id: 'g-5',
    title: 'Nursing Students Collaborative Learning Hub',
    category: 'Students',
    imageUrl: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=800',
    caption: 'Undergraduate peers reviewing nursing care plans and NCLEX practice cases in the digital library.',
  },
  {
    id: 'g-6',
    title: 'Maternal & Neonatal Training Suite',
    category: 'Facilities',
    imageUrl: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=800',
    caption: 'Comprehensive delivery tables, infant warmers, and fetal monitors for simulated labor management.',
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
    email: 'sarah.jenkins@student.fortunecollege.edu',
    role: 'student',
    studentId: 'FCN-2024-089',
    department: 'Department of Nursing Science',
    title: 'Year 3 B.N.Sc. Nursing Student',
    avatar: 'https://images.unsplash.com/photo-1594824813589-3221b6d17b48?auto=format&fit=crop&q=80&w=200',
  },
  {
    id: 'usr-applicant',
    name: 'David Adebayo',
    email: 'david.adebayo@gmail.com',
    role: 'applicant',
    applicantId: 'APP-2026-1044',
    title: 'Prospective Nursing Applicant (B.N.Sc.)',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
  },
  {
    id: 'usr-instructor',
    name: 'Dr. Linda Morris, RN MSN',
    email: 'l.morris@fortunecollege.edu',
    role: 'clinical_instructor',
    department: 'Department of Clinical Education',
    title: 'Lead Clinical Preceptor & Simulation Coordinator',
    avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=200',
  },
  {
    id: 'usr-lecturer',
    name: 'Dr. Samuel Thorne, Ph.D. RN',
    email: 's.thorne@fortunecollege.edu',
    role: 'lecturer',
    department: 'Department of Nursing Science',
    title: 'Associate Professor & Lead Lecturer in Critical Care',
    specialization: 'Medical-Surgical Nursing & Pharmacology',
    avatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=200',
  },
  {
    id: 'usr-admissions',
    name: 'Mrs. Beatrice Lawson, M.Ed.',
    email: 'admissions.officer@fortunecollege.edu',
    role: 'admissions_officer',
    department: 'Admissions & Student Recruitment',
    title: 'Chief Admissions Officer & Credential Evaluator',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200',
  },
  {
    id: 'usr-exams',
    name: 'Dr. Kingsley Obi, Ph.D.',
    email: 'exams.office@fortunecollege.edu',
    role: 'examination_officer',
    department: 'Examination & Academic Records',
    title: 'Director of Examination Records & CGPA Audit',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
  },
  {
    id: 'usr-finance',
    name: 'Mr. Rowland Mensah, FCA',
    email: 'bursar@fortunecollege.edu',
    role: 'finance_officer',
    department: 'Bursary & Financial Services',
    title: 'College Bursar & Director of Finance',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
  },
  {
    id: 'usr-librarian',
    name: 'Mrs. Deborah Adeyemi, MLS',
    email: 'library@fortunecollege.edu',
    role: 'librarian',
    department: 'Health Sciences Library & Information',
    title: 'Head Health Sciences Librarian',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=200',
  },
  {
    id: 'usr-student-affairs',
    name: 'Dr. Tunde Bakare, RN FWACN',
    email: 'studentaffairs@fortunecollege.edu',
    role: 'student_affairs',
    department: 'Student Affairs & Campus Life',
    title: 'Dean of Student Affairs & Housing Director',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=200',
  },
  {
    id: 'usr-parent',
    name: 'Chief & Mrs. Richard Jenkins',
    email: 'r.jenkins@familymail.com',
    role: 'parent',
    title: 'Parent/Guardian of Sarah Jenkins (Year 3)',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200',
  },
  {
    id: 'usr-alumni',
    name: 'Nurse Chinelo Okafor, RN B.N.Sc.',
    email: 'chinelo.okafor@alumni.fcn.edu',
    role: 'alumni',
    department: 'Class of 2022 Alumni Association',
    title: 'Senior Pediatric ICU Specialist & Alumna',
    avatar: 'https://images.unsplash.com/photo-1594824813589-3221b6d17b48?auto=format&fit=crop&q=80&w=200',
  },
  {
    id: 'usr-admin',
    name: 'Prof. Arthur Vance, Ph.D. RN',
    email: 'provost@fortunecollege.edu',
    role: 'admin',
    department: 'Office of the College Provost',
    title: 'College Provost & Chief Academic Officer',
    avatar: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=200',
  },
];

const DEFAULT_DEPARTMENTS: DepartmentInfo[] = [
  {
    id: 'dept-1',
    name: 'Department of Nursing Science',
    code: 'DNS',
    hodName: 'Prof. Arthur Vance, Ph.D. RN',
    hodTitle: 'Professor & Dean of Nursing Science',
    description: 'Foundational nursing curricula, pathophysiology, clinical therapeutics, leadership ethics, and biomedical sciences.',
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
    description: 'Specialized education in obstetrics, antenatal assessment, labor management, neonatology, and pediatric critical care.',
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
    description: 'Post-basic perioperative techniques, sterile scrub nursing, anesthesia assistance, and recovery room care.',
    programmesOffered: ['Post-Basic Perioperative Nursing (CPN)', 'Surgical Instrument Technology'],
    laboratories: ['Simulated Operating Theater', 'PACU Recovery Bay', 'Sterilization & Autoclave Unit'],
    facultyCount: 10,
    studentCount: 140,
  },
  {
    id: 'dept-4',
    name: 'Department of Critical Care & Emergency',
    code: 'DCCE',
    hodName: 'Dr. Linda Morris, RN MSN',
    hodTitle: 'Clinical Associate Professor & Preceptor Director',
    description: 'High-acuity emergency triage, cardiovascular hemodynamic monitoring, mechanical ventilation, and trauma nursing.',
    programmesOffered: ['Post-Basic Intensive & Critical Care Nursing (CCRN)', 'Emergency Trauma Practicum'],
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
    avatarUrl: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=400',
    bio: 'Over 28 years of collegiate leadership in nursing sciences, former national licensing board examiner, and published author in clinical competency evaluation.',
    clinicalAffiliation: 'Metropolitan University Teaching Hospital',
    coursesTaught: ['NUR 401: Leadership & Nursing Ethics', 'NUR 420: Healthcare Policy & Governance'],
  },
  {
    id: 'fac-2',
    name: 'Dr. Linda Morris, RN MSN',
    designation: 'Lead Clinical Preceptor & Associate Professor',
    department: 'Department of Critical Care & Emergency',
    qualifications: 'B.N.Sc., MSN (Critical Care), CCRN, Certified Healthcare Simulation Educator (CHSE)',
    specialization: 'Invasive Hemodynamics, Mechanical Ventilation & Simulation Training',
    email: 'l.morris@fortunecollege.edu',
    office: 'Simulation Center, Office 104',
    avatarUrl: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400',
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
    avatarUrl: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=400',
    bio: 'Served as Chief Operating Room Nurse across 3 tertiary facilities before joining Fortune faculty to establish our Post-Basic Theater programme.',
    clinicalAffiliation: 'Children Specialized Teaching Hospital',
    coursesTaught: ['NUR 305: Clinical Pharmacology & Dosages', 'NUR 410: Operating Theater Principles'],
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
    avatarUrl: 'https://images.unsplash.com/photo-1594824813589-3221b6d17b48?auto=format&fit=crop&q=80&w=400',
    bio: 'Dedicated advocate for respectful maternal care and reduction of perinatal mortality, mentoring over 500 certified midwives.',
    clinicalAffiliation: 'Metropolitan Maternity Center',
    coursesTaught: ['NUR 308: Pediatric & Neonatal Nursing', 'NUR 312: Maternal-Child Clinical Rotations'],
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
    avatarUrl: 'https://images.unsplash.com/photo-1594824813589-3221b6d17b48?auto=format&fit=crop&q=80&w=400',
    quote: 'Fortune College gave me the procedural precision and critical assessment habits that made international licensing a breeze.',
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
    avatarUrl: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=400',
    quote: 'The surgical theater simulation suites at Fortune mirror real high-acuity suites down to the microscopic instrumentation.',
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
    avatarUrl: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400',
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
    message: 'St. Mary’s General would like to expand student nursing rotations into our newly commissioned cardiac step-down unit.',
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
    message: 'I hold a B.Sc. in Human Physiology and wish to enroll in the Accelerated B.N.Sc. track for Fall 2026.',
    createdAt: '2026-09-28 02:15 PM',
    status: 'Replied',
  },
];

export const InsForgeService = {
  // --- Institution Settings ---
  getSettings(): InstitutionSettings {
    const raw = localStorage.getItem(STORAGE_KEYS.SETTINGS);
    if (!raw) {
      localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(DEFAULT_SETTINGS));
      return DEFAULT_SETTINGS;
    }
    const parsed: InstitutionSettings = JSON.parse(raw);
    if (!parsed.address || parsed.address.includes('Healthcare Boulevard') || !parsed.address.includes('Udo Usoro')) {
      parsed.address = '#6 Udo Usoro Lane, Efiat Offot, P.M.B. 1012, Uyo. Akwa Ibom State. Nigeria.';
      parsed.phone = '+234 803 459 3220';
      parsed.officeHours = 'Monday – Friday: 8:00 AM – 5:00 PM (WAT)';
      parsed.emergencyContact = 'Campus Clinical Unit: +234 802 399 1012';
      parsed.admissionsEmail = 'admissions@fortunecollege.edu.ng';
      parsed.supportEmail = 'registrar@fortunecollege.edu.ng';
      parsed.accreditationText = 'Accredited by the Nursing & Midwifery Council of Nigeria (NMCN) & National Board for Technical Education (NBTE)';
      localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(parsed));
    }
    if (!parsed.whatsappNumber) {
      parsed.whatsappNumber = '+234 803 459 3220';
    }
    return parsed;
  },

  updateSettings(settings: InstitutionSettings): void {
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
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
    localStorage.setItem(STORAGE_KEYS.HERO, JSON.stringify(config));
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
  },

  resetSiteImages(): SiteCardImages {
    localStorage.setItem(STORAGE_KEYS.SITE_IMAGES, JSON.stringify(DEFAULT_SITE_IMAGES));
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
    const programmes = this.getProgrammes();
    const index = programmes.findIndex((p) => p.id === programme.id);
    if (index >= 0) {
      programmes[index] = programme;
    } else {
      programmes.push(programme);
    }
    localStorage.setItem(STORAGE_KEYS.PROGRAMMES, JSON.stringify(programmes));
  },

  deleteProgramme(id: string): void {
    const programmes = this.getProgrammes().filter((p) => p.id !== id);
    localStorage.setItem(STORAGE_KEYS.PROGRAMMES, JSON.stringify(programmes));
  },

  // --- Lead Form Enquiries (Admin Dashboard -> Admissions -> Programme Enquiries) ---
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
          message: 'Interested in clinical lab facilities and transfer credits from biological sciences.',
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
          message: 'Currently an ER nurse seeking theater specialization. When does screening occur?',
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
    return newInquiry;
  },

  updateInquiryStatus(id: string, status: ProgrammeInquiry['status'], notes?: string): void {
    const inquiries = this.getInquiries();
    const inq = inquiries.find((i) => i.id === id);
    if (inq) {
      inq.status = status;
      if (notes !== undefined) inq.notes = notes;
      localStorage.setItem(STORAGE_KEYS.INQUIRIES, JSON.stringify(inquiries));
    }
  },

  updateInquiry(id: string, updates: Partial<ProgrammeInquiry>): void {
    const inquiries = this.getInquiries();
    const idx = inquiries.findIndex((i) => i.id === id);
    if (idx >= 0) {
      inquiries[idx] = { ...inquiries[idx], ...updates };
      localStorage.setItem(STORAGE_KEYS.INQUIRIES, JSON.stringify(inquiries));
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
            { name: 'Official_HighSchool_Transcript.pdf', type: 'Transcript', uploadedAt: '2026-09-25', status: 'Verified' },
            { name: 'Immunization_Health_Record.pdf', type: 'Medical Report', uploadedAt: '2026-09-25', status: 'Verified' },
            { name: 'Personal_Statement_Nursing_Vocation.pdf', type: 'Essay', uploadedAt: '2026-09-25', status: 'Pending' },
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
      applicantId: appData.applicantId || `usr-${Date.now()}`,
      applicantName: appData.applicantName || 'Prospective Applicant',
      email: appData.email || '',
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
    return newApp;
  },

  updateApplication(id: string, updates: Partial<AdmissionApplication>): void {
    const apps = this.getApplications();
    const index = apps.findIndex((a) => a.id === id);
    if (index >= 0) {
      apps[index] = { ...apps[index], ...updates };
      localStorage.setItem(STORAGE_KEYS.APPLICATIONS, JSON.stringify(apps));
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
    return newEntry;
  },

  verifyLogbookEntry(id: string, status: ClinicalLogbookEntry['verificationStatus'], feedback?: string): void {
    const entries = this.getLogbookEntries();
    const item = entries.find((e) => e.id === id);
    if (item) {
      item.verificationStatus = status;
      if (feedback) item.instructorFeedback = feedback;
      localStorage.setItem(STORAGE_KEYS.LOGBOOK, JSON.stringify(entries));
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
    const list = this.getNewsAndEvents();
    const idx = list.findIndex((i) => i.id === item.id);
    if (idx >= 0) {
      list[idx] = item;
    } else {
      list.unshift(item);
    }
    localStorage.setItem(STORAGE_KEYS.NEWS_EVENTS, JSON.stringify(list));
  },

  deleteNewsEvent(id: string): void {
    const list = this.getNewsAndEvents().filter((i) => i.id !== id);
    localStorage.setItem(STORAGE_KEYS.NEWS_EVENTS, JSON.stringify(list));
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
    const list = this.getGallery();
    list.unshift(item);
    localStorage.setItem(STORAGE_KEYS.GALLERY, JSON.stringify(list));
  },

  saveGalleryItem(item: GalleryItem): void {
    const list = this.getGallery();
    const idx = list.findIndex((g) => g.id === item.id);
    if (idx >= 0) {
      list[idx] = item;
    } else {
      list.unshift(item);
    }
    localStorage.setItem(STORAGE_KEYS.GALLERY, JSON.stringify(list));
  },

  deleteGalleryItem(id: string): void {
    const list = this.getGallery().filter((g) => g.id !== id);
    localStorage.setItem(STORAGE_KEYS.GALLERY, JSON.stringify(list));
  },

  // --- Newsletter ---
  getSubscribers(): string[] {
    const raw = localStorage.getItem(STORAGE_KEYS.SUBSCRIBERS);
    if (!raw) return ['alumni.relations@fcn.edu', 'clinical.partners@healthnet.org'];
    return JSON.parse(raw);
  },

  subscribeNewsletter(email: string): { success: boolean; message: string } {
    const subscribers = this.getSubscribers();
    if (subscribers.includes(email.toLowerCase())) {
      return { success: true, message: 'You are already subscribed to campus updates!' };
    }
    subscribers.push(email.toLowerCase());
    localStorage.setItem(STORAGE_KEYS.SUBSCRIBERS, JSON.stringify(subscribers));
    return { success: true, message: 'Thank you for subscribing to Fortune College updates.' };
  },

  // --- Users & Authentication ---
  getCurrentUser(): User {
    const raw = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
    if (!raw) {
      const publicUser: User = {
        id: 'usr-public',
        name: 'Prospective Visitor',
        email: '',
        role: 'public',
      };
      return publicUser;
    }
    return JSON.parse(raw);
  },

  setCurrentUser(user: User): void {
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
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
    return updatedUser;
  },

  deleteUser(userId: string): void {
    const users = this.getUsers().filter((u) => u.id !== userId);
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
  },

  toggleUserStatus(userId: string): User | undefined {
    const users = this.getUsers();
    const user = users.find((u) => u.id === userId);
    if (user) {
      user.status = user.status === 'Suspended' ? 'Active' : 'Suspended';
      localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
      return user;
    }
    return undefined;
  },

  resetUsers(): User[] {
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(DEFAULT_USERS));
    return DEFAULT_USERS;
  },

  getAvailablePresetUsers(): User[] {
    return this.getUsers();
  },

  // Student Mock Academics
  getStudentCourses(): CourseRecord[] {
    return [
      { code: 'NUR 301', title: 'Medical-Surgical Nursing Practicum II', creditUnits: 4, semester: 'First Semester', grade: 'A', score: 88, status: 'Passed', lecturerName: 'Dr. Samuel Thorne', schedule: 'Mon & Wed 09:00 - 11:30' },
      { code: 'NUR 305', title: 'Clinical Pharmacology & Dosage Calculation', creditUnits: 3, semester: 'First Semester', grade: 'A-', score: 84, status: 'Passed', lecturerName: 'Dr. Samuel Thorne', schedule: 'Tue & Thu 10:00 - 11:30' },
      { code: 'NUR 308', title: 'Pediatric & Neonatal Nursing Care', creditUnits: 3, semester: 'Second Semester', status: 'Enrolled', lecturerName: 'Dr. Amina Bello', schedule: 'Tue 08:30 - 11:00' },
      { code: 'NUR 312', title: 'Maternal-Child Clinical Rotations', creditUnits: 4, semester: 'Second Semester', status: 'Enrolled', lecturerName: 'Dr. Amina Bello & Dr. Linda Morris', schedule: 'Thu & Fri Hospital Ward' },
      { code: 'NUR 320', title: 'Nursing Ethics & Healthcare Law', creditUnits: 2, semester: 'Second Semester', status: 'Enrolled', lecturerName: 'Prof. Arthur Vance', schedule: 'Mon 14:00 - 16:00' },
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
    const list = this.getFaculty();
    const idx = list.findIndex((f) => f.id === facultyMember.id);
    if (idx >= 0) {
      list[idx] = facultyMember;
    } else {
      list.push(facultyMember);
    }
    localStorage.setItem(STORAGE_KEYS.FACULTY, JSON.stringify(list));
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
      createdAt: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
      status: 'New',
    };
    list.unshift(created);
    localStorage.setItem(STORAGE_KEYS.CONTACT_MESSAGES, JSON.stringify(list));
    return created;
  },

  updateContactMessageStatus(id: string, status: ContactMessage['status']): void {
    const list = this.getContactMessages();
    const item = list.find((m) => m.id === id);
    if (item) {
      item.status = status;
      localStorage.setItem(STORAGE_KEYS.CONTACT_MESSAGES, JSON.stringify(list));
    }
  },
};
