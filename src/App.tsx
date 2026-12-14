/**
 * ClearView Kaca Film - Website Utama
 * Solusi Kaca Film, Sandblast, Sticker & Digital Printing Profesional
 * Wilayah Layanan: Jabodetabek
 */

import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { PortfolioSection } from './components/PortfolioSection';
import { AboutSection } from './components/AboutSection';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';

export default function App() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 flex flex-col font-sans selection:bg-amber-400 selection:text-neutral-950">
      {/* Top Bar Navigation */}
      <Navbar onNavigate={scrollToSection} />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* Hero Section */}
        <Hero onScrollTo={scrollToSection} />

        {/* Layanan Lengkap */}
        <ServicesSection />

        {/* Portofolio Galeri Proyek */}
        <PortfolioSection />

        {/* Tentang Kami & Garansi Kualitas */}
        <AboutSection />

        {/* FAQ - Tanya Jawab Teknis & Layanan */}
        <FaqSection />

        {/* Kontak, Workshop Maps & Formulir Konsultasi */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating WhatsApp Quick Action Button */}
      <FloatingWhatsApp />
    </div>
  );
}
