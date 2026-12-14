export interface PortfolioItem {
  id: string;
  category: 'kaca-film-gedung' | 'sandblast-kantor' | 'sandblast-rumah' | 'stiker-etalase' | 'digital-printing';
  title: string;
  client: string;
  serviceType: string;
  location: string;
  description: string;
  highlights: string[];
  imageSrc: string;
  tag?: string;
}

export const PORTFOLIO_DATA: PortfolioItem[] = [
  {
    id: 'port-bintang-toedjoe',
    category: 'sandblast-kantor',
    title: 'Sandblast Pintu Masuk Kaca & Cutting Logo PT Bintang Toedjoe (A Kalbe Company)',
    client: 'PT Bintang Toedjoe - A Kalbe Company',
    serviceType: 'Sandblast Partisi + Cutting Logo Presisi',
    location: 'Pulo Gadung / Cikarang, Kawasan Industri',
    description: 'Aplikasi film sandblast buram es pada daun pintu kaca ganda utama dikombinasikan dengan cutting logo presisi bintang hijau, tipografi resmi Bintang Toedjoe, dan aksen strip dwiwarna hijau-ungu.',
    highlights: ['Cutting Logo Presisi 0.1mm', 'Brand Guideline Korporat Akurat', 'Material Sandblast Tahan Gores'],
    imageSrc: '/images/portfolio/sandblast_logo_bintang_toedjoe.jpg',
    tag: 'Proyek Korporat'
  },
  {
    id: 'port-bri-130',
    category: 'digital-printing',
    title: 'Digital Printing Backdrop & 3D Branding HUT BRI 130 Tahun',
    client: 'Bank Rakyat Indonesia (Persero) Tbk',
    serviceType: 'Digital Printing Backdrop + 3D Cutout Event',
    location: 'Jakarta Pusat',
    description: 'Produksi cetak digital printing resolusi ultra high-definition untuk backdrop panggung dan instalasi dekorasi peringatan 130 Tahun Bank BRI "Satu Bank Untuk Semua" lengkap dengan visual branding korporat.',
    highlights: ['Warna Tajam Standar Bank BUMN', 'Instalasi Cepat Tepat Waktu', 'Material Matte Bebas Silau Flash'],
    imageSrc: '/images/portfolio/digital_printing_backdrop_bri_130.jpg',
    tag: 'Event BUMN'
  },
  {
    id: 'port-fasad-arsitektur',
    category: 'kaca-film-gedung',
    title: 'Kaca Film Fasad Arsitektur Modern & Louver Vertikal Gedung',
    client: 'Gedung Komersial & Kantor Eksekutif',
    serviceType: 'Kaca Film Gedung (Dark Bronze Solar Guard)',
    location: 'TB Simatupang, Jakarta Selatan',
    description: 'Pemasangan kaca film solar control penolak panas tinggi pada fasad kaca vertikal gedung arsitektural bertingkat. Mereduksi radiasi infrared dan silau sinar matahari tropis tanpa menghalangi kejernihan pandangan ke luar.',
    highlights: ['Tolak Panas IR 88%', 'Reduksi Silau Matahari Terik', 'Fasad Elegan & Menurunkan Suhu AC'],
    imageSrc: '/images/portfolio/kaca_film_fasad_arsitektur.jpg',
    tag: 'Solar Control Fasad'
  },
  {
    id: 'port-kyzn-mural',
    category: 'digital-printing',
    title: 'Instalasi Wall Graphic Mural Digital Printing Kyzn Sports Center',
    client: 'Kyzn Sports & Clubhouse Center',
    serviceType: 'Digital Printing Vinyl Wallpaper Mural',
    location: 'BSD City / Serpong, Tangerang',
    description: 'Pemasangan stiker mural dinding skala besar bertema atlet basket dan gelombang grafis dinamis menggunakan scaffolding bertingkat. Hasil cetak warna cerah dan daya rekat kuat pada dinding interior.',
    highlights: ['Pemasangan Scaffolding Bersih', 'Resolusi HD Tanpa Pecah', 'Laminasi Doff Anti Pantul'],
    imageSrc: '/images/portfolio/digital_printing_mural_kyzn_sports.jpg',
    tag: 'Mural Sports'
  },
  {
    id: 'port-devtech-sliding',
    category: 'sandblast-kantor',
    title: 'Sandblast Pintu Geser & Sekat Partisi Kaca Devtech Office',
    client: 'Devtech Technology Office',
    serviceType: 'Sandblast Doff + Cutting Lettering Pintu',
    location: 'Mega Kuningan, Jakarta Selatan',
    description: 'Pemasangan film sandblast doff pada pintu geser kaca kantor dan dinding partisi koridor dengan tipografi "DEVTECH OFFICE" yang presisi, memberikan privasi optimal saat rapat kerja eksekutif.',
    highlights: ['Privasi Ruang Meeting Maksimal', 'Cutting Lettering Rapi', 'Permukaan Halus Mudah Dilap'],
    imageSrc: '/images/portfolio/sandblast_devtech_office_sliding.jpg',
    tag: 'Partisi Tech Office'
  },
  {
    id: 'port-batik-megamendung',
    category: 'sandblast-kantor',
    title: 'Sandblast Cutting Motif Tradisional Batik Megamendung Lobby Gedung',
    client: 'Lobby Utama Gedung Pemerintahan & Perkantoran',
    serviceType: 'Sandblast Custom Cutting Art Tradisional',
    location: 'Jakarta Pusat',
    description: 'Karya seni sandblast kaca berukuran besar menampilkan perpaduan ornamen batik Megamendung, motif wayang, dan siluet ikon arsitektur Indonesia pada pintu kaca ganda lobby korporat.',
    highlights: ['Detail Ornamen Batik Sangat Rumit', 'Estetika Budaya Nusantara', 'Pemasangan Simetris Presisi'],
    imageSrc: '/images/portfolio/sandblast_batik_megamendung_lobby.jpg',
    tag: 'Karya Seni Sandblast'
  },
  {
    id: 'port-gedung-blue-reflective',
    category: 'kaca-film-gedung',
    title: 'Kaca Film Blue Reflective Tolak Panas Fasad Gedung Perkantoran',
    client: 'Gedung Kantor Komersial 2 Lantai',
    serviceType: 'Kaca Film Solar Guard (Blue Mirror One Way)',
    location: 'Bekasi Barat, Kota Bekasi',
    description: 'Aplikasi kaca film tolak panas warna blue reflective pada deretan jendela kaca fasad gedung kantor. Menolak radiasi infra merah hingga 82% dan memberikan tampilan modern berkilau dari jalan raya.',
    highlights: ['Tolak Panas Inframerah 82%', 'Efek Cermin Privasi Siang Hari', 'Beban Listrik AC Menurun'],
    imageSrc: '/images/portfolio/kaca_film_gedung_blue_reflective.jpg',
    tag: 'Blue Reflective'
  },
  {
    id: 'port-rising-champions',
    category: 'digital-printing',
    title: 'Digital Printing Mural Dinding Edukasi Rising Champions Academy',
    client: 'Rising Champions Kids Academy',
    serviceType: 'Digital Printing Wall Graphic & Stiker Karakter',
    location: 'Kelapa Gading, Jakarta Utara',
    description: 'Cetak dan instalasi mural dinding penuh dengan tema keceriaan "Your smile is your biggest strength" dan maskot singa kartun edukatif, menciptakan atmosfer ruang belajar yang menyenangkan bagi anak-anak.',
    highlights: ['Tinta Ecosolvent Ramah Lingkungan', 'Warna Kuning Solid Kontras', 'Tahan Goresan & Aman untuk Anak'],
    imageSrc: '/images/portfolio/digital_printing_mural_rising_champions.jpg',
    tag: 'Mural Edukasi'
  },
  {
    id: 'port-rumah-residensial',
    category: 'sandblast-rumah',
    title: 'Kaca Film Tolak Panas & Privasi Rumah Tinggal Residensial 2 Lantai',
    client: 'Hunian Mewah Cluster Residensial',
    serviceType: 'Kaca Film Rumah (Black Solar UV 70%)',
    location: 'Mustika Jaya, Kota Bekasi',
    description: 'Pemasangan kaca film tolak panas riben hitam pada jendela kaca kamar tidur dan pintu balkon lantai 2. Menghalangi silau matahari siang dan menjaga privasi keluarga dari pandangan luar.',
    highlights: ['Tolak UV 99% Melindungi Interior', 'Ruang Tidur Lebih Sejuk', 'Privasi 100% dari Luar Ruang'],
    imageSrc: '/images/portfolio/kaca_film_rumah_balkon_residensial.jpg',
    tag: 'Hunian Residensial'
  },
  {
    id: 'port-indonesia-sipf',
    category: 'sandblast-kantor',
    title: 'Sandblast Ornamen Moroccan Islamic Keyhole & Logo Indonesia SIPF',
    client: 'Kantor Lembaga Keuangan Indonesia SIPF',
    serviceType: 'Sandblast Motif Etnik Moroccan + Cutting Logo',
    location: 'Sudirman SCBD, Jakarta Pusat',
    description: 'Instalasi sandblast kaca berpola geometris Moroccan / Islamic arched keyhole berulang yang elegan di sekeliling ruang direksi, dipadukan dengan cutting logo resmi Indonesia SIPF pada pintu masuk.',
    highlights: ['Motif Ornamen Etnik Berkelas', 'Cutting Logo Lembaga Resmi', 'Privasi Elegan Tanpa Menutup Cahaya'],
    imageSrc: '/images/portfolio/sandblast_moroccan_indonesia_sipf.jpg',
    tag: 'SCBD Executive'
  },
  {
    id: 'port-smoking-room-cafe',
    category: 'stiker-etalase',
    title: 'Cutting Sticker Kaca Cafe & Resto Doodle Art Smoking Room',
    client: 'Specialty Coffee Shop & Resto',
    serviceType: 'Cutting Sticker Oracal White Glossy Custom Doodle',
    location: 'Pondok Indah, Jakarta Selatan',
    description: 'Aplikasi cutting sticker putih karakter kartun stickman minum kopi, siluet kucing, dan signage "SMOKING ROOM" yang estetik dan kekinian pada partisi kaca pembatas cafe.',
    highlights: ['Desain Karakter Custom Playful', 'Bahan Oracal Awet Tidak Mengelupas', 'Daya Tarik Foto / Instagramable'],
    imageSrc: '/images/portfolio/cutting_sticker_smoking_room_cafe.jpg',
    tag: 'Cafe & Lifestyle'
  },
  {
    id: 'port-meeting-oba',
    category: 'sandblast-kantor',
    title: 'Sandblast Garis Geometris & Kaligrafi Arab Ruang Rapat Eksekutif OBA',
    client: 'Executive Boardroom & Ruang Pertemuan OBA',
    serviceType: 'Sandblast Garis Minimalis + Kaligrafi Custom',
    location: 'Kuningan, Jakarta Selatan',
    description: 'Pemasangan sekat kaca sandblast garis bertingkat dengan aksen kaligrafi khat Arab dan logo OBA yang anggun pada partisi kaca ruang pertemuan VIP korporat.',
    highlights: ['Cutting Kaligrafi Rapi & Halus', 'Garis Geometris Sejajar Sempurna', 'Ambience Rapat Khidmat & Tenang'],
    imageSrc: '/images/portfolio/sandblast_meeting_kaligrafi_oba.jpg',
    tag: 'Boardroom VIP'
  },
  {
    id: 'port-chevron-herringbone',
    category: 'sandblast-kantor',
    title: 'Sandblast Motif Geometris Chevron Herringbone Partisi Multi-Panel',
    client: 'Co-Working Space & Studio Kreatif',
    serviceType: 'Sandblast Motif Geometris Kontemporer',
    location: 'BSD, Tangerang Selatan',
    description: 'Pemasangan pola sandblast chevron / zigzag herringbone pada deretan partisi kaca berbingkai hitam, memberikan sentuhan arsitektur industrial modern pada ruangan.',
    highlights: ['Pola Herringbone Simetris Presisi', 'Cocok untuk Frame Aluminium Hitam', 'Kombinasi Garis Doff & Bening'],
    imageSrc: '/images/portfolio/sandblast_chevron_herringbone.jpg',
    tag: 'Modern Industrial'
  },
  {
    id: 'port-kampus-blue-solar',
    category: 'kaca-film-gedung',
    title: 'Kaca Film Fasad Gedung Kampus & Fasilitas Korporat Blue Solar Guard',
    client: 'Gedung Institusi Pendidikan & Training Center',
    serviceType: 'Kaca Film Gedung (Blue One Way Solar Protection)',
    location: 'Cikarang, Bekasi',
    description: 'Pemasangan menyeluruh pada fasad kaca 2 lantai gedung perkuliahan dan aula pertemuan. Mengurangi panas terik secara drastis serta memberikan efek fasad seragam warna biru langit berkilau.',
    highlights: ['Volume Pasang >450 m²', 'Efisiensi Daya AC Gedung', 'Garansi Ketahanan Film 5 Tahun'],
    imageSrc: '/images/portfolio/kaca_film_kampus_blue_solar.jpg',
    tag: 'Gedung Kampus'
  },
  {
    id: 'port-tropical-banana-leaf',
    category: 'sandblast-rumah',
    title: 'Sandblast Etched Botanical Daun Pisang Tropical Pintu Kaca Utama',
    client: 'Villa & Residensial Tropis Modern',
    serviceType: 'Sandblast Botanical Art Custom',
    location: 'Sentul City, Bogor',
    description: 'Aplikasi stiker sandblast bermotif siluet daun pisang (banana leaf) tropis yang anggun pada daun pintu ganda kaca masuk, memberikan nuansa natural yang menyegarkan.',
    highlights: ['Siluet Daun Tropis Artistik', 'Memberikan Aksen Privasi Pintu', 'Tahan Sinar Matahari Langsung'],
    imageSrc: '/images/portfolio/sandblast_tropical_banana_leaf.jpg',
    tag: 'Botanical Tropis'
  },
  {
    id: 'port-wrapping-pilar-3d',
    category: 'digital-printing',
    title: 'Full Wrapping Sticker Pilar Interior Motif Geometris 3D Hexagon Cube',
    client: 'Head Office Finansial & Tech Startup',
    serviceType: 'Wrapping Sticker Vinyl Glossy + Laminasi Proteksi',
    location: 'Gatot Subroto, Jakarta Selatan',
    description: 'Pekerjaan pelapisan penuh pada pilar beton silinder kantor dengan stiker digital print motif ilusi optik 3D hexagon bernuansa biru ungu gradasi modern.',
    highlights: ['Wrapping Rapi Tanpa Kerutan', 'Pola Sambungan 360 Derajat Menyatu', 'Laminasi Anti Gores & Anti Noda'],
    imageSrc: '/images/portfolio/wrapping_sticker_pilar_3d_cube.jpg',
    tag: 'Interior 3D Wrap'
  },
  {
    id: 'port-polos-doff-koridor',
    category: 'sandblast-kantor',
    title: 'Sandblast Polos Doff Frosted Partisi Koridor Kantor Eksekutif',
    client: 'Kantor Konsultan Hukum & Finansial',
    serviceType: 'Sandblast Polos Doff Full Block Privacy',
    location: 'Sudirman, Jakarta Pusat',
    description: 'Pemasangan sandblast polos buram es setinggi 180 cm sepanjang lorong koridor partisi kaca kantor. Memberikan privasi maksimal bagi ruangan kerja internal dari lalu-lalang tamu.',
    highlights: ['Privasi 100% Bebas Tembus Pandang', 'Cahaya Tetap Masuk Lembut', 'Pemasangan Rapi Bebas Gelembung'],
    imageSrc: '/images/portfolio/sandblast_polos_doff_koridor.jpg',
    tag: 'Full Privacy'
  },
  {
    id: 'port-retro-pastel-popup',
    category: 'stiker-etalase',
    title: 'Stiker Dekoratif Pastel Retro Mid-Century Pintu Kantor Pop Up',
    client: 'Creative Agency & Studio Desain Pop Up',
    serviceType: 'Cutting & Layered Vinyl Sticker Art',
    location: 'Senopati, Jakarta Selatan',
    description: 'Pemasangan dekorasi stiker warna pastel (pink salmon, violet lilac, sage green) berpola geometris abstrak mid-century modern pada pintu geser kaca kantor kreatif.',
    highlights: ['Kombinasi Warna Pastel Estetik', 'Bahan Vinyl Matte Tidak Memantul', 'Meningkatkan Identitas Kreatif'],
    imageSrc: '/images/portfolio/stiker_retro_pastel_pop_up.jpg',
    tag: 'Retro Pastel'
  },
  {
    id: 'port-isometric-labyrinth',
    category: 'sandblast-kantor',
    title: 'Sandblast Cutting Motif Geometris Hexagonal Isometric Labyrinth',
    client: 'Kantor Studio Software & IT Lab',
    serviceType: 'Sandblast Motif Geometris Custom',
    location: 'Bintaro Jaya, Tangerang Selatan',
    description: 'Desain sandblast berpola labirin heksagonal isometrik pada pintu sliding kaca ruang server dan laboratorium perangkat lunak.',
    highlights: ['Pola Garis Futuristik Presisi', 'Cutting Mesin Akurasi Tinggi', 'Kesan Modern & Tech-Forward'],
    imageSrc: '/images/portfolio/sandblast_isometric_labyrinth.jpg',
    tag: 'Cyber Geometris'
  },
  {
    id: 'port-square-dot-meeting',
    category: 'sandblast-kantor',
    title: 'Sandblast Motif Matrix Square Dot Gradasi Ruang Rapat Modern',
    client: 'Kantor Arsitektur & Desain Interior',
    serviceType: 'Sandblast Matrix Perforated Pattern',
    location: 'Kemang, Jakarta Selatan',
    description: 'Aplikasi sandblast motif grid titik-titik kotak gradasi rapat ke renggang pada partisi kaca ruang meeting, berpadu serasi dengan plafon kisi kayu hitam arsitektural.',
    highlights: ['Gradasi Titik Halus & Dinamis', 'Privasi Sentral Sejajar Mata', 'Menyatu dengan Interior Kayu'],
    imageSrc: '/images/portfolio/sandblast_square_dot_meeting.jpg',
    tag: 'Matrix Dot Pattern'
  },
  {
    id: 'port-podcast-signage',
    category: 'stiker-etalase',
    title: 'Stiker Signage & Branding Eksterior Studio Podcast Pod',
    client: 'Media Production & Commercial Studio Podcast',
    serviceType: 'Stiker Vinyl Outdoor + Cutting Lettering Tebal',
    location: 'Grand Galaxy City, Kota Bekasi',
    description: 'Pemasangan stiker identitas visual "STUDIO PODCAST" warna kuning-merah kontras dipadukan dengan panel pola geometris tosca pada modul studio rekaman komersial.',
    highlights: ['Stiker Tahan Cuaca & Panas Outdoor', 'Warna Kontras Terbaca dari Jauh', 'Daya Rekat Super Kuat'],
    imageSrc: '/images/portfolio/stiker_signage_studio_podcast.jpg',
    tag: 'Outdoor Branding'
  },
  {
    id: 'port-kisi-oriental',
    category: 'stiker-etalase',
    title: 'Cutting Sticker & Sandblast Motif Kisi Geometris Oriental Pintu Masuk',
    client: 'Restoran Kuliner Tradisional & Lounge',
    serviceType: 'Cutting Sticker Kisi Geometris + Handle Signage',
    location: 'Pantai Indah Kapuk (PIK), Jakarta Utara',
    description: 'Pemasangan stiker motif kisi-kisi oriental geometris warna hitam pekat dan sandblast dasar pada pintu kaca ganda restoran, lengkap dengan label pintu tarik beraksen klasik.',
    highlights: ['Motif Ornamen Kisi Detail', 'Pemasangan Kaca Dobel Pintu Simetris', 'Mudah Dicuci & Bebas Noda Lem'],
    imageSrc: '/images/portfolio/cutting_sandblast_kisi_oriental.jpg',
    tag: 'Oriental Lattice'
  },
  {
    id: 'port-damask-klasik',
    category: 'sandblast-kantor',
    title: 'Sandblast Kaca Motif Klasik Royal Ornamental Filigree Damask',
    client: 'Kantor Notaris & Ruang Tamu Direksi',
    serviceType: 'Sandblast Ornamen Ukir Klasik Eropaan',
    location: 'Menteng, Jakarta Pusat',
    description: 'Aplikasi film sandblast bermotif ukiran klasik damask filigree pada partisi kaca pembatas ruang direksi, menghadirkan kemewahan aristokrat dan privasi berkelas tinggi.',
    highlights: ['Detail Ukiran Damask Halus', 'Kesan Ruang Eksklusif & Elegan', 'Hasil Cutting Bersih & Sempurna'],
    imageSrc: '/images/portfolio/sandblast_ornamen_klasik_damask.jpg',
    tag: 'Royal Damask'
  }
];

export const PORTFOLIO_CATEGORIES = [
  { id: 'all', label: 'Semua Proyek (23)' },
  { id: 'kaca-film-gedung', label: 'Kaca Film Gedung' },
  { id: 'sandblast-kantor', label: 'Sandblast Kantor & Logo' },
  { id: 'sandblast-rumah', label: 'Sandblast Rumah' },
  { id: 'stiker-etalase', label: 'Stiker & Cutting Custom' },
  { id: 'digital-printing', label: 'Digital Printing & Mural' }
];
