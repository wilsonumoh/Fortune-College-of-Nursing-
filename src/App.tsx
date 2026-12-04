import React, { useState, useEffect } from 'react';
import { FirebaseService } from './services/firebaseService';
import { syncAppFavicon } from './lib/favicon';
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
  UserRole,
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
import { AuthModal } from './components/AuthModal';
import { PasswordSettingsModal } from './components/PasswordSettingsModal';
import { AdmissionsClosedModal } from './components/AdmissionsClosedModal';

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
  const [currentUser, setCurrentUser] = useState<User>(FirebaseService.getCurrentUser());

  // Dynamic Data Sources backed by Cloud Firestore & local cache
  const [settings, setSettings] = useState<InstitutionSettings>(FirebaseService.getSettings());
  const [heroConfig, setHeroConfig] = useState<HeroConfig>(FirebaseService.getHeroConfig());
  const [highlights, setHighlights] = useState<QuickHighlight[]>(FirebaseService.getHighlights());
  const [programmes, setProgrammes] = useState<Programme[]>(FirebaseService.getProgrammes());
  const [metrics, setMetrics] = useState<MetricStat[]>(FirebaseService.getMetrics());
  const [testimonials, setTestimonials] = useState<Testimonial[]>(FirebaseService.getTestimonials());
  const [newsEvents, setNewsEvents] = useState<NewsEventItem[]>(FirebaseService.getNewsAndEvents());
  const [gallery, setGallery] = useState<GalleryItem[]>(FirebaseService.getGallery());

  // Modals
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [selectedProgrammeForApply, setSelectedProgrammeForApply] = useState<Programme | null>(null);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const [isCampusTourOpen, setIsCampusTourOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authTargetRole, setAuthTargetRole] = useState<UserRole | null>(null);
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const [isAdmissionsClosedModalOpen, setIsAdmissionsClosedModalOpen] = useState(false);

  // Global Notification Banner
  const [notification, setNotification] = useState<string | null>(null);

  const triggerNotification = (text: string) => {
    setNotification(text);
    setTimeout(() => setNotification(null), 4000);
  };

  const refreshGlobalData = () => {
    setCurrentUser(FirebaseService.getCurrentUser());
    setSettings(FirebaseService.getSettings());
    setHeroConfig(FirebaseService.getHeroConfig());
    setHighlights(FirebaseService.getHighlights());
    setProgrammes(FirebaseService.getProgrammes());
    setMetrics(FirebaseService.getMetrics());
    setTestimonials(FirebaseService.getTestimonials());
    setNewsEvents(FirebaseService.getNewsAndEvents());
    setGallery(FirebaseService.getGallery());
  };

  useEffect(() => {
    const unsubscribe = FirebaseService.onChange(() => {
      refreshGlobalData();
    });
    void FirebaseService.initCloudSync();
    return unsubscribe;
  }, []);

  // Dynamically sync uploaded or updated institution logo to browser favicon & document title
  useEffect(() => {
    syncAppFavicon(settings.logoUrl, settings.name);
  }, [settings.logoUrl, settings.name]);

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
    if (settings.admissionsOpen === false) {
      setIsAdmissionsClosedModalOpen(true);
      return;
    }
    if (programme) {
      setSelectedProgrammeForApply(programme);
    } else {
      setSelectedProgrammeForApply(programmes[0] || null);
    }
    setIsApplyModalOpen(true);
  };

  const handleOpenPortal = (portalType?: string) => {
    const target = (portalType || 'applicant') as UserRole;
    const isAuthenticated =
      currentUser.role !== 'public' &&
      FirebaseService.auth.isAuthenticated();

    // Allow immediate entry when already authenticated as this role (or as Executive Admin)
    if (isAuthenticated && (currentUser.role === target || currentUser.role === 'admin')) {
      setActiveView(target);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    // Otherwise open the authentic Login / Sign-Up dialog targeted to the requested portal role
    setAuthTargetRole(target);
    setIsAuthModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col overflow-x-clip bg-[#F5F8FA] text-[#172B4D] font-sans antialiased selection:bg-[#00A8B5]/20 selection:text-[#0A2540]">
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
          FirebaseService.setCurrentUser(user);
          setActiveView('home');
        }}
        activeView={activeView}
        setActiveView={setActiveView}
        onOpenAuth={() => {
          setAuthTargetRole(null);
          setIsAuthModalOpen(true);
        }}
        onSignOut={async () => {
          await FirebaseService.auth.signOut();
          setCurrentUser(FirebaseService.getCurrentUser());
          setActiveView('home');
          triggerNotification('Signed out of institutional account.');
        }}
        onOpenPasswordSettings={() => setIsPasswordModalOpen(true)}
      />

      {/* VIEW ROUTER */}
      <main className="flex-1 min-w-0">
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
              currentUser={currentUser}
              onOpenApply={(prog) => handleOpenApply(prog)}
              onProgrammeChanged={(msg) => {
                refreshGlobalData();
                triggerNotification(msg);
              }}
              onOpenAdminCMS={() => handleOpenPortal('admin')}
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
            currentUser={currentUser}
            onOpenApply={(prog) => handleOpenApply(prog)}
            onProgrammeChanged={(msg) => {
              refreshGlobalData();
              triggerNotification(msg);
            }}
            onOpenAdminCMS={() => handleOpenPortal('admin')}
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
            currentUser={currentUser}
            onBackToSite={() => setActiveView('home')}
            onRefreshGlobalData={refreshGlobalData}
            onImpersonateUser={(user: User) => {
              setCurrentUser({ ...user, isCloudAuthenticated: true });
              setActiveView(user.role);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onNavigatePageView={(view: string) => {
              setActiveView(view);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenAuth={() => setIsAuthModalOpen(true)}
          />
        )}
      </main>

      {/* Global Dark Navy Footer */}
      <Footer
        settings={settings}
        programmes={programmes}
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

      <AdmissionsClosedModal
        isOpen={isAdmissionsClosedModalOpen}
        settings={settings}
        onClose={() => setIsAdmissionsClosedModalOpen(false)}
        onGoToInquiryForm={() => handleNavigateSection('request-programme-info')}
      />

      <AuthModal
        isOpen={isAuthModalOpen}
        targetRole={authTargetRole}
        currentUser={currentUser}
        onClose={() => {
          setIsAuthModalOpen(false);
          setAuthTargetRole(null);
        }}
        onAuthenticated={(user) => {
          setCurrentUser(user);
          refreshGlobalData();
          const destinationView =
            user.role === 'admin' && authTargetRole && authTargetRole !== 'public'
              ? authTargetRole
              : user.role;

          if (destinationView !== 'public') {
            setActiveView(destinationView);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }

          if (
            authTargetRole &&
            authTargetRole !== 'public' &&
            user.role !== authTargetRole &&
            user.role !== 'admin'
          ) {
            triggerNotification(
              `Signed in as ${user.name}. Your account does not hold ${authTargetRole.replace('_', ' ')} privileges, so your ${user.role.replace('_', ' ')} dashboard was opened.`
            );
          } else {
            triggerNotification(
              `Signed in as ${user.name} (${user.role.replace('_', ' ')}).`
            );
          }
          setAuthTargetRole(null);
        }}
      />

      <PasswordSettingsModal
        isOpen={isPasswordModalOpen}
        onClose={() => setIsPasswordModalOpen(false)}
        currentUser={currentUser}
        onPasswordUpdated={() => triggerNotification('Your account password has been updated.')}
      />

      {/* Floating Official WhatsApp Chat Icon on All Pages */}
      <FloatingWhatsApp />
    </div>
  );
}
