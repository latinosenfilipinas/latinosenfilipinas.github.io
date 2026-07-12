import Image from "next/image";
import Link from "next/link";

const exploreLinks = [
  { label: "Experiences", href: "/#tours" },
  { label: "Ride collection", href: "/ride-collection" },
  { label: "Our story", href: "/#about" },
  { label: "Meet your guide", href: "/#guide" },
  { label: "Gallery", href: "/#gallery" },
  { label: "Guest stories", href: "/#reviews" },
  { label: "FAQ", href: "/#faq" },
];

const experienceLinks = [
  "Manila Signature Ride",
  "Makati & BGC Ride",
  "Tagaytay Escape",
  "Beyond Manila",
];

export default function Footer() {
  return (
    <footer className="bg-[#031d31] px-6 pb-8 pt-16 text-white sm:px-8 lg:pt-20">
      <div className="mx-auto max-w-[1200px]">
        <div className="flex flex-col justify-between gap-8 border-b border-white/15 pb-12 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.25em] text-[#f2b544] sm:text-sm">
              Ready when you are
            </p>
            <h2 className="mt-4 max-w-3xl text-4xl font-black uppercase leading-[1.02] tracking-[-0.04em] sm:text-5xl lg:text-[58px]">
              Let&apos;s discover the Philippines
              <span className="block text-[#77c6f5]">on two wheels.</span>
            </h2>
          </div>

          <Link
            href="/#contact"
            className="group inline-flex min-h-14 w-fit min-w-[210px] items-center justify-between rounded-full bg-[#f2b544] px-7 text-sm font-black uppercase tracking-[0.08em] text-[#052b48] shadow-lg transition hover:-translate-y-1 hover:bg-[#ffd064]"
          >
            Book a tour
            <span aria-hidden="true" className="text-xl transition group-hover:translate-x-1">
              →
            </span>
          </Link>
        </div>

        <div className="grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-[1.25fr_0.7fr_1fr_0.9fr] lg:gap-10">
          <div>
            <Link
              href="/"
              aria-label="Tango Rides PH home"
              className="relative block h-[72px] w-[250px]"
            >
              <Image
                src="/logo/tango-rides-ph-header-v4.png"
                alt="Tango Rides PH"
                fill
                sizes="250px"
                unoptimized
                className="object-contain object-left brightness-0 invert"
              />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-7 text-white/60">
              Premium small-group bicycle experiences through Manila and
              beyond. Authentic places, local stories, unforgettable rides.
            </p>
            <p className="mt-5 text-xs font-black uppercase tracking-[0.2em] text-[#f2b544]">
              Argentina × Philippines
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-white/65">
              Explore
            </h3>
            <ul className="mt-5 space-y-3">
              {exploreLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm font-bold text-white/75 transition hover:text-[#f2b544]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-white/65">
              Signature experiences
            </h3>
            <ul className="mt-5 space-y-3">
              {experienceLinks.map((experience) => (
                <li key={experience}>
                  <Link
                    href="/#tours"
                    className="text-sm font-bold text-white/75 transition hover:text-[#f2b544]"
                  >
                    {experience}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-white/65">
              Contact
            </h3>
            <div className="mt-5 space-y-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-white/65">
                  WhatsApp
                </p>
                <Link
                  href="https://wa.me/639760983270"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-1 inline-flex text-sm font-extrabold text-white/80 transition hover:text-[#f2b544]"
                >
                  +63 976 098 3270
                </Link>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-white/65">
                  Email
                </p>
                <Link
                  href="mailto:ragofe2@gmail.com"
                  className="mt-1 inline-flex break-all text-sm font-extrabold text-white/80 transition hover:text-[#f2b544]"
                >
                  ragofe2@gmail.com
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-white/15 pt-7 text-xs text-white/65 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Tango Rides PH. All rights reserved.</p>
          <p>Made for meaningful journeys in the Philippines.</p>
        </div>
      </div>
    </footer>
  );
}
