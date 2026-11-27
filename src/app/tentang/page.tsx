import type { Metadata } from "next";
import { Building2, Clock, MapPin, ShieldCheck, Activity, Award, Radio } from "lucide-react";
import { CtaBand } from "@/components/sections/CtaBand";
import { Gallery } from "@/components/sections/Gallery";
import { WhyUs } from "@/components/sections/WhyUs";
import { getCompany, getCompanyProfile, getGalleryItems, getWhyPoints } from "@/lib/data";
import { galleryTodoNote } from "@/data/gallery";

export const metadata: Metadata = {
  title: "Tentang Kami",
  description:
    "Profil PT. Space Network Mediatama (SpaceNet), penyedia jaringan internet fiber dan wireless di Samarinda, Kalimantan Timur.",
  alternates: { canonical: "/tentang" },
};

export default async function TentangPage() {
  const [company, profile, why, gallery] = await Promise.all([
    getCompany(),
    getCompanyProfile(),
    getWhyPoints(),
    getGalleryItems(),
  ]);

  const facts = [
    { label: "Nama perusahaan", value: company.legalName },
    { label: "Merek layanan", value: `${company.brand} WiFi` },
    { label: "Bidang usaha", value: "Penyedia Jasa Internet (ISP) Berlisensi" },
    { label: "Transformasi resmi ISP", value: "Tahun 2024 (bermula dari RT/RW Net)" },
    { label: "Keanggotaan & Lisensi", value: "Anggota APJII Wilayah Kaltim (No. 1509 · AS152441)" },
    { label: "Jaringan", value: "Fiber Optik & Wireless Carrier-Grade" },
    { label: "Kantor pusat", value: company.address },
    { label: "Email resmi", value: company.email ?? "-" },
    { label: "Jam operasional", value: company.hours },
    { label: "WhatsApp", value: company.phoneDisplay },
  ];

  return (
    <>
      <section className="border-b border-line">
        <div className="wrap py-12 sm:py-16">
          <p className="text-sm font-semibold text-bluetext">Tentang kami</p>
          <h1 className="mt-3 max-w-3xl text-3xl sm:text-4xl">
            Penyedia jaringan internet lokal terpercaya di Indonesia
          </h1>
          <p className="measure mt-5 text-base leading-relaxed text-muted text-justify">
            {company.legalName} ({company.brand}) adalah badan usaha penyedia layanan internet yang
            beroperasi di Indonesia. Kami melayani kebutuhan konektivitas rumah tangga,
            bisnis, dan instansi dengan dukungan teknologi fiber optik serta wireless berkualitas tinggi.
          </p>
        </div>
      </section>

      <section aria-labelledby="fakta" className="border-b border-line bg-mist">
        <div className="wrap py-12 sm:py-16">
          <h2 id="fakta" className="text-2xl">
            Data legalitas &amp; operasional
          </h2>

          <div className="mt-6 overflow-hidden rounded-lg border border-line bg-surface">
            <table className="w-full border-collapse text-sm">
              <caption className="sr-only">Data legalitas perusahaan</caption>
              <tbody className="divide-y divide-line">
                {facts.map((fact) => (
                  <tr key={fact.label}>
                    <th scope="row" className="w-48 px-4 py-3 text-left align-top font-medium text-muted">
                      {fact.label}
                    </th>
                    <td className="px-4 py-3 text-ink">{fact.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-blue" aria-hidden="true" />
              <p className="text-sm leading-relaxed text-muted">
                Kantor operasional dan Network Operation Center berada di Samarinda Ilir, melayani instalasi cepat di seluruh kawasan Kota Samarinda.
              </p>
            </li>
            <li className="flex items-start gap-3">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-blue" aria-hidden="true" />
              <p className="text-sm leading-relaxed text-muted">
                Layanan pelanggan kantor buka setiap hari. Dukungan teknis darurat tersedia nonstop 24 jam via WhatsApp.
              </p>
            </li>
            <li className="flex items-start gap-3">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-blue" aria-hidden="true" />
              <p className="text-sm leading-relaxed text-muted">
                Terdaftar resmi di APJII (Asosiasi Penyelenggara Jasa Internet Indonesia) dengan nomor AS152441.
              </p>
            </li>
            <li className="flex items-start gap-3">
              <Building2 className="mt-0.5 h-5 w-5 shrink-0 text-blue" aria-hidden="true" />
              <p className="text-sm leading-relaxed text-muted">
                Menyediakan bandwidth dedicated untuk kantor, bisnis, serta integrasi solusi Internet of Things (IoT).
              </p>
            </li>
          </ul>
        </div>
      </section>

      <section aria-labelledby="visi-misi" className="border-b border-line">
        <div className="wrap py-12 sm:py-16">
          <h2 id="visi-misi" className="text-2xl">
            Visi dan misi
          </h2>

          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <div className="rounded-lg border border-line bg-surface p-6">
              <h3 className="text-lg font-semibold not-italic text-ink">Visi</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted text-justify">
                {profile.vision}
              </p>
            </div>
            <div className="rounded-lg border border-line bg-surface p-6">
              <h3 className="text-lg font-semibold not-italic text-ink">Misi</h3>
              <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-muted text-justify">
                {profile.missions.map((misi, idx) => (
                  <li key={idx}>{misi}</li>
                ))}
              </ol>
            </div>
          </div>

          <div className="mt-6 rounded-lg border border-line bg-surface p-6 sm:p-8">
            <h3 className="text-xl font-bold not-italic text-ink">Sejarah &amp; Perjalanan Kami</h3>
            <div className="mt-4 space-y-3 text-base leading-relaxed text-muted text-justify">
              {profile.history.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {profile.milestones && profile.milestones.length > 0 ? (
              <div className="mt-8 border-t border-line pt-6">
                <h4 className="text-sm font-bold uppercase tracking-wider text-bluetext">
                  Tonggak Perjalanan
                </h4>
                <div className="mt-4 grid gap-4 sm:grid-cols-3">
                  {profile.milestones.map((milestone, idx) => (
                    <div
                      key={idx}
                      className="flex flex-col rounded-lg border border-line bg-mist/50 p-4 transition-colors hover:border-blue/50"
                    >
                      <span className="font-heading text-xs font-bold uppercase tracking-wide text-blue">
                        {milestone.period}
                      </span>
                      <p className="mt-1 font-bold text-ink">{milestone.title}</p>
                      <p className="mt-1 text-xs leading-relaxed text-muted">
                        {milestone.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </section>

      <section aria-labelledby="dokumentasi" className="border-b border-line bg-mist">
        <div className="wrap py-12 sm:py-16">
          <h2 id="dokumentasi" className="text-2xl">
            Standar Operasional &amp; Infrastruktur
          </h2>
          <p className="measure mt-3 text-sm leading-relaxed text-muted">
            Komitmen kami dalam menghadirkan koneksi tanpa kompromi didukung oleh standar operasional yang ketat dan teknologi jaringan modern.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {profile.operationalHighlights.map((highlight) => {
              const Icon = highlight.id === "noc" ? Activity : highlight.id === "fiber" ? Radio : Award;
              return (
                <div key={highlight.id} className="rounded-lg border border-line bg-surface p-5">
                  <Icon className="h-5 w-5 text-blue" aria-hidden="true" />
                  <h3 className="mt-3 text-base font-semibold not-italic text-ink">{highlight.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{highlight.description}</p>
                </div>
              );
            })}
          </div>

          {gallery.length > 0 ? (
            <div className="mt-8">
              <Gallery items={gallery} emptyNote={galleryTodoNote} />
            </div>
          ) : null}
        </div>
      </section>

      <WhyUs points={why} />
      <CtaBand phoneDisplay={company.phoneDisplay} />
    </>
  );
}

