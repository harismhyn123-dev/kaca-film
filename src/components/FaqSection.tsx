import React, { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle, MessageSquare } from 'lucide-react';
import { createWhatsAppUrl, getDefaultWhatsAppMessage } from '../utils/calculator';

export const FaqSection: React.FC = () => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: 'Berapa lama daya tahan dan garansi pemasangan kaca film?',
      answer: 'Material kaca film solar control kami memiliki daya tahan 5 hingga 8 tahun tanpa pudar atau mengelupas. Kami memberikan garansi resmi pemasangan terhadap gelembung udara dan delaminasi lem.'
    },
    {
      question: 'Apakah melayani survey dan pengukuran lokasi langsung?',
      answer: 'Ya, kami melayani survey pengukuran langsung ke lokasi Anda di seluruh area Jabodetabek (Jakarta, Bogor, Depok, Tangerang, Bekasi). Tim teknisi kami akan membawakan contoh sampel fisik bahan film dan sandblast agar Anda bisa mencocokkan langsung di kaca.'
    },
    {
      question: 'Apa perbedaan mendasar antara Kaca Film Tolak Panas dan Stiker Sandblast?',
      answer: 'Kaca Film Tolak Panas (Solar Control) fokus mereduksi radiasi inframerah (panas) dan sinar UV matahari namun tetap menjaga transparansi keluar. Sedangkan Sandblast fokus pada privasi ruangan dengan efek buram es/frosted glass doff dan estetika motif dekorasi.'
    },
    {
      question: 'Apakah bisa pasang sandblast dengan logo atau motif custom sendiri?',
      answer: 'Tentu bisa. Kami memiliki mesin cutting komputer berpresisi tinggi. Anda cukup mengirimkan logo atau pola desain yang diinginkan (file PDF, AI, Corel, atau gambar JPG/PNG), dan tim desainer kami akan membuatkan preview mockup tata letaknya sebelum proses cutting.'
    },
    {
      question: 'Berapa lama proses pengerjaan pemasangan?',
      answer: 'Untuk kebutuhan partisi kantor atau rumah tinggal rata-rata diselesaikan dalam 1 hari kerja. Untuk proyek gedung bertingkat atau volume besar (di atas 100 m²), estimasi waktu akan disesuaikan saat survey lokasi.'
    },
    {
      question: 'Apakah melayani jadwal pemasangan di luar jam kerja (malam / weekend)?',
      answer: 'Ya, kami sangat fleksibel mengikuti aturan pengelola gedung, perkantoran, atau mall yang mengharuskan pekerjaan fitting out dilakukan malam hari atau saat akhir pekan.'
    }
  ];

  return (
    <section id="faq" className="py-16 sm:py-24 bg-neutral-900/40 border-b border-neutral-800">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="text-xs font-semibold tracking-wider text-amber-400 uppercase mb-2">
            Tanya Jawab Layanan
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight [text-wrap:balance]">
            Pertanyaan yang Sering Diajukan (FAQ)
          </h2>
          <p className="mt-3 text-sm sm:text-base text-neutral-300">
            Informasi penting seputar material, garansi, survey ukur, dan teknis pemasangan kaca film di ClearView.
          </p>
        </div>

        <div className="space-y-3.5">
          {faqs.map((faq, index) => {
            const isOpen = openFaqIndex === index;
            return (
              <div
                key={faq.question}
                className="bg-neutral-950 border border-neutral-800 rounded-xl overflow-hidden transition-all"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                  className="w-full flex items-center justify-between p-4 sm:p-5 text-left text-sm sm:text-base font-semibold text-white hover:text-amber-400 transition-colors"
                >
                  <span className="flex items-center gap-3">
                    <HelpCircle className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>{faq.question}</span>
                  </span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-amber-400 shrink-0 ml-4" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-neutral-400 shrink-0 ml-4" />
                  )}
                </button>
                {isOpen && (
                  <div className="px-4 pb-5 sm:px-5 pl-11 text-xs sm:text-sm text-neutral-300 leading-relaxed border-t border-neutral-800/60 pt-3">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Quick CTA if they have more questions */}
        <div className="mt-10 p-5 rounded-xl bg-neutral-900/80 border border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <div className="text-sm font-bold text-white">Punya pertanyaan spesifik lain mengenai kaca Anda?</div>
            <div className="text-xs text-neutral-400 mt-0.5">Konsultasikan langsung dengan teknisi kami via WhatsApp</div>
          </div>
          <a
            href={createWhatsAppUrl(getDefaultWhatsAppMessage())}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-neutral-950 bg-amber-400 hover:bg-amber-300 rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Tanya via WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
};
