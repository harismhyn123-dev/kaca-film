import React, { useState } from 'react';
import { Menu, X, MessageSquare, Phone, Instagram, AtSign } from 'lucide-react';
import { BUSINESS_INFO, createWhatsAppUrl, getDefaultWhatsAppMessage } from '../utils/calculator';

interface NavbarProps {
  onNavigate?: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Beranda', href: '#beranda' },
    { label: 'Layanan', href: '#layanan' },
    { label: 'Portofolio', href: '#portofolio' },
    { label: 'Tentang Kami', href: '#tentang-kami' },
    { label: 'Kontak', href: '#kontak' }
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetId = href.replace('#', '');
    if (onNavigate) {
      onNavigate(targetId);
    }
    const elem = document.getElementById(targetId);
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const whatsappUrl = createWhatsAppUrl(getDefaultWhatsAppMessage());

  return (
    <header className="sticky top-0 z-40 w-full bg-neutral-950/90 backdrop-blur-md border-b border-neutral-800 transition-all">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-8 px-4 sm:px-6 lg:px-8 h-20">
        {/* Zone 1: Brand Wordmark (Single text element) */}
        <a
          href="#beranda"
          onClick={(e) => handleNavClick(e, '#beranda')}
          className="text-xl sm:text-2xl font-bold tracking-tight text-white whitespace-nowrap shrink-0 hover:text-amber-400 transition-colors"
        >
          ClearView <span className="text-amber-500 font-extrabold">Kaca Film</span>
        </a>

        {/* Zone 2: Single-line Navigation Links */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-neutral-300">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="hover:text-amber-400 transition-colors whitespace-nowrap shrink-0 py-1"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Social & Primary Action */}
        <div className="hidden sm:flex items-center gap-2.5 shrink-0">
          <a
            href={BUSINESS_INFO.instagram}
            target="_blank"
            rel="noopener noreferrer"
            title="Instagram: @clearviewkacafilm"
            aria-label="Instagram @clearviewkacafilm"
            className="p-2 text-neutral-400 hover:text-pink-400 hover:bg-neutral-900 rounded-lg transition-colors"
          >
            <Instagram className="w-4 h-4" />
          </a>
          <a
            href={BUSINESS_INFO.threads}
            target="_blank"
            rel="noopener noreferrer"
            title="Threads: @clearviewkacafilm.id"
            aria-label="Threads @clearviewkacafilm.id"
            className="p-2 text-neutral-400 hover:text-white hover:bg-neutral-900 rounded-lg transition-colors"
          >
            <AtSign className="w-4 h-4" />
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold tracking-wide uppercase text-neutral-950 bg-amber-400 hover:bg-amber-300 active:scale-98 rounded-lg shadow-sm transition-all whitespace-nowrap shrink-0 ml-1"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Konsultasi WhatsApp</span>
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="flex sm:hidden items-center gap-2">
          <a
            href={BUSINESS_INFO.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram @clearviewkacafilm"
            className="p-2 text-neutral-400 hover:text-pink-400 rounded-lg"
          >
            <Instagram className="w-4 h-4" />
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat WhatsApp"
            className="p-2 text-neutral-950 bg-amber-400 rounded-lg hover:bg-amber-300 transition-colors"
          >
            <MessageSquare className="w-5 h-5" />
          </a>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Tutup navigasi' : 'Buka navigasi'}
            className="p-2 text-neutral-300 hover:text-white rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-400"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-neutral-800 bg-neutral-950/98 px-6 py-6 transition-all">
          <div className="flex flex-col space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-base font-medium text-neutral-200 hover:text-amber-400 transition-colors py-1"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-4 border-t border-neutral-800 flex flex-col gap-3">
              <div className="grid grid-cols-2 gap-2 pb-1">
                <a
                  href={BUSINESS_INFO.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium text-neutral-300 bg-neutral-900 border border-neutral-800 rounded-lg hover:text-pink-400 hover:border-pink-500/40"
                >
                  <Instagram className="w-3.5 h-3.5 text-pink-400" />
                  <span>{BUSINESS_INFO.instagramHandle}</span>
                </a>
                <a
                  href={BUSINESS_INFO.threads}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium text-neutral-300 bg-neutral-900 border border-neutral-800 rounded-lg hover:text-white hover:border-neutral-600"
                >
                  <AtSign className="w-3.5 h-3.5" />
                  <span>{BUSINESS_INFO.threadsHandle}</span>
                </a>
              </div>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-neutral-950 bg-amber-400 rounded-lg hover:bg-amber-300 transition-all"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Konsultasi WhatsApp</span>
              </a>
              <a
                href={`tel:${BUSINESS_INFO.phone}`}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-medium text-neutral-300 bg-neutral-900 border border-neutral-800 rounded-lg hover:bg-neutral-800 transition-all"
              >
                <Phone className="w-3.5 h-3.5 text-amber-400" />
                <span>Telepon: {BUSINESS_INFO.phoneFormatted}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
