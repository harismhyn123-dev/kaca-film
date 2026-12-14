import React, { useState, useId } from 'react';
import {
  MapPin,
  Phone,
  MessageSquare,
  Clock,
  Instagram,
  AtSign,
  Send,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import {
  BUSINESS_INFO,
  createWhatsAppUrl,
  getConsultationFormMessage,
  isValidIndonesianPhone
} from '../utils/calculator';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    serviceType: 'Kaca Film Gedung / Kantor',
    location: '',
    description: ''
  });

  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const nameInputId = useId();
  const phoneInputId = useId();
  const serviceSelectId = useId();
  const locationInputId = useId();
  const descriptionInputId = useId();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: Record<string, string> = {};

    if (!formData.name.trim()) {
      errors.name = 'Nama lengkap wajib diisi.';
    }

    if (!formData.phone.trim()) {
      errors.phone = 'Nomor WhatsApp wajib diisi.';
    } else if (!isValidIndonesianPhone(formData.phone)) {
      errors.phone = 'Format nomor HP tidak valid (contoh: 082125918011).';
    }

    if (!formData.location.trim()) {
      errors.location = 'Lokasi pemasangan wajib diisi.';
    }

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setIsSubmitted(true);

    // Forward formatted message to WhatsApp
    const message = getConsultationFormMessage({
      name: formData.name,
      phone: formData.phone,
      serviceType: formData.serviceType,
      location: formData.location,
      description: formData.description
    });

    const waUrl = createWhatsAppUrl(message);
    window.open(waUrl, '_blank');
  };

  return (
    <section id="kontak" className="py-16 sm:py-24 bg-neutral-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="text-xs font-semibold tracking-wider text-amber-400 uppercase mb-2">
            Konsultasi & Kunjungan Workshop
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight [text-wrap:balance]">
            Hubungi ClearView Kaca Film Sekarang
          </h2>
          <p className="mt-3 text-sm sm:text-base text-neutral-300">
            Dapatkan konsultasi gratis, penawaran harga terbaik, dan jadwalkan survey pengukuran lokasi langsung bersama teknisi kami.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Workshop Contact Details & Google Maps */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 sm:p-8">
              <h3 className="text-lg font-bold text-white mb-6">Informasi Workshop & Layanan</h3>

              <div className="space-y-5">
                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 bg-amber-400/10 text-amber-400 rounded-lg shrink-0 mt-0.5">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-neutral-400 uppercase tracking-wide">
                      Alamat Workshop
                    </div>
                    <div className="text-sm font-semibold text-white mt-0.5">
                      {BUSINESS_INFO.address}
                    </div>
                    <div className="text-xs text-neutral-400 mt-1">
                      Melayani seluruh wilayah Jabodetabek (Jakarta, Bogor, Depok, Tangerang, Bekasi)
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 bg-amber-400/10 text-amber-400 rounded-lg shrink-0 mt-0.5">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-neutral-400 uppercase tracking-wide">
                      WhatsApp & Telepon
                    </div>
                    <a
                      href={`https://wa.me/${BUSINESS_INFO.phoneClean}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-base font-bold text-amber-400 hover:text-amber-300 transition-colors block mt-0.5"
                    >
                      {BUSINESS_INFO.phoneFormatted} ({BUSINESS_INFO.phone})
                    </a>
                    <div className="text-xs text-neutral-400 mt-0.5">
                      Respon cepat setiap hari
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 bg-amber-400/10 text-amber-400 rounded-lg shrink-0 mt-0.5">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-neutral-400 uppercase tracking-wide">
                      Jam Operasional
                    </div>
                    <div className="text-sm font-semibold text-white mt-0.5">
                      {BUSINESS_INFO.operatingHours}
                    </div>
                    <div className="text-xs text-neutral-400 mt-0.5">
                      Pemasangan malam / weekend tersedia dengan janji temu
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Media Integration */}
              <div className="mt-8 pt-6 border-t border-neutral-800">
                <div className="text-xs font-semibold text-neutral-400 uppercase tracking-wide mb-3">
                  Media Sosial Resmi
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <a
                    href={BUSINESS_INFO.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 bg-neutral-950 border border-neutral-800 rounded-xl hover:border-pink-500/50 hover:bg-neutral-900 transition-all group"
                  >
                    <div className="p-2 rounded-lg bg-pink-500/10 text-pink-400 group-hover:scale-105 transition-transform">
                      <Instagram className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-[11px] font-medium text-neutral-400">Instagram</div>
                      <div className="text-xs font-bold text-white group-hover:text-pink-400 transition-colors">
                        {BUSINESS_INFO.instagramHandle}
                      </div>
                    </div>
                  </a>

                  <a
                    href={BUSINESS_INFO.threads}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 bg-neutral-950 border border-neutral-800 rounded-xl hover:border-neutral-600 hover:bg-neutral-900 transition-all group"
                  >
                    <div className="p-2 rounded-lg bg-white/10 text-white group-hover:scale-105 transition-transform">
                      <AtSign className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-[11px] font-medium text-neutral-400">Threads</div>
                      <div className="text-xs font-bold text-white group-hover:text-amber-400 transition-colors">
                        {BUSINESS_INFO.threadsHandle}
                      </div>
                    </div>
                  </a>
                </div>
              </div>
            </div>

            {/* Google Maps Embed / Card */}
            <div className="bg-neutral-900 border border-neutral-800 rounded-2xl overflow-hidden p-1 shadow-sm">
              <div className="relative aspect-[16/9] w-full bg-neutral-950 rounded-xl overflow-hidden">
                <iframe
                  title="Lokasi ClearView Kaca Film Bekasi"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3965.8675129668475!2d107.0145228!3d-6.2921473!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e698fd447f54c25%3A0x6b3f7f8f97ffc640!2sJl.%20Pondok%20Timur%20Indah%20No.141%2C%20Mustika%20Jaya%2C%20Kota%20Bekasi%2C%20Jawa%20Barat!5e0!3m2!1sid!2sid!4v1700000000000!5m2!1sid!2sid"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="grayscale contrast-125 opacity-80 hover:opacity-100 hover:grayscale-0 transition-all duration-300"
                />
              </div>
              <div className="p-3 text-center">
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(BUSINESS_INFO.address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-amber-400 hover:underline"
                >
                  Buka Rute di Google Maps →
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Consultation Form */}
          <div className="lg:col-span-7 bg-neutral-900 border border-neutral-800 rounded-2xl p-6 sm:p-8">
            <h3 className="text-lg font-bold text-white mb-2">Formulir Permintaan Konsultasi & Survey</h3>
            <p className="text-xs sm:text-sm text-neutral-400 mb-6 leading-relaxed">
              Isi data kebutuhan Anda di bawah ini. Permintaan akan langsung diteruskan ke WhatsApp tim teknisi kami untuk penawaran cepat.
            </p>

            {isSubmitted ? (
              <div className="p-6 bg-neutral-950 border border-emerald-500/40 rounded-xl text-center space-y-4">
                <div className="inline-flex p-3 bg-emerald-500/10 text-emerald-400 rounded-full">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h4 className="text-base font-bold text-white">Formulir Terkirim ke WhatsApp!</h4>
                <p className="text-xs sm:text-sm text-neutral-300 max-w-md mx-auto leading-relaxed">
                  Terima kasih, {formData.name}. Chat WhatsApp dengan format konsultasi Anda telah disiapkan. Tim ClearView akan segera merespons kebutuhan Anda.
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => setIsSubmitted(false)}
                    className="px-4 py-2 text-xs font-semibold text-amber-400 hover:text-amber-300 transition-colors"
                  >
                    Kirim Permintaan Lain
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div>
                  <label htmlFor={nameInputId} className="block text-xs font-semibold text-neutral-300 mb-1.5">
                    Nama Lengkap <span className="text-amber-400">*</span>
                  </label>
                  <input
                    id={nameInputId}
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Contoh: Pak Robert / Ibu Maya"
                    className={`w-full px-4 py-3 bg-neutral-950 border rounded-lg text-sm text-white focus:outline-none transition-colors ${
                      formErrors.name
                        ? 'border-red-500 focus:border-red-400'
                        : 'border-neutral-700 focus:border-amber-400'
                    }`}
                  />
                  {formErrors.name && (
                    <p className="mt-1 text-xs text-red-400 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{formErrors.name}</span>
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor={phoneInputId} className="block text-xs font-semibold text-neutral-300 mb-1.5">
                      Nomor WhatsApp <span className="text-amber-400">*</span>
                    </label>
                    <input
                      id={phoneInputId}
                      name="phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="Contoh: 082125918011"
                      className={`w-full px-4 py-3 bg-neutral-950 border rounded-lg text-sm text-white focus:outline-none transition-colors ${
                        formErrors.phone
                          ? 'border-red-500 focus:border-red-400'
                          : 'border-neutral-700 focus:border-amber-400'
                      }`}
                    />
                    {formErrors.phone && (
                      <p className="mt-1 text-xs text-red-400 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{formErrors.phone}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor={serviceSelectId} className="block text-xs font-semibold text-neutral-300 mb-1.5">
                      Jenis Layanan
                    </label>
                    <select
                      id={serviceSelectId}
                      name="serviceType"
                      value={formData.serviceType}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-neutral-950 border border-neutral-700 rounded-lg text-sm text-white focus:outline-none focus:border-amber-400 transition-colors cursor-pointer"
                    >
                      <option value="Kaca Film Gedung & Kantor">Kaca Film Gedung & Kantor</option>
                      <option value="Kaca Film Rumah Tolak Panas">Kaca Film Rumah Tolak Panas</option>
                      <option value="Sandblast Partisi Kantor & Logo">Sandblast Partisi Kantor & Logo</option>
                      <option value="Sandblast Motif Garis / Custom">Sandblast Motif Garis / Custom</option>
                      <option value="Sandblast Kaca Kamar Mandi">Sandblast Kaca Kamar Mandi</option>
                      <option value="Cutting Sticker & Branding Etalase">Cutting Sticker & Branding Etalase</option>
                      <option value="Digital Printing One Way / Vinyl">Digital Printing One Way / Vinyl</option>
                      <option value="Survey Lokasi & Desain Custom">Survey Lokasi & Desain Custom</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor={locationInputId} className="block text-xs font-semibold text-neutral-300 mb-1.5">
                    Lokasi Pemasangan <span className="text-amber-400">*</span>
                  </label>
                  <input
                    id={locationInputId}
                    name="location"
                    type="text"
                    required
                    value={formData.location}
                    onChange={handleInputChange}
                    placeholder="Contoh: Gedung Artha Graha SCBD / Rumah Cluster Galaxy Bekasi"
                    className={`w-full px-4 py-3 bg-neutral-950 border rounded-lg text-sm text-white focus:outline-none transition-colors ${
                      formErrors.location
                        ? 'border-red-500 focus:border-red-400'
                        : 'border-neutral-700 focus:border-amber-400'
                    }`}
                  />
                  {formErrors.location && (
                    <p className="mt-1 text-xs text-red-400 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{formErrors.location}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor={descriptionInputId} className="block text-xs font-semibold text-neutral-300 mb-1.5">
                    Deskripsi Kebutuhan / Ukuran Perkiraan
                  </label>
                  <textarea
                    id={descriptionInputId}
                    name="description"
                    rows={4}
                    value={formData.description}
                    onChange={handleInputChange}
                    placeholder="Contoh: Butuh pasang sandblast motif garis untuk 6 pintu kaca ruang meeting, estimasi ukuran kaca 90cm x 210cm. Mohon info ketersediaan survey."
                    className="w-full px-4 py-3 bg-neutral-950 border border-neutral-700 rounded-lg text-sm text-white focus:outline-none focus:border-amber-400 transition-colors"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-bold text-neutral-950 bg-amber-400 hover:bg-amber-300 active:scale-98 rounded-lg shadow-lg shadow-amber-500/10 transition-all cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Kirim Permintaan Konsultasi via WhatsApp</span>
                  </button>
                  <p className="text-[11px] text-neutral-400 text-center mt-2.5">
                    Data Anda aman dan hanya digunakan untuk keperluan konsultasi resmi ClearView Kaca Film.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
