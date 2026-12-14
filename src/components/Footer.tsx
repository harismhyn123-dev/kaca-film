import React from 'react';
import { MapPin, Phone, MessageSquare, Clock, Instagram, AtSign } from 'lucide-react';
import { BUSINESS_INFO, createWhatsAppUrl, getDefaultWhatsAppMessage } from '../utils/calculator';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-neutral-950 border-t border-neutral-800 text-neutral-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Col 1 & 2: Brand & Address */}
          <div className="lg:col-span-2 space-y-4">
            <a href="#beranda" className="text-xl font-bold tracking-tight text-white block">
              ClearView <span className="text-amber-500 font-extrabold">Kaca Film</span>
            </a>
            <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed max-w-sm">
              {BUSINESS_INFO.tagline}. Melayani pemasangan kaca film gedung & rumah, sandblast motif custom, cutting sticker, dan digital printing di Jabodetabek dengan garansi dan hasil rapi.
            </p>
            <div className="space-y-2 pt-2 text-xs text-neutral-300">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>{BUSINESS_INFO.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{BUSINESS_INFO.phoneFormatted}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{BUSINESS_INFO.operatingHours}</span>
              </div>
            </div>
          </div>

          {/* Col 3: Layanan Unggulan */}
          <div className="space-y-3">
            <div className="text-xs font-semibold uppercase tracking-wider text-white">
              Layanan Unggulan
            </div>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#layanan" className="hover:text-amber-400 transition-colors">Kaca Film Gedung & Kantor</a>
              </li>
              <li>
                <a href="#layanan" className="hover:text-amber-400 transition-colors">Kaca Film Rumah Tolak Panas</a>
              </li>
              <li>
                <a href="#layanan" className="hover:text-amber-400 transition-colors">Sandblast Partisi Ruang Meeting</a>
              </li>
              <li>
                <a href="#layanan" className="hover:text-amber-400 transition-colors">Sandblast Motif Garis & Logo</a>
              </li>
              <li>
                <a href="#layanan" className="hover:text-amber-400 transition-colors">Cutting Sticker Vinyl & Branding</a>
              </li>
              <li>
                <a href="#layanan" className="hover:text-amber-400 transition-colors">Sticker One Way Vision</a>
              </li>
            </ul>
          </div>

          {/* Col 4: Area Pemasangan */}
          <div className="space-y-3">
            <div className="text-xs font-semibold uppercase tracking-wider text-white">
              Area Layanan Jabodetabek
            </div>
            <ul className="space-y-2 text-xs text-neutral-400">
              <li>Jakarta Pusat, Selatan, Barat, Timur, Utara</li>
              <li>Kota Bekasi & Kabupaten Bekasi</li>
              <li>Tangerang Kota, Tangsel, BSD, Serpong</li>
              <li>Kota Depok & Cibubur</li>
              <li>Kota Bogor & Sekitarnya</li>
              <li className="text-amber-400 pt-1 font-medium">*Gratis Survey Lokasi Langsung</li>
            </ul>
          </div>

          {/* Col 5: Hubungi Kami */}
          <div className="space-y-3">
            <div className="text-xs font-semibold uppercase tracking-wider text-white">
              Kontak Cepat
            </div>
            <div className="space-y-2">
              <a
                href={createWhatsAppUrl(getDefaultWhatsAppMessage())}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-amber-400 hover:bg-amber-300 text-neutral-950 font-semibold rounded-lg text-xs transition-colors"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Konsultasi WhatsApp</span>
              </a>
              <div className="flex flex-col gap-2 pt-2">
                <a
                  href={BUSINESS_INFO.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram @clearviewkacafilm"
                  className="inline-flex items-center gap-2 text-xs text-neutral-300 hover:text-pink-400 transition-colors"
                >
                  <div className="p-1.5 bg-neutral-900 rounded border border-neutral-800 text-pink-400">
                    <Instagram className="w-3.5 h-3.5" />
                  </div>
                  <span>{BUSINESS_INFO.instagramHandle}</span>
                </a>
                <a
                  href={BUSINESS_INFO.threads}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Threads @clearviewkacafilm.id"
                  className="inline-flex items-center gap-2 text-xs text-neutral-300 hover:text-white transition-colors"
                >
                  <div className="p-1.5 bg-neutral-900 rounded border border-neutral-800 text-white">
                    <AtSign className="w-3.5 h-3.5" />
                  </div>
                  <span>{BUSINESS_INFO.threadsHandle}</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Clean copyright and SEO footer */}
        <div className="pt-8 border-t border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-400">
          <div>
            © {currentYear} ClearView Kaca Film. Hak cipta dilindungi undang-undang.
          </div>
          <div className="text-neutral-400 text-[11px]">
            Solusi Kaca Film, Sandblast, Stiker & Digital Printing Profesional Jabodetabek
          </div>
        </div>
      </div>
    </footer>
  );
};
