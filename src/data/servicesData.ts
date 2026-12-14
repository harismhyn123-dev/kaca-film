export interface ServiceItem {
  id: string;
  category: 'kaca-film' | 'sandblast' | 'stiker' | 'digital-printing' | 'tambahan';
  title: string;
  summary: string;
  specs: string[];
  features: string[];
  imageSrc?: string;
  badge?: string;
}

export const SERVICES_DATA: ServiceItem[] = [
  // 1. Kaca Film
  {
    id: 'kf-gedung',
    category: 'kaca-film',
    title: 'Kaca Film Gedung & Kantor',
    summary: 'Pemasangan kaca film untuk gedung bertingkat, ruko, dan perkantoran guna mereduksi silau matahari dan menghemat beban listrik AC.',
    specs: ['Tolak Panas IR hingga 85%', 'Perlindungan UV 99%', 'Reduksi Silau 80%'],
    features: ['Mengurangi panas ruangan hingga 7°C', 'Meningkatkan efisiensi pendingin udara (AC)', 'Tampilan eksterior seragam & prestisius'],
    imageSrc: '/images/portfolio/kaca_film_gedung_blue_reflective.jpg'
  },
  {
    id: 'kf-rumah',
    category: 'kaca-film',
    title: 'Kaca Film Rumah Tinggal',
    summary: 'Solusi kenyamanan hunian modern dari paparan terik sinar matahari, melindungi furnitur dari kepudaran sinar ultraviolet.',
    specs: ['UV Protection 99%', 'Tolak Panas IR 70-85%', 'Pilihan Kegelapan 40%, 60%, 80%'],
    features: ['Menjaga furnitur & lantai kayu dari pudar', 'Privasi keluarga tetap terjaga dari luar', 'Pencahayaan alami tetap sejuk di dalam'],
    imageSrc: '/images/portfolio/kaca_film_rumah_balkon_residensial.jpg'
  },
  {
    id: 'kf-tolak-panas',
    category: 'kaca-film',
    title: 'Kaca Film Penolak Panas & UV (Solar Control)',
    summary: 'Teknologi nano ceramic dan sputter film dengan penolakan radiasi infrared tinggi tanpa mengganggu sinyal smartphone dan WiFi.',
    specs: ['Nano Ceramic High IRR', 'UV400 Total Block', 'Non-Metal (Sinyal Aman)'],
    features: ['Tolak panas ekstrem cuaca Jabodetabek', 'Pandangan dari dalam ke luar tetap jernih malam & siang', 'Daya tahan anti gelembung & anti pudar'],
    imageSrc: '/images/portfolio/kaca_film_fasad_arsitektur.jpg'
  },
  {
    id: 'kf-dekoratif',
    category: 'kaca-film',
    title: 'Kaca Film Dekoratif & One Way',
    summary: 'Pilihan film cermin one way (efek kaca pantul dari luar), riben hitam doff, hingga film bernuansa arsitektural custom.',
    specs: ['Efek Pantul One Way Vision', 'Pilihan Gradasi & Warna', 'Daya Rekat Kuat'],
    features: ['Memberikan privasi 100% di siang hari', 'Estetika fasad modern berkilau', 'Cocok untuk ruang meeting & jendela utama'],
    imageSrc: '/images/portfolio/kaca_film_kampus_blue_solar.jpg'
  },

  // 2. Sandblast
  {
    id: 'sb-partisi-kantor',
    category: 'sandblast',
    title: 'Sandblast Partisi Kantor & Ruang Rapat',
    summary: 'Aplikasi stiker sandblast buram es pada partisi kaca kantor untuk privasi kerja kondusif tanpa mengurangi kesan ruangan terbuka.',
    specs: ['Material Sandblast Doff Premium', 'Ketebalan 120 Micron', 'Mudah Dibersihkan'],
    features: ['Privasi maksimal saat rapat & presentasi', 'Tampilan profesional standar korporat', 'Bisa dikombinasikan dengan garis aksen'],
    imageSrc: '/images/portfolio/sandblast_devtech_office_sliding.jpg'
  },
  {
    id: 'sb-logo-perusahaan',
    category: 'sandblast',
    title: 'Sandblast Logo Perusahaan & Brand Custom',
    summary: 'Pembuatan logo kantor, nama divisi, atau tipografi brand dari bahan sandblast yang di-cutting rapi langsung di kaca.',
    specs: ['Cutting Outline Tajam', 'Dukungan File Vector / CAD', 'Pemasangan Tepat Center'],
    features: ['Memperkuat branding kantor di pintu masuk', 'Elegan dan tahan bertahun-tahun', 'Bisa dipadukan dengan background motif doff'],
    imageSrc: '/images/portfolio/sandblast_logo_bintang_toedjoe.jpg'
  },
  {
    id: 'sb-motif-garis',
    category: 'sandblast',
    title: 'Sandblast Motif Garis & Geometris',
    summary: 'Desain sandblast bergaris lurus, vertikal, garis bertingkat (striped), hingga motif geometris modern untuk dekorasi ruangan.',
    specs: ['Mesin Cutting Komputer Presisi', 'Pilihan Jarak Garis Custom', 'Pola Simetris Sempurna'],
    features: ['Memberikan aksen interior modern minimalis', 'Kombinasi bidang buram dan transparan', 'Paling diminati untuk sekat koridor'],
    imageSrc: '/images/portfolio/sandblast_chevron_herringbone.jpg'
  },
  {
    id: 'sb-pintu-jendela',
    category: 'sandblast',
    title: 'Sandblast Kaca Pintu & Jendela',
    summary: 'Pemasangan sandblast untuk pintu utama, pintu swing, pintu lipat (folding door), dan jendela kamar hunian maupun komersial.',
    specs: ['Tahan Kelembaban', 'Tidak Mengelupas', 'Mudah Dirawat'],
    features: ['Mencegah benturan kaca (safety glass marker)', 'Menutup pandangan langsung dari koridor luar', 'Dapat dibuat motif list keliling'],
    imageSrc: '/images/portfolio/sandblast_tropical_banana_leaf.jpg'
  },
  {
    id: 'sb-kamar-mandi',
    category: 'sandblast',
    title: 'Sandblast Kaca Kamar Mandi (Shower Screen)',
    summary: 'Material sandblast khusus anti air dan anti lembap untuk kaca shower box, kamar mandi hotel, dan rumah tinggal.',
    specs: ['Waterproof Adhesive', 'Anti Jamur & Lumut', 'Aman Terkena Sabun/Air Panas'],
    features: ['Privasi optimal di area basah', 'Menyamarkan noda kerak air pada kaca', 'Permukaan halus mudah dilap'],
    imageSrc: '/images/portfolio/sandblast_polos_doff_koridor.jpg'
  },

  // 3. Stiker
  {
    id: 'st-cutting-sticker',
    category: 'stiker',
    title: 'Cutting Sticker Presisi Tinggi',
    summary: 'Pemotongan stiker vinyl presisi tinggi dengan mesin cutter terkalibrasi untuk tulisan kaca, ornamen dekoratif, dan signage.',
    specs: ['Bahan Oracal 651 / Maxdecal Premium', 'Presisi Komputer 0.1mm', 'Tahan Sinar UV Luar Ruangan'],
    features: ['Pilihan ratusan warna doff & glossy', 'Daya rekat kuat tidak merusak kaca saat dilepas', 'Cocok untuk etalase, pintu, dan interior'],
    imageSrc: '/images/portfolio/cutting_sticker_smoking_room_cafe.jpg'
  },
  {
    id: 'st-branding-etalase',
    category: 'stiker',
    title: 'Stiker Branding & Kaca Etalase Usaha',
    summary: 'Solusi visual promosi untuk toko ritel, cafe, restoran, salon, dan ruko dengan stiker kaca yang menarik perhatian calon pembeli.',
    specs: ['Full Color Print & Cut', 'Finishing Laminasi Doff / Glossy', 'Tahan Goresan'],
    features: ['Meningkatkan daya tarik visual etalase usaha', 'Memuat info menu, diskon, jam buka, dan sosmed', 'Pemasangan rapi bebas kerutan'],
    imageSrc: '/images/portfolio/stiker_signage_studio_podcast.jpg'
  },
  {
    id: 'st-logo-interior',
    category: 'stiker',
    title: 'Stiker Logo & Dekorasi Interior',
    summary: 'Dekorasi visual dinding kaca, kaca divider ruang kerja, resepsionis, dan wall quote motivasi untuk suasana kantor dinamis.',
    specs: ['Warna Solid & Aksen Emas/Silver', 'Bisa Kombinasi Sandblast', 'Custom Ukuran'],
    features: ['Menciptakan ambience kantor modern', 'Pengerjaan cepat dengan hasil rapi', 'Bisa disesuaikan dengan panduan brand guideline'],
    imageSrc: '/images/portfolio/stiker_retro_pastel_pop_up.jpg'
  },

  // 4. Digital Printing
  {
    id: 'dp-vinyl-transparan',
    category: 'digital-printing',
    title: 'Digital Printing Wall Graphic & Mural Dinding',
    summary: 'Cetak wallpaper stiker vinyl skala besar untuk branding kantor, ruang olahraga, pusat kebugaran, dan sekolah.',
    specs: ['Cetak High-Resolution 1440 DPI', 'Tinta Ecosolvent Ramah Lingkungan', 'Laminasi Doff Anti Pantul'],
    features: ['Mengubah dinding polos menjadi pusat perhatian', 'Warna cerah tahan bertahun-tahun', 'Pemasangan rapi dengan tim profesional'],
    imageSrc: '/images/portfolio/digital_printing_mural_kyzn_sports.jpg'
  },
  {
    id: 'dp-banner-spanduk',
    category: 'digital-printing',
    title: 'Printing Backdrop Event & 3D Branding',
    summary: 'Produksi media panggung, backdrop perayaan HUT perusahaan/BUMN, photo booth, dan instalasi visual event komersial.',
    specs: ['Format Cetak Seamless Lebar', 'Material Matte Bebas Pantulan Flash', 'Elemen Styrofoam / Akrilik 3D'],
    features: ['Ketepatan warna standar korporat & BUMN', 'Instalasi on-site tepat waktu sebelum acara', 'Bisa custom bentuk dan dimensi panggung'],
    imageSrc: '/images/portfolio/digital_printing_backdrop_bri_130.jpg'
  },
  {
    id: 'dp-one-way',
    category: 'digital-printing',
    title: 'Full Wrapping Sticker Pilar & Media Komersial',
    summary: 'Pelapisan stiker 360 derajat untuk pilar interior gedung, pod outdoor, atau etalase kaca dengan motif visual memukau.',
    specs: ['Vinyl Cast Super Lentur', 'Adhesive Khusus Bidang Silinder', 'Laminasi Tahan Gores Ekstra'],
    features: ['Menghadirkan kesan arsitektur futuristik', 'Sambungan rapi menyatu presisi', 'Melindungi struktur asli dari lecet'],
    imageSrc: '/images/portfolio/wrapping_sticker_pilar_3d_cube.jpg'
  },

  // 5. Layanan Tambahan
  {
    id: 'tb-pemasangan-survey',
    category: 'tambahan',
    title: 'Jasa Pemasangan & Survey Lokasi',
    summary: 'Layanan pengukuran langsung ke lokasi dan pemasangan oleh tim teknisi berpengalaman di seluruh wilayah Jabodetabek.',
    specs: ['Teknisi Berpengalaman 8+ Tahun', 'Peralatan Lengkap & Bersih', 'SOP Pemasangan Rapi'],
    features: ['Gratis survey pengukuran untuk volume tertentu', 'Pekerjaan cepat, bersih, dan tepat waktu', 'Bisa jadwal pemasangan di luar jam operasional kantor'],
    imageSrc: '/images/portfolio/sandblast_batik_megamendung_lobby.jpg'
  },
  {
    id: 'tb-desain-custom',
    category: 'tambahan',
    title: 'Desain Custom & Konsultasi Tata Letak',
    summary: 'Bantuan pembuatan mockup visual dan penyesuaian file desain sandblast / stiker sebelum proses produksi dan pemasangan.',
    specs: ['Preview Mockup Digital', 'Revisi Desain Fleksibel', 'Kesesuaian Skala Kaca Asli'],
    features: ['Memastikan hasil akhir sesuai ekspektasi pelanggan', 'Bantuan layout logo pada partisi kaca berukuran besar', 'Bebas konsultasi pemilihan material terbaik'],
    imageSrc: '/images/portfolio/sandblast_moroccan_indonesia_sipf.jpg'
  }
];

export const SERVICE_CATEGORIES = [
  { id: 'all', label: 'Semua Layanan' },
  { id: 'kaca-film', label: 'Kaca Film' },
  { id: 'sandblast', label: 'Sandblast Kaca' },
  { id: 'stiker', label: 'Stiker & Cutting' },
  { id: 'digital-printing', label: 'Digital Printing' },
  { id: 'tambahan', label: 'Layanan Tambahan' }
];
