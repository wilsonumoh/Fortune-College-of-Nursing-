import {
  InstitutionSettings,
  HeroConfig,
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
} from '../types';

const STORAGE_KEYS = {
  SETTINGS: 'fcn_settings',
  HERO: 'fcn_hero',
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
};

// Realistic Seed Data
const DEFAULT_SETTINGS: InstitutionSettings = {
  name: 'Fortune College of Nursing',
  motto: 'Excellence in Nursing Science, Compassionate Clinical Care',
  address: '14 Healthcare Boulevard, Medical District, Suite 500',
  phone: '+1 (800) 459-3220',
  admissionsEmail: 'admissions@fortunecollege.edu',
  supportEmail: 'registrar@fortunecollege.edu',
  officeHours: 'Monday – Friday: 8:00 AM – 5:30 PM (EST)',
  emergencyContact: 'Campus Clinical Unit: +1 (800) 459-3299',
  accreditationText: 'Accredited by the Board of Nursing Education and Nursing & Midwifery Council',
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
  },
  {
    id: 'usr-instructor',
    name: 'Dr. Linda Morris, RN MSN',
    email: 'l.morris@fortunecollege.edu',
    role: 'clinical_instructor',
    department: 'Department of Clinical Education',
    title: 'Lead Clinical Preceptor & Simulation Coordinator',
  },
  {
    id: 'usr-admin',
    name: 'Prof. Arthur Vance, Ph.D. RN',
    email: 'provost@fortunecollege.edu',
    role: 'admin',
    department: 'Office of the College Provost',
    title: 'College Provost & Administrator',
  },
  {
    id: 'usr-applicant',
    name: 'David Adebayo',
    email: 'david.adebayo@gmail.com',
    role: 'applicant',
    applicantId: 'APP-2026-1044',
    title: 'Prospective Nursing Applicant',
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
    return JSON.parse(raw);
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

  getAvailablePresetUsers(): User[] {
    return DEFAULT_USERS;
  },

  // Student Mock Academics
  getStudentCourses(): CourseRecord[] {
    return [
      { code: 'NUR 301', title: 'Medical-Surgical Nursing Practicum II', creditUnits: 4, semester: 'First Semester', grade: 'A', score: 88, status: 'Passed' },
      { code: 'NUR 305', title: 'Clinical Pharmacology & Dosage Calculation', creditUnits: 3, semester: 'First Semester', grade: 'A-', score: 84, status: 'Passed' },
      { code: 'NUR 308', title: 'Pediatric & Neonatal Nursing Care', creditUnits: 3, semester: 'Second Semester', status: 'Enrolled' },
      { code: 'NUR 312', title: 'Maternal-Child Clinical Rotations', creditUnits: 4, semester: 'Second Semester', status: 'Enrolled' },
      { code: 'NUR 320', title: 'Nursing Ethics & Healthcare Law', creditUnits: 2, semester: 'Second Semester', status: 'Enrolled' },
    ];
  },
};
