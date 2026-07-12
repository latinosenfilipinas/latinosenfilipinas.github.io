import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import { getTour, tours } from "@/data/tours";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

type TourPageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return tours.map((tour) => ({ slug: tour.slug }));
}

export async function generateMetadata({ params }: TourPageProps): Promise<Metadata> {
  const tour = getTour((await params).slug);
  return tour ? {
    title: tour.title,
    description: tour.description,
    alternates: { canonical: `/tours/${tour.slug}` },
    openGraph: {
      title: `${tour.title} | Tango Rides PH`,
      description: tour.description,
      url: `/tours/${tour.slug}`,
      images: [{ url: tour.image, alt: `${tour.title} with Tango Rides PH` }],
    },
  } : {};
}

export default async function TourPage({ params }: TourPageProps) {
  const tour = getTour((await params).slug);
  if (!tour) notFound();

  const currentIndex = tours.findIndex((item) => item.slug === tour.slug);
  const nextTour = tours[(currentIndex + 1) % tours.length];

  return (
    <main id="main-content" className="min-h-screen bg-[#f7f3ec]">
      <Navbar />

      <section className="px-6 pb-20 pt-32 sm:px-8 lg:pb-28 lg:pt-44">
        <div className="mx-auto grid max-w-[1200px] items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <Link href="/#tours" className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.18em] text-[#168fe3] transition hover:text-[#052b48]">
              ← All experiences
            </Link>
            <p className="mt-9 text-xs font-black uppercase tracking-[0.24em] text-[#e2a52a] sm:text-sm">{tour.label} · {tour.category}</p>
            <h1 className="mt-4 text-5xl font-black uppercase leading-[0.98] tracking-[-0.045em] text-[#052b48] sm:text-6xl lg:text-[68px]">{tour.title}</h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-[#4d6475]">{tour.description}</p>
            <div className="mt-9 grid grid-cols-3 border-y border-[#052b48]/15 py-5">
              <Metric label="Duration" value={tour.duration} />
              <Metric label="Level" value={tour.level} bordered />
              <Metric label="Group" value={tour.group} />
            </div>
            <Link href="/#contact" className="group mt-9 inline-flex min-h-14 min-w-[220px] items-center justify-between rounded-full bg-[#052b48] px-7 text-sm font-black uppercase tracking-[0.08em] text-white shadow-lg transition hover:-translate-y-1 hover:bg-[#168fe3]">
              Check availability<span aria-hidden="true" className="text-xl transition group-hover:translate-x-1">→</span>
            </Link>
          </div>

          <div className="relative aspect-[661/339] overflow-hidden rounded-[32px] bg-[#052b48] shadow-[0_30px_80px_rgba(5,43,72,0.2)]">
            <Image src={tour.image} alt={`${tour.title} experience with Tango Rides PH`} fill priority sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:px-8 lg:py-28">
        <div className="mx-auto grid max-w-[1100px] gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.24em] text-[#168fe3]">The experience</p>
            <h2 className="mt-4 text-4xl font-black uppercase leading-[1.02] tracking-[-0.04em] text-[#052b48] sm:text-5xl">See more.<span className="block">Feel deeper.</span></h2>
            <p className="mt-6 text-base leading-8 text-[#4d6475]">{tour.promise}</p>
          </div>
          <div>
            <h3 className="text-sm font-black uppercase tracking-[0.18em] text-[#052b48]">Experience highlights</h3>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {tour.highlights.map((highlight, index) => (
                <div key={highlight} className="rounded-2xl border border-[#052b48]/10 bg-[#f7f3ec] p-5">
                  <p className="text-xs font-black tracking-[0.18em] text-[#e2a52a]">0{index + 1}</p>
                  <p className="mt-2 font-extrabold text-[#052b48]">{highlight}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 rounded-[24px] bg-[#052b48] p-7 text-white">
              <p className="text-xs font-black uppercase tracking-[0.2em] text-[#f2b544]">Ideal for</p>
              <p className="mt-3 text-base leading-7 text-white/75">{tour.idealFor}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f7f3ec] px-6 py-20 sm:px-8 lg:py-24">
        <div className="mx-auto flex max-w-[1100px] flex-col justify-between gap-8 rounded-[32px] bg-[#052b48] p-8 text-white sm:p-12 lg:flex-row lg:items-center">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.22em] text-[#f2b544]">Continue exploring</p>
            <h2 className="mt-3 text-3xl font-black uppercase tracking-[-0.03em] sm:text-4xl">Next: {nextTour.title}</h2>
          </div>
          <Link href={`/tours/${nextTour.slug}`} className="group inline-flex min-h-14 min-w-[190px] items-center justify-between rounded-full border border-white/30 px-7 text-sm font-black uppercase tracking-[0.08em] transition hover:bg-white hover:text-[#052b48]">
            View next ride<span aria-hidden="true" className="text-xl transition group-hover:translate-x-1">→</span>
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}

function Metric({ label, value, bordered = false }: { label: string; value: string; bordered?: boolean }) {
  return (
    <div className={`text-center ${bordered ? "border-x border-[#052b48]/15" : ""}`}>
      <p className="text-[11px] font-black uppercase tracking-[0.14em] text-[#8293a0]">{label}</p>
      <p className="mt-1 text-sm font-extrabold text-[#052b48]">{value}</p>
    </div>
  );
}
