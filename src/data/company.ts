import type { Company, CompanyProfile, TrustPoint, ValuePoint } from "@/types";

/**
 * Profil resmi PT. Space Network Mediatama (SpaceNet) Samarinda.
 */
export const company: Company = {
  brand: "SpaceNet",
  legalName: "PT. Space Network Mediatama",
  whatsapp: "62811585255",
  phoneDisplay: "0811-585-255",
  address:
    "Jl. Jelawat gg 9 no 11, Kel. Sidomulyo, Kec. Samarinda Ilir, Kota Samarinda 75114, Kalimantan Timur",
  addressLines: [
    "Jl. Jelawat gg 9 no 11",
    "Kel. Sidomulyo, Kec. Samarinda Ilir",
    "Kota Samarinda 75114",
    "Kalimantan Timur",
  ],
  hours: "Senin sampai Minggu, 08.00-17.00 (tutup pada hari libur nasional)",
  emergencySupport: "Support darurat 24 jam setiap hari via WhatsApp",
  email: "spacenetworkmediatama@gmail.com",
};

/** Sosial media resmi. */
export const socialLinks: { label: string; href: string }[] = [];

/** Strip nilai jual utama di bawah hero. */
export const valuePoints: ValuePoint[] = [
  {
    id: "instalasi",
    title: "Gratis pemasangan",
    description: "Biaya pemasangan digratiskan selama periode promo akhir tahun.",
  },
  {
    id: "fup",
    title: "Tanpa batas FUP",
    description: "Tidak ada penurunan kecepatan karena batas pemakaian kuota.",
  },
  {
    id: "kecepatan",
    title: "Pilihan kecepatan fleksibel",
    description: "Empat pilihan paket 30 hingga 100 Mbps sesuai kebutuhan rumah dan bisnis.",
  },
  {
    id: "support",
    title: "Support setiap hari",
    description: "Kantor buka Senin sampai Minggu, support darurat 24 jam via WhatsApp.",
  },
];

export type WhyPoint = {
  id: string;
  title: string;
  description: string;
};

export const whyPoints: WhyPoint[] = [
  {
    id: "dedicated",
    title: "Bandwidth dedicated",
    description: "Bandwidth internet Anda tidak dibagi dengan pelanggan lain, menjamin kecepatan tetap prima.",
  },
  {
    id: "uptime",
    title: "Uptime 99,9% dengan link cadangan",
    description: "Infrastruktur jaringan redundan dengan backup link otomatis demi menjaga koneksi tetap aktif 24/7.",
  },
  {
    id: "jaringan",
    title: "Jaringan fiber dan wireless",
    description: "Pilihan teknologi fiber optik dan wireless yang fleksibel disesuaikan dengan kontur area pemasangan Anda.",
  },
  {
    id: "notifikasi",
    title: "Notifikasi otomatis via WhatsApp",
    description: "Informasi tagihan bulanan, konfirmasi pembayaran, dan update pemeliharaan jaringan langsung ke WhatsApp Anda.",
  },
  {
    id: "monitoring",
    title: "Pemantauan status koneksi real-time",
    description: "Sistem monitoring status koneksi proaktif untuk mendeteksi potensi anomali jaringan sebelum berdampak.",
  },
  {
    id: "respons",
    title: "Respons teknisi cepat",
    description: "Tim teknisi lapangan siap menindaklanjuti laporan gangguan di area jangkauan dalam waktu kurang dari 2 jam.",
  },
];

export const trustPoints: TrustPoint[] = [
  {
    id: "apjii",
    title: "Anggota APJII Wilayah Kalimantan Timur",
    description:
      "PT. Space Network Mediatama terdaftar resmi sebagai anggota Asosiasi Penyelenggara Jasa Internet Indonesia (APJII No. Reg 1509 · AS152441).",
  },
  {
    id: "iot",
    title: "Solusi Bisnis & Internet of Things (IoT)",
    description:
      "Menyediakan infrastruktur konektivitas untuk operasional kantor, jaringan CCTV, sistem POS, serta integrasi perangkat IoT bisnis Anda.",
  },
];

export const companyProfile: CompanyProfile = {
  vision:
    "Menjadi penyedia layanan internet terdepan dan terpercaya di Indonesia yang menghadirkan konektivitas berkecepatan tinggi, andal, dan terjangkau untuk mempercepat transformasi digital masyarakat dan dunia usaha.",
  missions: [
    "Menyediakan jaringan internet fiber optik dan wireless dengan performa tinggi dan bandwidth dedicated yang stabil.",
    "Memberikan pelayanan pelanggan dan dukungan teknis 24/7 yang responsif, ramah, dan solutif.",
    "Memperluas jangkauan infrastruktur jaringan telekomunikasi hingga ke area pemukiman dan pusat bisnis di Indonesia.",
    "Mendukung adopsi teknologi digital dan Internet of Things (IoT) untuk rumah tangga, UMKM, dan korporasi lokal.",
  ],
  history: [
    "Perjalanan SpaceNet berawal dari langkah sederhana sebagai jaringan komunitas berskala lingkungan (RT/RW Net). Berangkat dari keinginan menghadirkan akses internet rumahan yang stabil dan mudah dijangkau oleh warga sekitar, fase perintisan ini membentuk fondasi utama budaya kerja kami: dekat dengan pelanggan, cepat tanggap di lapangan, dan mengutamakan kualitas koneksi yang nyata.",
    "Seiring tumbuhnya kepercayaan masyarakat dan meningkatnya kebutuhan konektivitas yang lebih luas, pada tahun 2024 kami memberanikan diri mengembangkan sayap secara resmi menjadi perusahaan penyelenggara jasa internet (Internet Service Provider / ISP) di bawah naungan badan hukum PT. Space Network Mediatama.",
    "Transformasi tersebut diperkuat dengan perolehan izin resmi ISP, keanggotaan di Asosiasi Penyelenggara Jasa Internet Indonesia (APJII No. Reg 1509), serta pengelolaan sistem jaringan otonom mandiri (AS152441). Kini, SpaceNet mengoperasikan infrastruktur fiber optik dan wireless carrier-grade dengan dukungan Network Operation Center (NOC) 24 jam untuk melayani rumah tangga, pelaku usaha, hingga korporasi.",
  ],
  milestones: [
    {
      period: "Fase Perintisan",
      title: "Berawal dari RT/RW Net",
      description:
        "Melayani kebutuhan internet lingkungan warga dari pintu ke pintu dengan pendekatan layanan teknisi lokal yang akrab dan responsif.",
    },
    {
      period: "Tahun 2024",
      title: "Resmi Menjadi Internet Service Provider",
      description:
        "Mengembangkan sayap di bawah badan hukum PT. Space Network Mediatama sebagai ISP berlisensi resmi dan anggota APJII.",
    },
    {
      period: "Kini & Berkelanjutan",
      title: "Ekspansi Infrastruktur Mandiri",
      description:
        "Mengelola jaringan mandiri (AS152441) berbasis fiber optik dan wireless untuk rumah tangga, bisnis dedicated, serta solusi IoT.",
    },
  ],
  operationalHighlights: [
    {
      id: "noc",
      title: "Network Operation Center (NOC) 24 Jam",
      description: "Pemantauan performa link dan lalu lintas data secara nonstop untuk memastikan stabilitas koneksi pelanggan.",
    },
    {
      id: "fiber",
      title: "Infrastruktur Fiber & Wireless Modern",
      description: "Pemasangan kabel serat optik berkualitas dan perangkat wireless carrier-grade dengan standar instalasi rapi.",
    },
    {
      id: "teknisi",
      title: "Tim Teknisi Lapangan Terlatih",
      description: "Teknisi lokal berpengalaman yang siap siaga melakukan survei, instalasi baru, hingga pemeliharaan berkala.",
    },
  ],
};

