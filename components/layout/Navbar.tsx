"use client";

import { manrope } from "@/app/fonts";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const navigation = [
  { label: "TOURS", href: "/#tours" },
  { label: "RIDE COLLECTION", href: "/ride-collection" },
  { label: "ABOUT US", href: "/#about" },
  { label: "GALLERY", href: "/#gallery" },
  { label: "FAQ", href: "/#faq" },
  { label: "CONTACT", href: "/#contact" },
];

export default function Navbar({ initialTheme = "light" }: { initialTheme?: "light" | "dark" }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const useDarkTheme = initialTheme === "dark" || isScrolled || isMenuOpen;

  useEffect(() => {
    const updateHeader = () => setIsScrolled(window.scrollY > 32);

    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    return () => window.removeEventListener("scroll", updateHeader);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isMenuOpen]);

  return (
    <header
      className={`${manrope.className} fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        isScrolled || isMenuOpen
          ? "border-b border-white/10 bg-[#052b48]/82 shadow-[0_12px_40px_rgba(1,26,44,0.18)] backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <nav
        aria-label="Primary navigation"
        className={`mx-auto flex max-w-[1320px] items-center justify-between px-6 transition-all duration-300 sm:px-8 lg:px-8 ${
          isScrolled || isMenuOpen
            ? "h-16 sm:h-[72px] lg:h-20"
            : "h-20 sm:h-24 lg:h-28 xl:h-32"
        }`}
      >
        <Link
          href="/"
          aria-label="Tango Rides PH home"
          className={`relative shrink-0 overflow-hidden transition-all duration-300 ${
            isScrolled || isMenuOpen
              ? "h-[44px] w-[154px] sm:h-[50px] sm:w-[174px] lg:h-[58px] lg:w-[200px]"
              : "h-[54px] w-[188px] sm:h-[66px] sm:w-[228px] lg:h-[82px] lg:w-[282px] xl:h-[94px] xl:w-[320px]"
          }`}
          onClick={() => setIsMenuOpen(false)}
        >
          <Image
            src="/logo/tango-rides-ph-header-v4.png"
            alt="Tango Rides PH"
            fill
            sizes="(min-width: 1280px) 320px, (min-width: 1024px) 282px, (min-width: 640px) 228px, 188px"
            priority
            unoptimized
            className={`object-contain object-left transition duration-300 ${
              useDarkTheme ? "brightness-0 invert" : ""
            }`}
          />
        </Link>

        <div className="hidden items-center gap-1.5 xl:flex">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`rounded-full border border-transparent px-3.5 py-2.5 text-[12px] font-bold tracking-[0.055em] transition-all duration-300 ${
                useDarkTheme
                  ? "text-white/90 hover:border-white/15 hover:bg-white/10 hover:text-white hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_8px_24px_rgba(0,0,0,0.08)] hover:backdrop-blur-md"
                  : "text-[#052b48] hover:border-white/70 hover:bg-white/45 hover:text-[#052b48] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_8px_28px_rgba(5,43,72,0.08)] hover:backdrop-blur-md"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/#contact"
            className={`hidden rounded-full px-6 py-3.5 text-xs font-bold tracking-[0.035em] shadow-lg transition hover:-translate-y-0.5 sm:inline-flex lg:px-7 lg:text-sm ${
              useDarkTheme
                ? "bg-[#f2b544] text-[#052b48] hover:bg-[#ffd064]"
                : "bg-[#052b48] text-white hover:bg-[#168fe3]"
            }`}
          >
            BOOK A TOUR
          </Link>

          <span
            aria-label="Language: English"
            className={`hidden text-sm font-bold tracking-[0.06em] transition-colors lg:block ${
              useDarkTheme ? "text-white" : "text-[#052b48]"
            }`}
          >
            EN
          </span>

          <button
            type="button"
            aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsMenuOpen((open) => !open)}
            className={`flex h-11 w-11 items-center justify-center rounded-full border backdrop-blur transition xl:hidden ${
              useDarkTheme
                ? "border-white/25 bg-white/10 text-white hover:bg-white/15"
                : "border-[#052b48]/20 bg-white/80 text-[#052b48] hover:border-[#168fe3]"
            }`}
          >
            <span className="sr-only">Navigation menu</span>
            <span className="relative block h-4 w-5" aria-hidden="true">
              <span
                className={`absolute left-0 top-0 h-0.5 w-5 bg-current transition ${
                  isMenuOpen ? "translate-y-[7px] rotate-45" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-[7px] h-0.5 w-5 bg-current transition ${
                  isMenuOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-[14px] h-0.5 w-5 bg-current transition ${
                  isMenuOpen ? "-translate-y-[7px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </nav>

      {isMenuOpen && (
        <div id="mobile-navigation" className="border-t border-white/10 xl:hidden">
          <div className="mx-auto grid max-w-[1440px] gap-1 px-5 py-5 sm:px-8">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                className="rounded-xl px-4 py-3 text-sm font-bold tracking-[0.045em] text-white/90 transition hover:bg-white/10 hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
