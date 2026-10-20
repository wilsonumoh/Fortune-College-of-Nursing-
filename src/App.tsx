import React, { useState, useEffect } from 'react';
import { InsForgeService } from './services/insforge';
import {
  InstitutionSettings,
  HeroConfig,
  QuickHighlight,
  Programme,
  MetricStat,
  Testimonial,
  NewsEventItem,
  GalleryItem,
  User,
  ProgrammeInquiry,
  AdmissionApplication,
} from './types';

// Layout & Core Landing Sections
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { QuickHighlights } from './components/QuickHighlights';
import { ProgrammesSection } from './components/ProgrammesSection';
import { WhyChooseFortune } from './components/WhyChooseFortune';
import { ClinicalEducation } from './components/ClinicalEducation';
import { AdmissionsJourney } from './components/AdmissionsJourney';
import { PortalAccess } from './components/PortalAccess';
import { TestimonialsSection } from './components/TestimonialsSection';
import { NewsAndEventsSection } from './components/NewsAndEventsSection';
import { CampusGallery } from './components/CampusGallery';
import { NewsletterBanner } from './components/NewsletterBanner';
import { Footer } from './components/Footer';

// Dedicated Website Subpages
import { AboutPage } from './components/pages/AboutPage';
import { ProgrammesPage } from './components/pages/ProgrammesPage';
import { ClinicalTrainingPage } from './components/pages/ClinicalTrainingPage';
import { AdmissionsPage } from './components/pages/AdmissionsPage';
import { FacultyPage } from './components/pages/FacultyPage';
import { NewsEventsPage } from './components/pages/NewsEventsPage';
import { CampusLifePage } from './components/pages/CampusLifePage';
import { LibraryPage } from './components/pages/LibraryPage';
import { ContactPage } from './components/pages/ContactPage';

// Modals
import { SearchModal } from './components/SearchModal';
import { CampusTourModal } from './components/CampusTourModal';
import { ApplicationFlowModal } from './components/portals/ApplicationFlowModal';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

// Dedicated Role-Based User Portals & Dashboards
import { ApplicantPortal } from './components/portals/ApplicantPortal';
import { StudentPortal } from './components/portals/StudentPortal';
import { ClinicalInstructorPortal } from './components/portals/ClinicalInstructorPortal';
import { FacultyPortal } from './components/portals/FacultyPortal';
import { AdmissionsOfficerPortal } from './components/portals/AdmissionsOfficerPortal';
import { ExaminationOfficerPortal } from './components/portals/ExaminationOfficerPortal';
import { FinancePortal } from './components/portals/FinancePortal';
import { LibrarianPortal } from './components/portals/LibrarianPortal';
import { StudentAffairsPortal } from './components/portals/StudentAffairsPortal';
import { AlumniPortal } from './components/portals/AlumniPortal';
import { ParentPortal } from './components/portals/ParentPortal';
import { AdminCMSDashboard } from './components/portals/AdminCMSDashboard';

export default function App() {
  // Navigation & View State:
  // Public Views: 'home' | 'about' | 'programmes' | 'clinical-training' | 'admissions' | 'faculty' | 'news-events' | 'campus-life' | 'library' | 'contact'
  // Portal Views: 'applicant' | 'student' | 'clinical_instructor' | 'lecturer' | 'admissions_officer' | 'examination_officer' | 'finance_officer' | 'librarian' | 'student_affairs' | 'alumni' | 'parent' | 'admin'
  const [activeView, setActiveView] = useState<string>('home');
  const [currentUser, setCurrentUser] = useState<User>(InsForgeService.getCurrentUser());

  // Dynamic Data Sources from InsForge Local Storage Store
  const [settings, setSettings] = useState<InstitutionSettings>(InsForgeService.getSettings());
  const [heroConfig, setHeroConfig] = useState<HeroConfig>(InsForgeService.getHeroConfig());
  const [highlights, setHighlights] = useState<QuickHighlight[]>(InsForgeService.getHighlights());
  const [programmes, setProgrammes] = useState<Programme[]>(InsForgeService.getProgrammes());
  const [metrics, setMetrics] = useState<MetricStat[]>(InsForgeService.getMetrics());
  const [testimonials, setTestimonials] = useState<Testimonial[]>(InsForgeService.getTestimonials());
  const [newsEvents, setNewsEvents] = useState<NewsEventItem[]>(InsForgeService.getNewsAndEvents());
  const [gallery, setGallery] = useState<GalleryItem[]>(InsForgeService.getGallery());

  // Modals
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [selectedProgrammeForApply, setSelectedProgrammeForApply] = useState<Programme | null>(null);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const [isCampusTourOpen, setIsCampusTourOpen] = useState(false);

  // Global Notification Banner
  const [notification, setNotification] = useState<string | null>(null);

  const triggerNotification = (text: string) => {
    setNotification(text);
    setTimeout(() => setNotification(null), 4000);
  };

  const refreshGlobalData = () => {
    setSettings(InsForgeService.getSettings());
    setHeroConfig(InsForgeService.getHeroConfig());
    setHighlights(InsForgeService.getHighlights());
    setProgrammes(InsForgeService.getProgrammes());
    setMetrics(InsForgeService.getMetrics());
    setTestimonials(InsForgeService.getTestimonials());
    setNewsEvents(InsForgeService.getNewsAndEvents());
    setGallery(InsForgeService.getGallery());
  };

  const handleNavigateSection = (sectionId: string) => {
    setActiveView('home');
    setTimeout(() => {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  const handleOpenApply = (programme?: Programme) => {
    if (programme) {
      setSelectedProgrammeForApply(programme);
    } else {
      setSelectedProgrammeForApply(programmes[0] || null);
    }
    setIsApplyModalOpen(true);
  };

  const handleOpenPortal = (portalType?: string) => {
    const target = portalType || 'applicant';
    setActiveView(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Set demo user profile based on target portal
    if (target === 'applicant') {
      const u: User = {
        id: 'usr-applicant',
        name: 'David Adebayo',
        email: 'david.adebayo@gmail.com',
        role: 'applicant',
        applicantId: 'APP-2026-1044',
      };
      setCurrentUser(u);
      InsForgeService.setCurrentUser(u);
    } else if (target === 'student') {
      const u: User = {
        id: 'usr-student',
        name: 'Sarah Jenkins',
        email: 'sarah.jenkins@student.fortunecollege.edu',
        role: 'student',
        studentId: 'FCN-2024-089',
      };
      setCurrentUser(u);
      InsForgeService.setCurrentUser(u);
    } else if (target === 'clinical_instructor') {
      const u: User = {
        id: 'usr-instructor',
        name: 'Dr. Linda Morris, RN MSN',
        email: 'l.morris@fortunecollege.edu',
        role: 'clinical_instructor',
      };
      setCurrentUser(u);
      InsForgeService.setCurrentUser(u);
    } else if (target === 'lecturer') {
      const u: User = {
        id: 'usr-faculty',
        name: 'Dr. Raymond Chen, Ph.D.',
        email: 'r.chen@fortunecollege.edu',
        role: 'lecturer',
        department: 'Department of Nursing Science',
      };
      setCurrentUser(u);
      InsForgeService.setCurrentUser(u);
    } else if (target === 'admissions_officer') {
      const u: User = {
        id: 'usr-admissions',
        name: 'Mrs. Patricia Davies',
        email: 'admissions.director@fortunecollege.edu',
        role: 'admissions_officer',
      };
      setCurrentUser(u);
      InsForgeService.setCurrentUser(u);
    } else if (target === 'examination_officer') {
      const u: User = {
        id: 'usr-exam',
        name: 'Dr. Alistair Finch',
        email: 'registrar@fortunecollege.edu',
        role: 'examination_officer',
      };
      setCurrentUser(u);
      InsForgeService.setCurrentUser(u);
    } else if (target === 'finance_officer') {
      const u: User = {
        id: 'usr-finance',
        name: 'Mr. Marcus Sterling, FCA',
        email: 'bursar@fortunecollege.edu',
        role: 'finance_officer',
      };
      setCurrentUser(u);
      InsForgeService.setCurrentUser(u);
    } else if (target === 'librarian') {
      const u: User = {
        id: 'usr-librarian',
        name: 'Mrs. Beatrice Vance, MLS',
        email: 'library@fortunecollege.edu',
        role: 'librarian',
      };
      setCurrentUser(u);
      InsForgeService.setCurrentUser(u);
    } else if (target === 'student_affairs') {
      const u: User = {
        id: 'usr-affairs',
        name: 'Dr. Felicia Gomez',
        email: 'studentaffairs@fortunecollege.edu',
        role: 'student_affairs',
      };
      setCurrentUser(u);
      InsForgeService.setCurrentUser(u);
    } else if (target === 'alumni') {
      const u: User = {
        id: 'usr-alumni',
        name: 'Sister Chioma Okonkwo, RN',
        email: 'c.okonkwo@alumni.fortunecollege.edu',
        role: 'alumni',
      };
      setCurrentUser(u);
      InsForgeService.setCurrentUser(u);
    } else if (target === 'parent') {
      const u: User = {
        id: 'usr-parent',
        name: 'Mr. & Mrs. Jenkins',
        email: 'parents.jenkins@example.com',
        role: 'parent',
      };
      setCurrentUser(u);
      InsForgeService.setCurrentUser(u);
    } else if (target === 'admin') {
      const u: User = {
        id: 'usr-admin',
        name: 'Prof. Arthur Vance, Ph.D. RN',
        email: 'provost@fortunecollege.edu',
        role: 'admin',
      };
      setCurrentUser(u);
      InsForgeService.setCurrentUser(u);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F8FA] text-[#172B4D] font-sans antialiased selection:bg-[#00A8B5]/20 selection:text-[#0A2540]">
      {/* Global Notification Banner */}
      {notification && (
        <div className="bg-[#00A8B5] text-white px-4 py-2.5 text-center text-xs font-semibold shadow-md animate-in slide-in-from-top-2 z-50">
          <span>{notification}</span>
        </div>
      )}

      {/* Global Two-Level Header (always accessible) */}
      <Header
        settings={settings}
        currentUser={currentUser}
        onOpenApply={() => handleOpenApply()}
        onOpenSearch={() => setIsSearchModalOpen(true)}
        onOpenPortal={handleOpenPortal}
        onNavigateSection={handleNavigateSection}
        onSwitchUser={(user) => {
          setCurrentUser(user);
          InsForgeService.setCurrentUser(user);
          setActiveView('home');
        }}
        activeView={activeView}
        setActiveView={setActiveView}
      />

      {/* VIEW ROUTER */}
      <main className="flex-1">
        {/* ================= PUBLIC WEBSITE VIEWS ================= */}
        {activeView === 'home' && (
          <>
            {/* 1. Homepage Hero with Floating Information Lead Form */}
            <Hero
              heroConfig={heroConfig}
              programmes={programmes}
              onOpenApply={() => handleOpenApply()}
              onExploreProgrammes={() => handleNavigateSection('programmes')}
              onInquirySubmitted={(inquiry) => {
                triggerNotification(
                  `Thank you ${inquiry.fullName}! Your enquiry for ${inquiry.programmeName} has been submitted to the Admissions Office.`
                );
              }}
            />

            {/* 2. Quick Highlights Ribbon */}
            <QuickHighlights highlights={highlights} />

            {/* 3. Academic Programmes Section */}
            <ProgrammesSection
              programmes={programmes}
              onOpenApply={(prog) => handleOpenApply(prog)}
            />

            {/* 4. Why Choose Fortune */}
            <WhyChooseFortune
              metrics={metrics}
              onOpenCampusTour={() => setIsCampusTourOpen(true)}
            />

            {/* 5. Clinical Education Section */}
            <ClinicalEducation
              onOpenClinicalHub={() => handleOpenPortal('clinical_instructor')}
            />

            {/* 6. Admissions Journey */}
            <AdmissionsJourney onStartApplication={() => handleOpenApply()} />

            {/* 7. Comprehensive Role-Based Portal Access Section */}
            <PortalAccess
              onSelectPortal={handleOpenPortal}
              currentUser={currentUser}
            />

            {/* 8. Student and Alumni Testimonials */}
            <TestimonialsSection testimonials={testimonials} />

            {/* 9. News and Events */}
            <NewsAndEventsSection items={newsEvents} />

            {/* 10. Campus Gallery */}
            <CampusGallery items={gallery} />

            {/* 11. Newsletter Banner */}
            <NewsletterBanner />
          </>
        )}

        {/* Dedicated Public Subpages */}
        {activeView === 'about' && (
          <AboutPage
            settings={settings}
            onOpenApply={() => handleOpenApply()}
            onNavigatePage={(page) => setActiveView(page)}
          />
        )}

        {activeView === 'programmes' && (
          <ProgrammesPage
            programmes={programmes}
            onOpenApply={(prog) => handleOpenApply(prog)}
          />
        )}

        {activeView === 'clinical-training' && (
          <ClinicalTrainingPage
            onOpenApply={() => handleOpenApply()}
            onOpenInstructorPortal={() => handleOpenPortal('clinical_instructor')}
          />
        )}

        {activeView === 'admissions' && (
          <AdmissionsPage
            programmes={programmes}
            onOpenApply={() => handleOpenApply()}
          />
        )}

        {activeView === 'faculty' && <FacultyPage />}

        {activeView === 'news-events' && <NewsEventsPage />}

        {activeView === 'campus-life' && (
          <CampusLifePage onOpenPortal={handleOpenPortal} />
        )}

        {activeView === 'library' && (
          <LibraryPage onOpenPortal={handleOpenPortal} />
        )}

        {activeView === 'contact' && <ContactPage settings={settings} />}

        {/* ================= ROLE PORTALS & DASHBOARDS ================= */}
        {/* 1. Applicant Portal */}
        {activeView === 'applicant' && (
          <ApplicantPortal
            onBackToSite={() => setActiveView('home')}
            onOpenApply={() => handleOpenApply()}
          />
        )}

        {/* 2. Student Portal */}
        {activeView === 'student' && (
          <StudentPortal onBackToSite={() => setActiveView('home')} />
        )}

        {/* 3. Clinical Instructor Portal */}
        {activeView === 'clinical_instructor' && (
          <ClinicalInstructorPortal onBackToSite={() => setActiveView('home')} />
        )}

        {/* 4. Faculty & Lecturer Portal */}
        {activeView === 'lecturer' && (
          <FacultyPortal onBackToSite={() => setActiveView('home')} />
        )}

        {/* 5. Admissions Officer Portal */}
        {activeView === 'admissions_officer' && (
          <AdmissionsOfficerPortal onBackToSite={() => setActiveView('home')} />
        )}

        {/* 6. Examination Officer Portal */}
        {activeView === 'examination_officer' && (
          <ExaminationOfficerPortal onBackToSite={() => setActiveView('home')} />
        )}

        {/* 7. Finance & Bursary Portal */}
        {activeView === 'finance_officer' && (
          <FinancePortal onBackToSite={() => setActiveView('home')} />
        )}

        {/* 8. Medical Librarian Portal */}
        {activeView === 'librarian' && (
          <LibrarianPortal onBackToSite={() => setActiveView('home')} />
        )}

        {/* 9. Student Affairs & Housing Portal */}
        {activeView === 'student_affairs' && (
          <StudentAffairsPortal onBackToSite={() => setActiveView('home')} />
        )}

        {/* 10. Alumni Global Career Portal */}
        {activeView === 'alumni' && (
          <AlumniPortal onBackToSite={() => setActiveView('home')} />
        )}

        {/* 11. Parent & Guardian Portal */}
        {activeView === 'parent' && (
          <ParentPortal onBackToSite={() => setActiveView('home')} />
        )}

        {/* 12. Admin & Central CMS Dashboard */}
        {activeView === 'admin' && (
          <AdminCMSDashboard
            onBackToSite={() => setActiveView('home')}
            onRefreshGlobalData={refreshGlobalData}
            onImpersonateUser={(user: User) => {
              setCurrentUser(user);
              setActiveView(user.role);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onNavigatePageView={(view: string) => {
              setActiveView(view);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}
      </main>

      {/* Global Dark Navy Footer */}
      <Footer
        settings={settings}
        onOpenApply={() => handleOpenApply()}
        onOpenPortal={handleOpenPortal}
        onNavigateSection={handleNavigateSection}
        onNavigateView={(view) => {
          setActiveView(view);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {/* Interactive Global Modals */}
      <SearchModal
        isOpen={isSearchModalOpen}
        onClose={() => setIsSearchModalOpen(false)}
        programmes={programmes}
        onSelectProgramme={(prog) => handleOpenApply(prog)}
        onNavigateSection={(section) => {
          if (section.startsWith('page:')) {
            setActiveView(section.replace('page:', ''));
            window.scrollTo({ top: 0, behavior: 'smooth' });
          } else {
            handleNavigateSection(section);
          }
        }}
      />

      <CampusTourModal
        isOpen={isCampusTourOpen}
        onClose={() => setIsCampusTourOpen(false)}
        onOpenApply={() => handleOpenApply()}
      />

      <ApplicationFlowModal
        isOpen={isApplyModalOpen}
        onClose={() => setIsApplyModalOpen(false)}
        programmes={programmes}
        initialProgramme={selectedProgrammeForApply}
        onApplicationCreated={(app) => {
          triggerNotification(
            `Admission application (${app.id}) recorded! Check the Applicant Portal to track review.`
          );
        }}
      />

      {/* Floating Official WhatsApp Chat Icon on All Pages */}
      <FloatingWhatsApp />
    </div>
  );
}
