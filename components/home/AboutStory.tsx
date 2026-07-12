import Image from "next/image";
import Link from "next/link";

export default function AboutStory() {
  return (
    <section id="about" className="bg-[#f7f3ec] px-6 py-20 sm:px-8 lg:py-24">
      <div className="mx-auto grid max-w-[1200px] items-center gap-8 lg:grid-cols-[1.08fr_1.02fr_0.68fr] lg:gap-10">
        <div className="relative aspect-[497/265] overflow-hidden rounded-[28px] shadow-[0_18px_50px_rgba(5,43,72,0.12)]">
          <Image
            src="/images/about/philippines-story.webp"
            alt="Cyclists discovering a tropical island landscape in the Philippines"
            fill
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="object-cover transition duration-700 hover:scale-[1.025]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#052b48]/20 via-transparent to-transparent" />
        </div>

        <div className="flex flex-col justify-center py-4">
          <p className="text-xs font-black uppercase tracking-[0.22em] text-[#168fe3] sm:text-sm">
            Authentic. Local. Unforgettable.
          </p>

          <h2 className="mt-4 text-[34px] font-black uppercase leading-[1.04] tracking-[-0.035em] text-[#052b48] sm:text-[40px] lg:text-[32px] xl:text-[34px]">
            More than a tour,
            <span className="block">it&apos;s a connection.</span>
          </h2>

          <p className="mt-6 text-base leading-7 text-[#4d6475]">
            Founded by an Argentinian who fell in love with the Philippines,
            Tango Rides PH shares the beauty, culture, and adventure of this
            incredible country through unforgettable bicycle experiences.
          </p>

          <Link
            href="#contact"
            className="group mt-8 inline-flex w-fit items-center gap-5 border-b-2 border-[#168fe3] pb-1 text-sm font-black uppercase tracking-[0.08em] text-[#168fe3] transition hover:border-[#052b48] hover:text-[#052b48]"
          >
            Learn our story
            <span aria-hidden="true" className="text-xl transition group-hover:translate-x-1">
              →
            </span>
          </Link>
        </div>

        <blockquote className="relative flex min-h-[270px] flex-col items-center justify-center overflow-hidden rounded-[28px] border border-white/70 bg-[#f0ece5] px-7 py-9 text-center shadow-[0_18px_50px_rgba(5,43,72,0.07)]">
          <span
            aria-hidden="true"
            className="absolute -left-3 top-5 text-[150px] font-black leading-none text-[#e4dcca]"
          >
            “
          </span>

          <p className="relative text-lg font-medium leading-8 text-[#052b48]">
            “The best way to explore a place is to feel it, not just see it.”
          </p>

          <p className="relative mt-8 text-4xl italic text-[#052b48]">
            Vamos!
          </p>
          <footer className="relative mt-2 text-sm font-semibold text-[#4d6475]">
            — Founder
          </footer>
        </blockquote>
      </div>
    </section>
  );
}
