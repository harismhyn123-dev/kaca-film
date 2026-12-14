import React from 'react';
import { ShieldCheck, Award, Users, CheckCircle, Clock, MapPin } from 'lucide-react';
import { BUSINESS_INFO, createWhatsAppUrl, getDefaultWhatsAppMessage } from '../utils/calculator';

export const AboutSection: React.FC = () => {
  const commitments = [
    {
      title: 'Material 100% Original & Bergaransi',
      description: 'Hanya menggunakan bahan film solar control, sandblast vinyl, dan sticker bermerk teruji dengan daya rekat andal, anti-gelembung, dan anti-pudar.'
    },
    {
      title: 'Ketelitian Pemasangan Presisi',
      description: 'Dikerjakan oleh teknisi bersertifikat dan berpengalaman lebih dari 8 tahun. Pemotongan rapi, sambungan nyaris tak terlihat, dan tepian kaca bersih tanpa cacat.'
    },
    {
      title: 'Pelayanan Cepat & Fleksibel',
      description: 'Siap melayani survey lokasi gratis, pembuatan simulasi visual mockup, hingga penjadwalan pemasangan malam/weekend sesuai aturan gedung/mall.'
    },
    {
      title: 'Harga Transparan Tanpa Biaya Tersembunyi',
      description: 'Estimasi biaya dihitung terbuka per meter persegi atau per bidang kaca, lengkap dengan rincian material dan jasa pasang.'
    }
  ];

  return (
    <section id="tentang-kami" className="py-16 sm:py-24 bg-neutral-950 border-b border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Story & Commitments */}
          <div className="lg:col-span-7">
            <div className="text-xs font-semibold tracking-wider text-amber-400 uppercase mb-2">
              Tentang ClearView Kaca Film
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-tight [text-wrap:balance]">
              Mitra Terpercaya Solusi Kaca Film, Sandblast & Dekorasi Kaca di Jabodetabek
            </h2>

            <p className="mt-4 text-sm sm:text-base text-neutral-300 leading-relaxed">
              ClearView Kaca Film hadir sebagai spesialis terdepan dalam penyediaan dan pemasangan kaca film penolak panas, stiker sandblast buram es custom, cutting sticker, serta layanan digital printing berkualitas tinggi.
            </p>

            <p className="mt-3 text-sm text-neutral-300 leading-relaxed">
              Berpusat di <span className="text-white font-medium">{BUSINESS_INFO.address}</span>, kami telah dipercaya oleh ratusan pengelola gedung perkantoran, instansi, pemilik ruko komersial, perumahan residensial, hingga kafe dan ritel di seluruh wilayah Jakarta, Bogor, Depok, Tangerang, dan Bekasi.
            </p>

            {/* Commitments List */}
            <div className="mt-8 space-y-4">
              {commitments.map((item) => (
                <div key={item.title} className="flex items-start gap-3.5 p-3.5 rounded-xl bg-neutral-900 border border-neutral-800">
                  <div className="p-1.5 bg-amber-400/10 rounded-lg text-amber-400 shrink-0 mt-0.5">
                    <CheckCircle className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white">{item.title}</h3>
                    <p className="text-xs text-neutral-300 mt-1 leading-relaxed">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Workshop Quick Info */}
            <div className="mt-8 pt-6 border-t border-neutral-800 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs text-neutral-400">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Workshop: {BUSINESS_INFO.address}</span>
              </div>
              <a
                href={createWhatsAppUrl(getDefaultWhatsAppMessage())}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-neutral-950 bg-amber-400 hover:bg-amber-300 rounded-lg transition-colors whitespace-nowrap"
              >
                <span>Hubungi Tim Kami</span>
              </a>
            </div>
          </div>

          {/* Right Column: Visual Collateral */}
          <div className="lg:col-span-5 space-y-6">
            <div className="relative rounded-2xl overflow-hidden border border-neutral-800 shadow-xl bg-neutral-900 aspect-[4/3]">
              <img
                src="/images/portfolio/sandblast_logo_bintang_toedjoe.jpg"
                alt="Pemasangan sandblast pintu dan cutting logo PT Bintang Toedjoe A Kalbe Company oleh ClearView"
                className="w-full h-full object-cover"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 p-3 bg-neutral-950/90 backdrop-blur-md rounded-lg border border-neutral-800 text-xs">
                <div className="font-semibold text-white">Instalasi Sandblast Logo PT Bintang Toedjoe (A Kalbe Company)</div>
                <div className="text-neutral-400 text-[11px] mt-0.5">Kawasan Industri Pulo Gadung · Cutting Logo Presisi & Striping Aksen</div>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-neutral-900 border border-neutral-800">
                <div className="text-2xl font-extrabold text-amber-400 tabular-nums">1.200+</div>
                <div className="text-xs text-neutral-300 mt-1 font-medium">Proyek Kaca Terpasang</div>
                <div className="text-[11px] text-neutral-400 mt-0.5">Gedung, rumah & partisi</div>
              </div>
              <div className="p-4 rounded-xl bg-neutral-900 border border-neutral-800">
                <div className="text-2xl font-extrabold text-white tabular-nums">99%</div>
                <div className="text-xs text-neutral-300 mt-1 font-medium">Kepuasan Pelanggan</div>
                <div className="text-[11px] text-neutral-400 mt-0.5">Pemasangan rapi bergaransi</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
