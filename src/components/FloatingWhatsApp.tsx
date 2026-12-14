import React, { useState } from 'react';
import { MessageSquare, X } from 'lucide-react';
import { BUSINESS_INFO, createWhatsAppUrl, getDefaultWhatsAppMessage } from '../utils/calculator';

export const FloatingWhatsApp: React.FC = () => {
  const [showTooltip, setShowTooltip] = useState(true);
  const whatsappUrl = createWhatsAppUrl(getDefaultWhatsAppMessage());

  return (
    <aside aria-label="Konsultasi WhatsApp Cepat" className="fixed bottom-5 right-5 z-40 flex items-end flex-col pointer-events-auto">
      {/* Mini Tooltip / Balloon */}
      {showTooltip && (
        <div className="relative mb-2 mr-1 p-3 max-w-[240px] bg-neutral-900 border border-neutral-700 text-neutral-100 rounded-xl shadow-xl text-xs animate-in fade-in slide-in-from-bottom-2 duration-300">
          <button
            type="button"
            onClick={() => setShowTooltip(false)}
            aria-label="Tutup pesan bantuan WhatsApp"
            className="absolute top-1.5 right-1.5 p-0.5 text-neutral-400 hover:text-white rounded transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
          <div className="font-semibold text-amber-400">Konsultasi Cepat</div>
          <div className="text-[11px] text-neutral-300 mt-1 leading-snug">
            Ada pertanyaan ukuran & harga? Chat langsung bersama teknisi kami.
          </div>
        </div>
      )}

      {/* Primary Floating Action Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Konsultasi Kaca Film via WhatsApp"
        className="group flex items-center gap-2.5 px-4 py-3 bg-amber-400 hover:bg-amber-300 text-neutral-950 font-bold rounded-full shadow-2xl shadow-amber-500/25 active:scale-95 transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
      >
        <MessageSquare className="w-5 h-5 fill-neutral-950" />
        <span className="text-xs sm:text-sm font-extrabold whitespace-nowrap tracking-wide">
          Chat WhatsApp
        </span>
      </a>
    </aside>
  );
};
