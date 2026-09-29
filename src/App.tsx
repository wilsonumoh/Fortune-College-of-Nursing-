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

// Layout & Sections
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

// Modals & Portals
import { SearchModal } from './components/SearchModal';
import { CampusTourModal } from './components/CampusTourModal';
import { ApplicationFlowModal } from './components/portals/ApplicationFlowModal';
import { ApplicantPortal } from './components/portals/ApplicantPortal';
import { StudentPortal } from './components/portals/StudentPortal';
import { ClinicalInstructorPortal } from './components/portals/ClinicalInstructorPortal';
import { AdminCMSDashboard } from './components/portals/AdminCMSDashboard';

export default function App() {
  // Navigation & View State
  const [activeView, setActiveView] = useState<string>('home');
  const [currentUser, setCurrentUser] = useState<User>(InsForgeService.getCurrentUser());

  // Dynamic Data Sources from InsForge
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

  // Global Notification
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

    // Set demo user based on target portal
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

      {/* Global Two-Level Header (always visible or synced) */}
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

            {/* 7. Portal Access Section */}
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

        {/* APPLICANT PORTAL */}
        {activeView === 'applicant' && (
          <ApplicantPortal
            onBackToSite={() => setActiveView('home')}
            onOpenApply={() => handleOpenApply()}
          />
        )}

        {/* STUDENT PORTAL */}
        {activeView === 'student' && (
          <StudentPortal onBackToSite={() => setActiveView('home')} />
        )}

        {/* CLINICAL INSTRUCTOR PORTAL */}
        {activeView === 'clinical_instructor' && (
          <ClinicalInstructorPortal onBackToSite={() => setActiveView('home')} />
        )}

        {/* ADMIN CMS DASHBOARD */}
        {activeView === 'admin' && (
          <AdminCMSDashboard
            onBackToSite={() => setActiveView('home')}
            onRefreshGlobalData={refreshGlobalData}
          />
        )}
      </main>

      {/* Global Dark Navy Footer */}
      <Footer
        settings={settings}
        onOpenApply={() => handleOpenApply()}
        onOpenPortal={handleOpenPortal}
        onNavigateSection={handleNavigateSection}
      />

      {/* Interactive Global Modals */}
      <SearchModal
        isOpen={isSearchModalOpen}
        onClose={() => setIsSearchModalOpen(false)}
        programmes={programmes}
        onSelectProgramme={(prog) => handleOpenApply(prog)}
        onNavigateSection={handleNavigateSection}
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
    </div>
  );
}
