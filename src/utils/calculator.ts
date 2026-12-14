/**
 * ClearView Kaca Film - Core Business & Estimation Logic
 */

export interface FilmMaterial {
  id: string;
  category: 'kaca-film' | 'sandblast' | 'stiker' | 'digital-printing';
  name: string;
  description: string;
  basePricePerM2: number; // in IDR
  vlt: number; // Visible Light Transmission (%)
  uvRejection: number; // UV Protection (%)
  irRejection: number; // Heat / Infrared Rejection (%)
  privacyLevel: 'Sedang' | 'Tinggi' | 'Maksimal' | 'Custom';
  recommendedFor: string;
}

export const FILM_MATERIALS: FilmMaterial[] = [
  {
    id: 'kf-heat-80',
    category: 'kaca-film',
    name: 'Kaca Film Solar Control 80% (Kegelapan Tinggi)',
    description: 'Tolak panas intensif, privasi maksimal dari luar ruangan, cocok untuk gedung & ruang kerja.',
    basePricePerM2: 185000,
    vlt: 20,
    uvRejection: 99,
    irRejection: 85,
    privacyLevel: 'Maksimal',
    recommendedFor: 'Gedung perkantoran & rumah hadap barat/matahari terik'
  },
  {
    id: 'kf-heat-60',
    category: 'kaca-film',
    name: 'Kaca Film Solar Control 60% (Medium)',
    description: 'Keseimbangan ideal antara reduksi silau, tolak panas, dan pencahayaan alami tetap nyaman.',
    basePricePerM2: 175000,
    vlt: 40,
    uvRejection: 99,
    irRejection: 75,
    privacyLevel: 'Tinggi',
    recommendedFor: 'Jendela rumah tinggal, ruko, dan ruang direksi'
  },
  {
    id: 'kf-heat-40',
    category: 'kaca-film',
    name: 'Kaca Film Solar Control 40% (Light / Clear)',
    description: 'Tolak panas tanpa membuat ruangan gelap, mempertahankan pandangan jernih keluar.',
    basePricePerM2: 195000,
    vlt: 60,
    uvRejection: 99,
    irRejection: 70,
    privacyLevel: 'Sedang',
    recommendedFor: 'Showroom, lobby kantor, etalase komersial'
  },
  {
    id: 'sb-polos',
    category: 'sandblast',
    name: 'Sandblast Kaca Polos Doff / Frosted',
    description: 'Efek buram es elegan, meredam pandangan 100% tanpa menghalangi transmisi cahaya alami.',
    basePricePerM2: 120000,
    vlt: 65,
    uvRejection: 80,
    irRejection: 40,
    privacyLevel: 'Maksimal',
    recommendedFor: 'Partisi ruangan kantor, pintu kaca, kamar mandi/shower screen'
  },
  {
    id: 'sb-motif',
    category: 'sandblast',
    name: 'Sandblast Motif Garis & Geometris',
    description: 'Aksen garis horizontal/diagonal modern, memberikan estetika privasi kantor kontemporer.',
    basePricePerM2: 155000,
    vlt: 60,
    uvRejection: 80,
    irRejection: 42,
    privacyLevel: 'Tinggi',
    recommendedFor: 'Ruang meeting, sekat koridor, kaca pembatas cubicle'
  },
  {
    id: 'sb-logo',
    category: 'sandblast',
    name: 'Sandblast Cutting Logo & Branding Perusahaan',
    description: 'Kombinasi sandblast frosted dengan mesin cutting presisi untuk logo dan identitas usaha.',
    basePricePerM2: 190000,
    vlt: 55,
    uvRejection: 82,
    irRejection: 45,
    privacyLevel: 'Custom',
    recommendedFor: 'Pintu masuk kantor, kaca resepsionis, etalase bisnis'
  },
  {
    id: 'st-cutting',
    category: 'stiker',
    name: 'Cutting Sticker Vinyl Oracal Premium',
    description: 'Stiker presisi tinggi tahan cuaca untuk tulisan jam operasional, tulisan kaca, dan logo.',
    basePricePerM2: 160000,
    vlt: 0,
    uvRejection: 95,
    irRejection: 50,
    privacyLevel: 'Custom',
    recommendedFor: 'Etalase cafe/toko, pintu kaca retail, plang nama'
  },
  {
    id: 'dp-oneway',
    category: 'digital-printing',
    name: 'Sticker One Way Vision (Promosi & Privasi Luar)',
    description: 'Tampak gambar/promosi penuh dari luar, namun transparan dan tembus pandang dari dalam.',
    basePricePerM2: 175000,
    vlt: 45,
    uvRejection: 90,
    irRejection: 65,
    privacyLevel: 'Tinggi',
    recommendedFor: 'Kaca gedung usaha, kaca ruko lantai 1 & 2, branding mobil'
  }
];

export const BUSINESS_INFO = {
  name: 'ClearView Kaca Film',
  phone: '082125918011',
  phoneFormatted: '+62 821-2591-8011',
  phoneClean: '6282125918011',
  address: 'Jl Pondok Timur Indah No. 141, Mustika Jaya, Kota Bekasi',
  serviceArea: 'Jabodetabek (Jakarta, Bogor, Depok, Tangerang, Bekasi)',
  operatingHours: 'Senin - Minggu: 08.00 - 20.00 WIB',
  tagline: 'Solusi Kaca Film, Sandblast & Sticker Profesional',
  instagram: 'https://instagram.com/clearviewkacafilm',
  instagramHandle: '@clearviewkacafilm',
  threads: 'https://threads.net/@clearviewkacafilm.id',
  threadsHandle: '@clearviewkacafilm.id'
};

/**
 * Normalizes an Indonesian phone number to international WhatsApp format (e.g. 62812...)
 */
export function normalizePhoneForWhatsApp(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  if (digits.startsWith('0')) {
    return '62' + digits.slice(1);
  }
  if (digits.startsWith('62')) {
    return digits;
  }
  return '62' + digits;
}

/**
 * Validates Indonesian phone format (at least 9-15 digits starting with 08 or 628)
 */
export function isValidIndonesianPhone(phone: string): boolean {
  const clean = phone.replace(/\D/g, '');
  return /^(08|628)\d{7,12}$/.test(clean);
}

/**
 * Calculates glass area in square meters (m²)
 * Width and height can be provided in meters.
 */
export function calculateArea(widthMeter: number, heightMeter: number, count = 1): number {
  if (widthMeter <= 0 || heightMeter <= 0 || count <= 0) {
    return 0;
  }
  const area = widthMeter * heightMeter * count;
  return Number(area.toFixed(2));
}

/**
 * Calculates estimated project cost
 */
export function calculateEstimate(
  materialId: string,
  widthMeter: number,
  heightMeter: number,
  count = 1
): {
  material: FilmMaterial | undefined;
  areaM2: number;
  estimatedPrice: number;
  formattedPrice: string;
} {
  const material = FILM_MATERIALS.find((m) => m.id === materialId) || FILM_MATERIALS[0];
  const areaM2 = calculateArea(widthMeter, heightMeter, count);
  const estimatedPrice = Math.round(areaM2 * material.basePricePerM2);

  return {
    material,
    areaM2,
    estimatedPrice,
    formattedPrice: formatRupiah(estimatedPrice)
  };
}

/**
 * Formats integer number to Indonesian Rupiah currency string
 */
export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0
  }).format(amount);
}

/**
 * Generates direct WhatsApp click URL with encoded text
 */
export function createWhatsAppUrl(message: string, phone: string = BUSINESS_INFO.phoneClean): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message.trim())}`;
}

/**
 * Default general consultation message requested by the user:
 * "Halo, saya ingin konsultasi mengenai layanan kaca film, sandblast, dan stiker atau digital printing. Mohon informasi pilihan layanan yang tersedia."
 */
export function getDefaultWhatsAppMessage(): string {
  return 'Halo, saya ingin konsultasi mengenai layanan kaca film, sandblast, dan stiker atau digital printing. Mohon informasi pilihan layanan yang tersedia.';
}

/**
 * WhatsApp message for a specific service inquiry
 */
export function getServiceInquiryMessage(serviceName: string): string {
  return `Halo ClearView Kaca Film, saya ingin konsultasi dan tanya estimasi harga untuk layanan: ${serviceName}. Mohon informasi pilihan bahan dan jadwal survey lokasi. Terima kasih.`;
}

/**
 * WhatsApp message for a portfolio project
 */
export function getPortfolioInquiryMessage(projectTitle: string, location: string): string {
  return `Halo ClearView Kaca Film, saya melihat hasil pengerjaan "${projectTitle}" di ${location} dan tertarik dengan konsep serupa untuk kebutuhan saya. Mohon info estimasi biaya dan konsultasinya.`;
}

/**
 * WhatsApp message for the interactive calculator / estimator
 */
export function getEstimatorInquiryMessage(params: {
  materialName: string;
  widthMeter: number;
  heightMeter: number;
  count: number;
  totalArea: number;
  estimatedCost: number;
  location?: string;
}): string {
  return `Halo ClearView Kaca Film, saya telah menghitung estimasi online untuk kebutuhan kaca:
- Layanan/Bahan: ${params.materialName}
- Dimensi Kaca: ${params.widthMeter}m x ${params.heightMeter}m (${params.count} bidang)
- Total Luas: ${params.totalArea} m²
- Estimasi Biaya: ${formatRupiah(params.estimatedCost)}
${params.location ? `- Lokasi: ${params.location}\n` : ''}
Mohon info ketersediaan jadwal survey atau konsultasi lebih lanjut. Terima kasih!`;
}

/**
 * WhatsApp message for the consultation form
 */
export function getConsultationFormMessage(data: {
  name: string;
  phone: string;
  serviceType: string;
  location: string;
  description: string;
}): string {
  return `*Formulir Konsultasi ClearView Kaca Film*
- Nama: ${data.name}
- No. WhatsApp: ${data.phone}
- Jenis Layanan: ${data.serviceType}
- Lokasi Pemasangan: ${data.location}
- Deskripsi Kebutuhan: ${data.description || 'Mohon dibantu rekomendasi dan survey lokasi'}

Halo ClearView, mohon informasi tindak lanjut dan penawaran harganya. Terima kasih!`;
}
