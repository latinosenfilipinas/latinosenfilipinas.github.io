import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import { fleet } from "@/data/fleet";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Ride Collection",
  description:
    "Meet the carefully selected bicycles and support vehicles behind every Tango Rides PH experience.",
  alternates: { canonical: "/ride-collection" },
  openGraph: {
    title: "Ride Collection | Tango Rides PH",
    description: "Meet the carefully selected bicycles and support vehicles behind every Tango Rides PH experience.",
    url: "/ride-collection",
    images: [{ url: "/images/fleet/mountain-peak-falcon.webp", alt: "Tango Rides PH Mountain Peak Falcon gravel bike" }],
  },
};

export default function RideCollectionPage() {
  return (
    <main id="main-content" className="min-h-screen bg-[#f7f3ec]">
      <Navbar initialTheme="dark" />

      <section className="relative overflow-hidden bg-[#031d31] px-6 pb-20 pt-40 text-white sm:px-8 sm:pb-24 sm:pt-48 lg:pb-28 lg:pt-52">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(22,143,227,0.25),transparent_35%),radial-gradient(circle_at_15%_90%,rgba(242,181,68,0.12),transparent_30%)]" />
        <div className="relative mx-auto max-w-[1200px]">
          <p className="text-xs font-black uppercase tracking-[0.28em] text-[#f2b544] sm:text-sm">
            Ride Collection
          </p>
          <div className="mt-5 grid gap-8 lg:grid-cols-[1.1fr_0.7fr] lg:items-end">
            <h1 className="max-w-4xl text-5xl font-black uppercase leading-[0.94] tracking-[-0.05em] sm:text-6xl lg:text-[82px]">
              The tools behind
              <span className="block text-[#77c6f5]">the experience.</span>
            </h1>
            <p className="max-w-xl text-base leading-8 text-white/65 lg:pb-2">
              This is not a catalogue of rentals. It is a considered collection,
              chosen to match different riders, routes, and moments of the journey.
            </p>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:px-8 lg:py-28">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-12 max-w-2xl lg:mb-16">
            <p className="text-xs font-black uppercase tracking-[0.25em] text-[#168fe3] sm:text-sm">
              Purposefully selected
            </p>
            <h2 className="mt-4 text-4xl font-black uppercase leading-none tracking-[-0.04em] text-[#052b48] sm:text-5xl">
              The right ride changes everything.
            </h2>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            {fleet.map((bike, index) => (
              <article key={bike.slug} className="overflow-hidden rounded-[30px] border border-[#052b48]/10 bg-white shadow-[0_20px_60px_rgba(5,43,72,0.08)]">
                <div className="relative aspect-[768/457] overflow-hidden bg-[#dce8ef]">
                  <Image src={bike.image} alt={bike.name} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover transition duration-700 hover:scale-[1.03]" priority={index < 2} />
                </div>
                <div className="p-7 sm:p-9">
                  <p className="text-xs font-black uppercase tracking-[0.2em] text-[#168fe3]">{bike.role}</p>
                  <h2 className="mt-3 text-3xl font-black uppercase tracking-[-0.035em] text-[#052b48] sm:text-4xl">{bike.name}</h2>
                  <p className="mt-5 text-base leading-7 text-[#052b48]/70">{bike.description}</p>
                  <div className="mt-7 border-t border-[#052b48]/10 pt-6">
                    <p className="text-[11px] font-black uppercase tracking-[0.2em] text-[#052b48]/65">Best suited for</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {bike.bestFor.map((item) => <span key={item} className="rounded-full bg-[#eef7fc] px-4 py-2 text-xs font-extrabold text-[#052b48]">{item}</span>)}
                    </div>
                    <p className="mt-5 text-sm leading-6 text-[#052b48]/55">{bike.note}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 pb-20 sm:px-8 lg:pb-28">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-8 rounded-[32px] bg-[#e8f4fb] p-8 sm:p-12 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.23em] text-[#168fe3]">Your ride, thoughtfully matched</p>
            <h2 className="mt-3 max-w-2xl text-3xl font-black uppercase leading-tight tracking-[-0.04em] text-[#052b48] sm:text-4xl">Tell us how you like to ride. We&apos;ll take care of the rest.</h2>
          </div>
          <Link href="/#contact" className="group inline-flex min-h-14 min-w-[210px] shrink-0 items-center justify-between rounded-full bg-[#052b48] px-7 text-sm font-black uppercase tracking-[0.08em] text-white transition hover:-translate-y-1 hover:bg-[#168fe3]">Plan my ride <span aria-hidden="true" className="text-xl transition group-hover:translate-x-1">→</span></Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
