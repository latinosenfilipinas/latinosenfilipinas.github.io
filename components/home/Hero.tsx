import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section
      id="book"
      className="relative flex min-h-[740px] items-center overflow-hidden bg-[#eaf3f7] pt-24 lg:min-h-[780px] lg:pt-28"
    >
      <Image
        src="/images/hero.png"
        alt=""
        fill
        priority
        fetchPriority="high"
        sizes="100vw"
        className="object-cover object-[66%_center] sm:object-[62%_center] lg:object-center"
      />

      <div className="absolute inset-0 bg-gradient-to-r from-white via-white/85 to-white/5 sm:via-white/65 lg:from-white/95 lg:via-white/45 lg:to-transparent" />
      <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-white/55 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#f7f3ec]/55 to-transparent" />

      <div className="relative mx-auto w-full max-w-[1440px] px-6 pb-28 pt-16 sm:px-8 lg:px-12 lg:pb-32">
        <div className="max-w-[700px]">
          <p className="mb-4 text-xs font-black uppercase tracking-[0.26em] text-[#168fe3] sm:text-sm">
            Premium bicycle experiences
          </p>

          <h1 className="text-[42px] font-black uppercase leading-[1.02] tracking-[-0.035em] text-[#052b48] sm:text-[52px] lg:text-[56px]">
            Discover the Philippines
            <span className="block">on two wheels</span>
          </h1>

          <p className="mt-7 max-w-[560px] text-base font-medium leading-7 text-[#213d51] sm:text-lg sm:leading-8">
            Premium bicycle tours. Authentic local experiences. Explore more.
            Connect deeper. Ride free.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href="#contact"
              className="group inline-flex min-h-14 items-center justify-between rounded-full bg-[#052b48] px-7 text-sm font-extrabold uppercase tracking-wide text-white shadow-[0_14px_35px_rgba(5,43,72,0.22)] transition duration-300 hover:-translate-y-1 hover:bg-[#168fe3] sm:min-w-[200px]"
            >
              Book a Tour
              <span aria-hidden="true" className="text-xl transition group-hover:translate-x-1">
                →
              </span>
            </Link>

            <Link
              href="#tours"
              className="group inline-flex min-h-14 items-center justify-between rounded-full border-2 border-[#052b48] bg-white/30 px-7 text-sm font-extrabold uppercase tracking-wide text-[#052b48] backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:bg-white sm:min-w-[200px]"
            >
              Our Tours
              <span aria-hidden="true" className="text-xl transition group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
