import React, { useState, useMemo, useEffect } from 'react';
import { PORTFOLIO_DATA, PORTFOLIO_CATEGORIES, PortfolioItem } from '../data/portfolioData';
import { MapPin, MessageSquare, ExternalLink, X, CheckCircle2, Search, ChevronLeft, ChevronRight } from 'lucide-react';
import { createWhatsAppUrl, getPortfolioInquiryMessage } from '../utils/calculator';

export const PortfolioSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeModalItem, setActiveModalItem] = useState<PortfolioItem | null>(null);
  const [visibleCount, setVisibleCount] = useState<number>(12);

  // Compute category counts
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: PORTFOLIO_DATA.length };
    PORTFOLIO_DATA.forEach((item) => {
      counts[item.category] = (counts[item.category] || 0) + 1;
    });
    return counts;
  }, []);

  // Filter projects by category and search term
  const filteredProjects = useMemo(() => {
    return PORTFOLIO_DATA.filter((p) => {
      const matchesCategory = activeCategory === 'all' || p.category === activeCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.client.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        p.serviceType.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        (p.tag && p.tag.toLowerCase().includes(q));
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  // Reset visible count when switching categories or searching
  const handleCategoryChange = (catId: string) => {
    setActiveCategory(catId);
    setVisibleCount(12);
  };

  const displayedProjects = filteredProjects.slice(0, visibleCount);

  // Modal navigation handlers
  const handlePrevItem = () => {
    if (!activeModalItem) return;
    const currentIndex = filteredProjects.findIndex((item) => item.id === activeModalItem.id);
    if (currentIndex > 0) {
      setActiveModalItem(filteredProjects[currentIndex - 1]);
    } else {
      setActiveModalItem(filteredProjects[filteredProjects.length - 1]);
    }
  };

  const handleNextItem = () => {
    if (!activeModalItem) return;
    const currentIndex = filteredProjects.findIndex((item) => item.id === activeModalItem.id);
    if (currentIndex < filteredProjects.length - 1) {
      setActiveModalItem(filteredProjects[currentIndex + 1]);
    } else {
      setActiveModalItem(filteredProjects[0]);
    }
  };

  // Keyboard navigation for lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!activeModalItem) return;
      if (e.key === 'Escape') setActiveModalItem(null);
      if (e.key === 'ArrowLeft') handlePrevItem();
      if (e.key === 'ArrowRight') handleNextItem();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeModalItem, filteredProjects]);

  return (
    <section id="portofolio" className="py-16 sm:py-24 bg-neutral-900/40 border-b border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="text-xs font-semibold tracking-wider text-amber-400 uppercase mb-2">
              Galeri Hasil Pekerjaan Nyata
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight [text-wrap:balance]">
              Portofolio Pemasangan Kaca Film, Sandblast & Stiker
            </h2>
            <p className="mt-3 text-sm sm:text-base text-neutral-300 max-w-2xl">
              Dokumentasi autentik hasil pekerjaan tim ClearView pada proyek korporat ternama (PT Bintang Toedjoe Kalbe, Bank BRI, Devtech, Indonesia SIPF), gedung arsitektural, dan hunian residensial.
            </p>
          </div>

          {/* Quick Search Input */}
          <div className="w-full md:w-72 shrink-0">
            <div className="relative">
              <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Cari proyek (cth: Bintang Toedjoe, BRI, SCBD)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-neutral-950 border border-neutral-800 rounded-lg pl-10 pr-4 py-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-amber-400 transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-white text-xs"
                >
                  ✕
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Filter Tabs with dynamic counters */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar">
          {PORTFOLIO_CATEGORIES.map((cat) => {
            const count = categoryCounts[cat.id] ?? (cat.id === 'all' ? PORTFOLIO_DATA.length : 0);
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleCategoryChange(cat.id)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-all whitespace-nowrap shrink-0 flex items-center gap-2 ${
                  activeCategory === cat.id
                    ? 'bg-amber-400 text-neutral-950 shadow-sm'
                    : 'bg-neutral-800/80 text-neutral-300 hover:text-white hover:bg-neutral-800 border border-neutral-700/60'
                }`}
              >
                <span>{cat.label.replace(/\s*\(\d+\)/, '')}</span>
                <span
                  className={`px-1.5 py-0.5 rounded text-[10px] font-mono ${
                    activeCategory === cat.id
                      ? 'bg-neutral-950/20 text-neutral-950'
                      : 'bg-neutral-900 text-neutral-400'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Empty Search Result */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-16 px-4 border border-dashed border-neutral-800 rounded-2xl bg-neutral-950/50">
            <p className="text-neutral-400 text-sm">Tidak ditemukan proyek dengan kata kunci &quot;{searchQuery}&quot;.</p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('all');
              }}
              className="mt-3 text-xs text-amber-400 hover:underline font-semibold"
            >
              Reset filter & pencarian
            </button>
          </div>
        )}

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayedProjects.map((item) => {
            const waUrl = createWhatsAppUrl(getPortfolioInquiryMessage(item.title, item.location));
            return (
              <div
                key={item.id}
                className="group flex flex-col justify-between bg-neutral-950 border border-neutral-800 rounded-xl overflow-hidden hover:border-neutral-700 transition-all shadow-sm"
              >
                <div>
                  {/* Photo Container */}
                  <div
                    onClick={() => setActiveModalItem(item)}
                    className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-900 cursor-pointer"
                  >
                    <img
                      src={item.imageSrc}
                      alt={`${item.title} - ${item.location}`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/90 via-neutral-950/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />

                    {/* Tag / Service badge */}
                    <div className="absolute top-3 left-3 flex flex-col gap-1 items-start">
                      <div className="text-[10px] font-medium text-neutral-200 bg-neutral-950/85 backdrop-blur-md px-2 py-0.5 rounded border border-neutral-800">
                        {item.serviceType}
                      </div>
                      {item.tag && (
                        <div className="text-[9px] font-semibold text-amber-400 bg-amber-400/10 backdrop-blur-md px-1.5 py-0.5 rounded border border-amber-400/30">
                          {item.tag}
                        </div>
                      )}
                    </div>

                    <div className="absolute bottom-3 right-3 text-xs text-white opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1 bg-neutral-900/90 px-2 py-1 rounded">
                      <span>Detail Foto</span>
                      <ExternalLink className="w-3 h-3" />
                    </div>
                  </div>

                  {/* Metadata */}
                  <div className="p-5">
                    <div className="flex items-center gap-1.5 text-xs text-amber-400 font-medium mb-1.5">
                      <MapPin className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">{item.location}</span>
                    </div>

                    <h3
                      onClick={() => setActiveModalItem(item)}
                      className="text-sm sm:text-base font-bold text-white group-hover:text-amber-400 transition-colors leading-snug cursor-pointer line-clamp-2"
                      title={item.title}
                    >
                      {item.title}
                    </h3>

                    <p className="mt-2 text-xs text-neutral-400 line-clamp-2 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Direct WhatsApp CTA on Each Portfolio Item */}
                <div className="p-5 pt-0">
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-3.5 py-2.5 text-xs font-semibold text-neutral-950 bg-amber-400 hover:bg-amber-300 active:scale-98 rounded-lg shadow-sm transition-all"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Konsultasi Proyek Serupa</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Load More Button if projects exceed visibleCount */}
        {filteredProjects.length > visibleCount && (
          <div className="mt-12 text-center">
            <button
              type="button"
              onClick={() => setVisibleCount((prev) => prev + 12)}
              className="inline-flex items-center gap-2 px-6 py-3 text-xs sm:text-sm font-bold text-white bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 hover:border-neutral-600 rounded-lg transition-all shadow-sm"
            >
              <span>Tampilkan Seluruh Proyek ({filteredProjects.length} Foto Tersedia)</span>
            </button>
          </div>
        )}
      </div>

      {/* Project Lightbox / Detail Modal */}
      {activeModalItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-sm">
          <div className="relative w-full max-w-3xl bg-neutral-950 border border-neutral-800 rounded-2xl overflow-hidden shadow-2xl flex flex-col max-h-[92vh]">
            {/* Top Navigation & Close */}
            <div className="absolute top-3 right-3 z-20 flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrevItem}
                aria-label="Proyek sebelumnya"
                className="p-2 text-neutral-300 hover:text-white bg-neutral-900/80 hover:bg-neutral-800 rounded-full transition-colors border border-neutral-800"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNextItem}
                aria-label="Proyek berikutnya"
                className="p-2 text-neutral-300 hover:text-white bg-neutral-900/80 hover:bg-neutral-800 rounded-full transition-colors border border-neutral-800"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setActiveModalItem(null)}
                aria-label="Tutup detail proyek"
                className="p-2 text-neutral-400 hover:text-white bg-neutral-900/80 hover:bg-neutral-800 rounded-full transition-colors border border-neutral-800"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Image */}
            <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full bg-neutral-900 shrink-0">
              <img
                src={activeModalItem.imageSrc}
                alt={activeModalItem.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent" />
            </div>

            {/* Scrollable Content */}
            <div className="p-6 sm:p-8 overflow-y-auto">
              <div className="flex flex-wrap items-center gap-2 text-xs text-amber-400 font-semibold mb-2">
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{activeModalItem.location}</span>
                </div>
                <span className="text-neutral-600">·</span>
                <span className="text-neutral-300">{activeModalItem.serviceType}</span>
                {activeModalItem.client && (
                  <>
                    <span className="text-neutral-600">·</span>
                    <span className="text-neutral-400">Klien: {activeModalItem.client}</span>
                  </>
                )}
              </div>

              <h3 className="text-lg sm:text-xl font-bold text-white leading-tight">
                {activeModalItem.title}
              </h3>

              <p className="mt-3 text-xs sm:text-sm text-neutral-300 leading-relaxed">
                {activeModalItem.description}
              </p>

              {/* Highlights */}
              <div className="mt-4 pt-4 border-t border-neutral-800">
                <div className="text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-2">
                  Keunggulan Pengerjaan:
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {activeModalItem.highlights.map((h) => (
                    <div key={h} className="flex items-center gap-2 text-xs text-neutral-300 bg-neutral-900 px-3 py-2 rounded-lg border border-neutral-800">
                      <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Modal CTA */}
              <div className="mt-6 pt-4 border-t border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="text-xs text-neutral-400">
                  Konsultasikan kebutuhan kaca film, sandblast, atau stiker serupa langsung dengan teknisi kami.
                </div>
                <div className="flex items-center gap-3 w-full sm:w-auto">
                  <button
                    type="button"
                    onClick={() => setActiveModalItem(null)}
                    className="px-4 py-2.5 text-xs font-medium text-neutral-400 hover:text-white transition-colors"
                  >
                    Tutup
                  </button>
                  <a
                    href={createWhatsAppUrl(getPortfolioInquiryMessage(activeModalItem.title, activeModalItem.location))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-bold text-neutral-950 bg-amber-400 hover:bg-amber-300 rounded-lg transition-colors whitespace-nowrap grow sm:grow-0"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Konsultasi Proyek Ini via WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
