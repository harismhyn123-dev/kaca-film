import React, { useState } from 'react';
import { MessageSquare, ArrowRight, ShieldCheck, MapPin, Award, Clock, Instagram, AtSign } from 'lucide-react';
import { BUSINESS_INFO, createWhatsAppUrl, getDefaultWhatsAppMessage } from '../utils/calculator';

interface HeroProps {
  onScrollTo: (sectionId: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onScrollTo }) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const defaultWhatsAppUrl = createWhatsAppUrl(getDefaultWhatsAppMessage());

  const trustPoints = [
    {
      icon: MapPin,
      title: 'Wilayah Layanan Jabodetabek',
      desc: 'Jakarta, Bogor, Depok, Tangerang & Bekasi'
    },
    {
      icon: ShieldCheck,
      title: 'Garansi Pemasangan Rapi',
      desc: 'Material original anti-gelembung & anti-pudar'
    },
    {
      icon: Award,
      title: 'Teknisi 8+ Tahun Berpengalaman',
      desc: 'Pengerjaan presisi standar korporat & gedung'
    },
    {
      icon: Clock,
      title: 'Gratis Survey & Konsultasi',
      desc: 'Survey ukur lokasi & pembuatan mockup desain'
    }
  ];

  return (
    <section id="beranda" className="relative pt-6 pb-16 lg:pt-12 lg:pb-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Split Grid: Value Proposition + Primary Focal Image */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Headlines & CTAs */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            {/* Clean Sub-kicker / Category lead (No pill badge) */}
            <div className="text-xs sm:text-sm font-semibold tracking-wider text-amber-400 uppercase mb-3">
              ClearView Kaca Film Jabodetabek · Berpengalaman & Bergaransi
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.18] mb-6 [text-wrap:balance]">
              Solusi Kaca Film, Sandblast, Sticker & Digital Printing Terbaik untuk Rumah, Kantor dan Tempat Usaha Anda
            </h1>

            <p className="text-base sm:text-lg text-neutral-300 leading-relaxed mb-8 max-w-2xl">
              Melayani pemasangan kaca film, sandblast, sticker & digital printing dan berbagai kebutuhan dekorasi kaca dengan hasil rapi, berkualitas, dan profesional.
            </p>

            {/* CTAs Group */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-8">
              <a
                href={defaultWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-bold text-neutral-950 bg-amber-400 hover:bg-amber-300 active:scale-98 rounded-lg shadow-lg shadow-amber-500/10 transition-all whitespace-nowrap shrink-0"
              >
                <MessageSquare className="w-4 h-4 fill-neutral-950" />
                <span>Konsultasi via WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={() => onScrollTo('portofolio')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-white bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 hover:border-neutral-600 rounded-lg transition-all whitespace-nowrap shrink-0"
              >
                <span>Lihat Portofolio</span>
                <ArrowRight className="w-4 h-4 text-neutral-400" />
              </button>

              <button
                type="button"
                onClick={() => onScrollTo('layanan')}
                className="inline-flex items-center justify-center px-4 py-3.5 text-sm font-medium text-neutral-300 hover:text-white transition-colors whitespace-nowrap shrink-0"
              >
                <span>Lihat Layanan</span>
              </button>
            </div>

            {/* Micro proof line with Workshop & Social Handles */}
            <div className="flex flex-wrap items-center gap-y-2 gap-x-4 text-xs text-neutral-400 pt-3 border-t border-neutral-800/80">
              <div className="flex items-center gap-1.5">
                <span className="text-amber-400 font-semibold">Workshop:</span>
                <span>{BUSINESS_INFO.address}</span>
              </div>
              <div className="flex items-center gap-3 border-l border-neutral-800 pl-4">
                <a
                  href={BUSINESS_INFO.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-neutral-300 hover:text-pink-400 transition-colors"
                >
                  <Instagram className="w-3.5 h-3.5 text-pink-400" />
                  <span>{BUSINESS_INFO.instagramHandle}</span>
                </a>
                <a
                  href={BUSINESS_INFO.threads}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-neutral-300 hover:text-white transition-colors"
                >
                  <AtSign className="w-3.5 h-3.5 text-neutral-400" />
                  <span>{BUSINESS_INFO.threadsHandle}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Focal Carrier */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden border border-neutral-800 shadow-2xl bg-neutral-900 aspect-[4/3] sm:aspect-[16/11] lg:aspect-square">
              {/* Fallback container until image loads */}
              {!imageLoaded && (
                <div className="absolute inset-0 bg-gradient-to-tr from-neutral-900 to-neutral-800 animate-pulse flex items-center justify-center">
                  <span className="text-xs text-neutral-500">Memuat foto pemasangan...</span>
                </div>
              )}
              <img
                src="/images/portfolio/kaca_film_fasad_arsitektur.jpg"
                alt="Pemasangan kaca film solar control di gedung arsitektur modern oleh teknisi ClearView"
                className={`w-full h-full object-cover transition-opacity duration-500 ${
                  imageLoaded ? 'opacity-100' : 'opacity-0'
                }`}
                onLoad={() => setImageLoaded(true)}
                referrerPolicy="no-referrer"
              />

              {/* Scrim Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-transparent to-transparent pointer-events-none" />

              {/* Inset Photo Caption */}
              <div className="absolute bottom-4 left-4 right-4 p-3 bg-neutral-950/85 backdrop-blur-md rounded-lg border border-neutral-800 text-xs">
                <div className="font-semibold text-white">Instalasi Kaca Film High Heat Rejection Fasad Gedung</div>
                <div className="text-neutral-400 text-[11px] mt-0.5">TB Simatupang, Jakarta · Reduksi panas hingga 88% & anti-silau</div>
              </div>
            </div>
          </div>
        </div>

        {/* 4-Column Regional & Trust Strip */}
        <div className="mt-14 pt-8 border-t border-neutral-800 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trustPoints.map((point) => {
            const Icon = point.icon;
            return (
              <div key={point.title} className="flex items-start gap-3.5 p-3 rounded-lg bg-neutral-900/40 border border-neutral-800/60">
                <div className="p-2 rounded-md bg-amber-400/10 text-amber-400 shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-white leading-tight">{point.title}</h3>
                  <p className="text-xs text-neutral-400 mt-1 leading-snug">{point.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
