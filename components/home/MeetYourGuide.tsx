import Image from "next/image";
import Link from "next/link";

const guideValues = [
  {
    number: "01",
    title: "Founder-led rides",
    description: "A personal welcome and a ride shaped with genuine care.",
  },
  {
    number: "02",
    title: "Small groups",
    description: "More conversation, more flexibility, and time to truly connect.",
  },
  {
    number: "03",
    title: "Local perspective",
    description: "Stories, places, and everyday details beyond the usual itinerary.",
  },
];

export default function MeetYourGuide() {
  return (
    <section
      id="guide"
      className="relative overflow-hidden bg-[#052b48] px-6 py-20 text-white sm:px-8 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="absolute -right-32 -top-36 h-[520px] w-[520px] rounded-full bg-[#168fe3]/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-48 left-1/4 h-[420px] w-[420px] rounded-full bg-[#f2b544]/10 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-[1200px] items-center gap-12 lg:grid-cols-[1fr_0.88fr] lg:gap-20">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.25em] text-[#f2b544] sm:text-sm">
            Meet your guide
          </p>

          <h2 className="mt-5 max-w-[720px] text-4xl font-black uppercase leading-[1.02] tracking-[-0.04em] sm:text-5xl lg:text-[58px]">
            From Argentina to the Philippines,
            <span className="block text-[#77c6f5]">one ride at a time.</span>
          </h2>

          <div className="mt-8 max-w-2xl space-y-5 text-base leading-8 text-white/75 sm:text-lg">
            <p>
              Hi, I&apos;m Ramiro — founder of Tango Rides PH and an Argentinian
              who fell in love with the energy, warmth, and beauty of the
              Philippines.
            </p>
            <p>
              I created Tango Rides PH to share this country in the most human
              way I know: moving slowly, meeting people, and experiencing each
              place from the saddle instead of through a window.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-3">
            {guideValues.map((value) => (
              <article
                key={value.number}
                className="border-t border-white/20 pt-5"
              >
                <p className="text-xs font-black tracking-[0.2em] text-[#f2b544]">
                  {value.number}
                </p>
                <h3 className="mt-3 text-sm font-black uppercase tracking-wide text-white">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-white/65">
                  {value.description}
                </p>
              </article>
            ))}
          </div>

          <Link
            href="#contact"
            className="group mt-10 inline-flex min-h-14 items-center gap-8 rounded-full bg-[#f2b544] px-7 text-sm font-black uppercase tracking-[0.08em] text-[#052b48] shadow-[0_16px_40px_rgba(0,0,0,0.18)] transition hover:-translate-y-1 hover:bg-[#ffd064]"
          >
            Ride with Ramiro
            <span aria-hidden="true" className="text-xl transition group-hover:translate-x-1">
              →
            </span>
          </Link>
        </div>

        <div className="relative mx-auto w-full max-w-[470px] lg:ml-auto">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[32px] border border-white/15 bg-[#0a3a5d] shadow-[0_30px_80px_rgba(0,0,0,0.3)]">
            <Image
              src="/images/hero.png"
              alt="Tango Rides PH guide cycling along Manila Bay"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover object-[70%_center]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#031d31]/90 via-transparent to-transparent" />

            <div className="absolute inset-x-0 bottom-0 p-7 sm:p-9">
              <p className="text-xs font-black uppercase tracking-[0.22em] text-[#f2b544]">
                Founder &amp; Lead Guide
              </p>
              <p className="mt-2 text-3xl font-black uppercase tracking-[-0.03em] text-white">
                Ramiro
              </p>
              <p className="mt-2 text-sm leading-6 text-white/70">
                Argentina → Philippines
              </p>
            </div>
          </div>

          <div className="absolute -bottom-5 -left-5 rounded-2xl border border-white/15 bg-white/10 px-5 py-4 backdrop-blur-xl sm:-left-8">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/60">
              Philosophy
            </p>
            <p className="mt-1 text-sm font-extrabold text-white">
              Feel the place. Don&apos;t just see it.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
