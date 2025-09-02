
import React, { useState } from 'https://aistudiocdn.com/react@^19.1.1';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import ServicesSection from './components/ServicesSection';
import WhyHireUsSection from './components/WhyHireUsSection';
import LoanBenefitsSection from './components/LoanBenefitsSection';
import LocationSection from './components/LocationSection';
import AboutUsSection from './components/AboutUsSection';
import FaqSection from './components/FaqSection';
import CallToActionSection from './components/CallToActionSection';
import Footer from './components/Footer';
import LoanModal from './components/LoanModal';
import BlogSection from './components/BlogSection';

const App: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <div className="bg-white text-gray-800 font-sans">
      <Header onOpenModal={openModal} />
      <main>
        <HeroSection onOpenModal={openModal} />
        <ServicesSection />
        <WhyHireUsSection />
        <LoanBenefitsSection onOpenModal={openModal} />
        <LocationSection />
        <BlogSection />
        <AboutUsSection />
        <FaqSection />
        <CallToActionSection onOpenModal={openModal} />
      </main>
      <Footer />
      <LoanModal isOpen={isModalOpen} onClose={closeModal} />
    </div>
  );
};

export default App;