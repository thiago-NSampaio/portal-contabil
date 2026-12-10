import React, { useState } from 'react';
import AudienceSection from './components/AudienceSection.jsx';
import HeroSection from './components/HeroSection.jsx';
import PortalHeader from './components/PortalHeader.jsx';
import PillarsSection from './components/PillarsSection.jsx';
import ServicesSection from './components/ServicesSection.jsx';
import ChecklistSection from './components/ChecklistSection.jsx';
import FaqSection from './components/FaqSection.jsx';
import FooterSection from './components/FooterSection.jsx';
import FloatingWhatsApp from './components/FloatingWhatsApp.jsx';

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <PortalHeader menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <div inert={menuOpen}>
        <main className="portal-main" id="conteudo" tabIndex={-1}>
          <HeroSection />
          <ServicesSection />
          <PillarsSection />
          <AudienceSection />
          <ChecklistSection />
          <FaqSection />
        </main>
        <FooterSection />
        <FloatingWhatsApp />
      </div>
    </>
  );
}
