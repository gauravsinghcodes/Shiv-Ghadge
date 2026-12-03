import { useState } from 'react';
import type { TestCategory } from './data/tests';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { TestCategoryGrid } from './components/TestCategoryGrid';
import { OurTestsSection } from './components/OurTestsSection';
import { MensHealthSection, WomensHealthSection } from './components/GenderHealthSection';
import { HealthPackagesSection } from './components/HealthPackagesSection';
import { AboutSection } from './components/AboutSection';
import { WhyChooseUs } from './components/WhyChooseUs';
import { GoogleReviews } from './components/GoogleReviews';
import { FAQSection } from './components/FAQSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { BookTestModal } from './components/BookTestModal';
import { FloatingActions } from './components/FloatingActions';

export function App() {
  const [selectedCategory, setSelectedCategory] = useState<TestCategory | 'All'>('All');
  const [bookingModal, setBookingModal] = useState<{ open: boolean; subject: string }>({
    open: false,
    subject: '',
  });
  const [contactEnquiry, setContactEnquiry] = useState('');

  const handleOpenEnquiry = (subject = '') => {
    setBookingModal({ open: true, subject });
  };

  const handleJumpToContact = (subject: string) => {
    setContactEnquiry(subject);
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-white text-[#526071]">
      <Navbar onBookTest={() => handleOpenEnquiry('General Diagnostic Test Enquiry')} />

      <main>
        <HeroSection />
        <AboutSection />
        <WhyChooseUs />
        <TestCategoryGrid
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />
        <OurTestsSection
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          onEnquire={handleOpenEnquiry}
        />
        <HealthPackagesSection onEnquire={handleOpenEnquiry} />
        <MensHealthSection onEnquire={handleOpenEnquiry} />
        <WomensHealthSection onEnquire={handleOpenEnquiry} />
        <GoogleReviews />
        <FAQSection />
        <ContactSection preselectedEnquiry={contactEnquiry} />
      </main>

      <Footer />
      <FloatingActions />

      <BookTestModal
        isOpen={bookingModal.open}
        subject={bookingModal.subject}
        onClose={() => setBookingModal({ open: false, subject: '' })}
        onJumpToContactForm={handleJumpToContact}
      />
    </div>
  );
}

export default App;
