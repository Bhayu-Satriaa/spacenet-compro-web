import type { Package } from "@/types";

/**
 * Pilihan paket internet SpaceNet Samarinda.
 * Harga per bulan tetap disimpan di layer data untuk kebutuhan chatbot & internal.
 */
const standardFeatures = [
  "Internet cepat dan stabil",
  "Dedicated bandwidth (tidak dibagi)",
  "Tanpa batas FUP",
  "Pemasangan mudah dan rapi",
  "Support teknis responsif 24/7",
];

/** Poin promosi: hanya ditampilkan selama promo.active bernilai true. */
export const promoFeature = "Gratis pemasangan (promo akhir tahun)";

export const packagesData: Package[] = [
  {
    id: "hemat",
    name: "Paket Hemat",
    speedMbps: 30,
    pricePerMonth: 170000,
    idealFor: "Browsing, media sosial, dan kebutuhan internet harian",
    features: standardFeatures,
  },
  {
    id: "mantap",
    name: "Paket Mantap",
    speedMbps: 50,
    pricePerMonth: 220000,
    idealFor: "Keluarga, streaming video Full HD/4K, dan kerja remote",
    highlight: true,
    features: standardFeatures,
  },
  {
    id: "ideal",
    name: "Paket Ideal",
    speedMbps: 75,
    pricePerMonth: 270000,
    idealFor: "Multi-perangkat, unduh file besar, dan smart home",
    features: standardFeatures,
  },
  {
    id: "gamers",
    name: "Spesial Gamers",
    speedMbps: 100,
    pricePerMonth: 340000,
    idealFor: "Gaming online latensi rendah, kreator konten, dan kantor kecil",
    badge: "Spesial Gamers",
    features: standardFeatures,
  },
];

export const popularPackageId = "mantap";

