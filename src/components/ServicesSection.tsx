import React, { useState } from 'react';
import { MessageSquare, Check, ShieldCheck, Sparkles, SlidersHorizontal } from 'lucide-react';
import { SERVICES_DATA, SERVICE_CATEGORIES, ServiceItem } from '../data/servicesData';
import { createWhatsAppUrl, getServiceInquiryMessage } from '../utils/calculator';

export const ServicesSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedServiceForModal, setSelectedServiceForModal] = useState<ServiceItem | null>(null);

  const filteredServices = activeCategory === 'all'
    ? SERVICES_DATA
    : SERVICES_DATA.filter((s) => s.category === activeCategory);

  return (
    <section id="layanan" className="py-16 sm:py-24 bg-neutral-900/60 border-t border-b border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="text-xs font-semibold tracking-wider text-amber-400 uppercase mb-2">
              Layanan Spesialis ClearView
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight [text-wrap:balance]">
              Solusi Kaca Film, Sandblast, Stiker & Digital Printing Terlengkap
            </h2>
            <p className="mt-3 text-sm sm:text-base text-neutral-300 max-w-2xl">
              Kami menghadirkan material kualitas terbaik dengan teknik pemasangan presisi untuk kebutuhan gedung perkantoran, ruko, restoran, hingga hunian pribadi di Jabodetabek.
            </p>
          </div>
        </div>

        {/* Category Filter Controls */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar">
          {SERVICE_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all whitespace-nowrap shrink-0 ${
                activeCategory === cat.id
                  ? 'bg-amber-400 text-neutral-950 shadow-sm'
                  : 'bg-neutral-800/80 text-neutral-300 hover:text-white hover:bg-neutral-800 border border-neutral-700/60'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service, idx) => {
            const waUrl = createWhatsAppUrl(getServiceInquiryMessage(service.title));
            return (
              <div
                key={service.id}
                className="flex flex-col justify-between bg-neutral-950 border border-neutral-800 rounded-xl overflow-hidden hover:border-neutral-700 transition-all group"
              >
                <div>
                  {/* Visual card header if image available or subtle patterned accent */}
                  {service.imageSrc ? (
                    <div className="relative aspect-[16/9] w-full overflow-hidden bg-neutral-900 border-b border-neutral-800">
                      <img
                        src={service.imageSrc}
                        alt={service.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-transparent to-transparent" />
                      <div className="absolute top-3 left-3 text-[11px] font-semibold text-neutral-200 bg-neutral-950/80 backdrop-blur-md px-2.5 py-1 rounded border border-neutral-700/60">
                        {service.category.toUpperCase().replace('-', ' ')}
                      </div>
                    </div>
                  ) : (
                    <div className="p-4 bg-gradient-to-r from-neutral-900 to-neutral-800/50 border-b border-neutral-800 flex items-center justify-between">
                      <span className="text-xs font-semibold text-amber-400 uppercase tracking-wide">
                        {service.category.toUpperCase().replace('-', ' ')}
                      </span>
                      <span className="text-xs text-neutral-400 font-mono">0{idx + 1}</span>
                    </div>
                  )}

                  <div className="p-6">
                    <h3 className="text-lg font-bold text-white group-hover:text-amber-400 transition-colors leading-snug">
                      {service.title}
                    </h3>

                    <p className="mt-2.5 text-xs sm:text-sm text-neutral-300 leading-relaxed">
                      {service.summary}
                    </p>

                    {/* Specs List */}
                    <div className="mt-4 pt-4 border-t border-neutral-800/80 space-y-2">
                      {service.specs.map((spec) => (
                        <div key={spec} className="flex items-center gap-2 text-xs text-neutral-300">
                          <Check className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                          <span>{spec}</span>
                        </div>
                      ))}
                    </div>

                    {/* Key features */}
                    <div className="mt-3 space-y-1.5">
                      {service.features.map((feat) => (
                        <div key={feat} className="text-[11px] text-neutral-400 flex items-start gap-1.5">
                          <span className="text-neutral-600">·</span>
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card CTA Footer */}
                <div className="p-6 pt-0 mt-2">
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-neutral-950 bg-amber-400 hover:bg-amber-300 active:scale-98 rounded-lg shadow-sm transition-all"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Konsultasi Layanan Ini</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Extra Feature Info Banner */}
        <div className="mt-12 p-6 sm:p-8 rounded-2xl bg-neutral-950 border border-neutral-800 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-amber-400/10 rounded-xl text-amber-400 shrink-0">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-base font-bold text-white">Butuh Desain Custom atau Ukuran Khusus?</h4>
              <p className="text-xs sm:text-sm text-neutral-300 mt-1 max-w-xl">
                Kirimkan foto kaca, ukuran panjang x tinggi, atau denah partisi ruangan Anda. Tim desainer kami siap membuatkan simulasi mockup visual sebelum pengerjaan.
              </p>
            </div>
          </div>
          <a
            href={createWhatsAppUrl('Halo ClearView Kaca Film, saya punya kebutuhan kaca ukuran/desain khusus. Bisa dibantu konsultasi dan estimasinya?')}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-3 text-xs sm:text-sm font-semibold text-neutral-950 bg-amber-400 hover:bg-amber-300 rounded-lg whitespace-nowrap shrink-0 transition-colors"
          >
            Konsultasi Desain Custom
          </a>
        </div>
      </div>
    </section>
  );
};
