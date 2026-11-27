import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Building2, Cpu, Home } from "lucide-react";
import { CtaBand } from "@/components/sections/CtaBand";
import { getCompany } from "@/lib/data";

export const metadata: Metadata = {
  title: "Layanan",
  description:
    "Layanan internet SpaceNet untuk rumah, bisnis dengan bandwidth dedicated, dan konektivitas Internet of Things di Samarinda.",
  alternates: { canonical: "/layanan" },
};

export default async function LayananPage() {
  const company = await getCompany();

  return (
    <>
      <section className="border-b border-line">
        <div className="wrap py-12 sm:py-16">
          <p className="text-sm font-semibold text-bluetext">Layanan</p>
          <h1 className="mt-3 max-w-3xl text-3xl sm:text-4xl">
            Koneksi internet untuk rumah, bisnis, dan perangkat
          </h1>
          <p className="measure mt-5 text-base leading-relaxed text-muted">
            SpaceNet melayani pemasangan jaringan fiber dan wireless di Samarinda dengan teknologi mutakhir dan infrastruktur jaringan yang andal.
          </p>
        </div>
      </section>

      <section aria-labelledby="rumahan" className="border-b border-line">
        <div className="wrap grid gap-8 py-12 sm:py-16 lg:grid-cols-[3rem_1fr_1fr] lg:gap-10">
          <Home className="h-7 w-7 text-blue" aria-hidden="true" />
          <div>
            <h2 id="rumahan" className="text-2xl">
              Internet rumahan (SpaceNet WiFi)
            </h2>
            <p className="measure mt-4 text-base leading-relaxed text-muted">
              Untuk kebutuhan sehari-hari: belajar daring, bekerja dari rumah (WFH), streaming video 4K, dan bermain game tanpa lag. Tersedia empat pilihan paket kecepatan dari 30 hingga 100 Mbps, semuanya tanpa batas FUP.
            </p>
            <Link
              href="/paket"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-bluetext hover:text-ink"
            >
              Lihat pilihan paket rumahan
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <ul className="space-y-2 border-t border-line pt-4 text-sm text-muted lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <li>Kecepatan 30 sampai 100 Mbps dedicated</li>
            <li>Tanpa batas FUP (unlimited tanpa FUP)</li>
            <li>Gratis biaya instalasi selama periode promo</li>
            <li>Notifikasi tagihan dan gangguan otomatis lewat WhatsApp</li>
          </ul>
        </div>
      </section>

      <section aria-labelledby="bisnis" className="border-b border-line bg-mist">
        <div className="wrap grid gap-8 py-12 sm:py-16 lg:grid-cols-[3rem_1fr_1fr] lg:gap-10">
          <Building2 className="h-7 w-7 text-blue" aria-hidden="true" />
          <div>
            <h2 id="bisnis" className="text-2xl">
              Bisnis dan dedicated
            </h2>
            <p className="measure mt-4 text-base leading-relaxed text-muted">
              Solusi konektivitas premium untuk kantor, instansi, kafe, perhotelan, dan usaha komersial. SpaceNet menyediakan bandwidth dedicated rasio 1:1 dengan jalur transmisi cadangan (redundant link) untuk memastikan operasional bisnis berjalan tanpa jeda.
            </p>
            <div className="mt-4 rounded border border-line bg-surface p-4 text-xs leading-relaxed text-muted">
              Konsultasi kapasitas bandwidth, IP publik statis, penyesuaian Service Level Agreement (SLA 99.9%), dan survei lokasi langsung dilayani oleh tim teknis kami.
            </div>
          </div>
          <ul className="space-y-2 border-t border-line pt-4 text-sm text-muted lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <li>Bandwidth dedicated 1:1 murni tanpa pembagian</li>
            <li>Garansi uptime 99,9% dengan backup link redundan</li>
            <li>Respons penanganan teknis prioritas &lt; 2 jam di lokasi</li>
            <li>Layanan teknisi dan monitoring jaringan proaktif 24/7</li>
          </ul>
        </div>
      </section>

      <section aria-labelledby="iot" className="border-b border-line">
        <div className="wrap grid gap-8 py-12 sm:py-16 lg:grid-cols-[3rem_1fr_1fr] lg:gap-10">
          <Cpu className="h-7 w-7 text-blue" aria-hidden="true" />
          <div>
            <h2 id="iot" className="text-2xl">
              Internet of Things (IoT) &amp; Smart Security
            </h2>
            <p className="measure mt-4 text-base leading-relaxed text-muted">
              Konektivitas stabil berlatensi rendah untuk integrasi perangkat pintar: jaringan kamera pengawas (CCTV online multi-titik), mesin POS kasir, sensor lingkungan, sistem absensi, hingga otomasi gedung pintar.
            </p>
            <div className="mt-4 rounded border border-line bg-surface p-4 text-xs leading-relaxed text-muted">
              Didukung oleh jangkauan fiber optik dan titik wireless SpaceNet yang luas di Samarinda, perangkat cerdas Anda tetap terhubung secara aman dan real-time.
            </div>
          </div>
          <ul className="space-y-2 border-t border-line pt-4 text-sm text-muted lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <li>Koneksi stabil untuk CCTV online dan sistem keamanan</li>
            <li>Latensi rendah untuk sinkronisasi perangkat sensor &amp; smart office</li>
            <li>Konfigurasi IP dan port yang aman untuk akses jarak jauh</li>
          </ul>
        </div>
      </section>

      <CtaBand phoneDisplay={company.phoneDisplay} />
    </>
  );
}

