import { tours } from "@/data/tours";
import Image from "next/image";
import Link from "next/link";

export default function FeaturedTours() {
  return (
    <section id="tours" className="bg-[#f7f3ec] px-6 py-24 sm:px-8 lg:py-32">
      <div className="mx-auto max-w-[1200px]">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-sm font-extrabold uppercase tracking-[0.3em] text-[#168fe3]">Signature Experiences</p>
          <h2 className="mt-4 text-4xl font-black tracking-tight text-[#062b48] sm:text-5xl lg:text-6xl">
            Four ways to experience<span className="block">the Philippines</span>
          </h2>
          <p className="mx-auto mt-5 max-w-3xl text-base leading-8 text-[#4d6475] sm:text-lg">
            From centuries-old landmarks and vibrant city streets to volcano views and hidden countryside roads, each ride reveals a different side of the Philippines.
          </p>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {tours.map((tour) => (
            <article key={tour.slug} className="group overflow-hidden rounded-[28px] bg-white shadow-[0_18px_60px_rgba(6,43,72,0.10)] transition duration-500 hover:-translate-y-2 hover:shadow-[0_26px_80px_rgba(6,43,72,0.18)]">
              <div className="relative aspect-[661/339] overflow-hidden bg-[#052b48]">
                <Image src={tour.image} alt={`${tour.title} bicycle tour in the Philippines`} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover transition duration-700 group-hover:scale-[1.025]" />
                <h3 className="sr-only">{tour.title}</h3>
              </div>
              <div className="p-7">
                <p className="min-h-[84px] text-[15px] leading-7 text-[#536979]">{tour.description}</p>
                <div className="mt-6 grid grid-cols-3 gap-3 border-y border-[#e5e7e8] py-5 text-center">
                  <TourStat label="Duration" value={tour.duration} />
                  <TourStat label="Level" value={tour.level} bordered />
                  <TourStat label="Group" value={tour.group} />
                </div>
                <Link href={`/tours/${tour.slug}`} className="mt-6 flex items-center justify-between rounded-full bg-[#062b48] px-6 py-4 text-sm font-extrabold uppercase tracking-[0.16em] text-white transition hover:bg-[#168fe3]">
                  View Experience<span aria-hidden="true" className="text-xl transition duration-300 group-hover:translate-x-1">→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function TourStat({ label, value, bordered = false }: { label: string; value: string; bordered?: boolean }) {
  return (
    <div className={bordered ? "border-x border-[#e5e7e8] px-2" : ""}>
      <p className="text-xs font-bold uppercase tracking-wider text-[#8293a0]">{label}</p>
      <p className="mt-1 text-sm font-extrabold text-[#062b48]">{value}</p>
    </div>
  );
}
