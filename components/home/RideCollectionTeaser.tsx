import { fleet } from "@/data/fleet";
import Image from "next/image";
import Link from "next/link";

export default function RideCollectionTeaser() {
  return (
    <section className="bg-[#f7f3ec] px-6 pb-20 sm:px-8 lg:pb-28">
      <div className="mx-auto grid max-w-[1200px] items-center gap-12 overflow-hidden rounded-[36px] bg-[#052b48] p-7 text-white shadow-[0_24px_70px_rgba(5,43,72,0.18)] sm:p-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14 lg:p-14">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.25em] text-[#f2b544] sm:text-sm">
            Ride Collection
          </p>
          <h2 className="mt-4 text-4xl font-black uppercase leading-[1.02] tracking-[-0.04em] sm:text-5xl">
            Different rides.
            <span className="block text-[#77c6f5]">One unforgettable journey.</span>
          </h2>
          <p className="mt-6 max-w-xl text-base leading-8 text-white/70">
            Every bicycle has a purpose. We match the route, the rider, and the
            experience — because the right equipment should make the journey
            feel natural.
          </p>
          <Link
            href="/ride-collection"
            className="group mt-8 inline-flex min-h-14 min-w-[220px] items-center justify-between rounded-full bg-[#f2b544] px-7 text-sm font-black uppercase tracking-[0.08em] text-[#052b48] transition hover:-translate-y-1 hover:bg-[#ffd064]"
          >
            Explore the collection
            <span aria-hidden="true" className="text-xl transition group-hover:translate-x-1">→</span>
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          {fleet.map((bike) => (
            <div key={bike.slug} className="relative aspect-[768/457] overflow-hidden rounded-2xl bg-[#031d31]">
              <Image src={bike.image} alt={bike.name} fill sizes="(min-width: 1024px) 28vw, 50vw" className="object-cover transition duration-700 hover:scale-105" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
