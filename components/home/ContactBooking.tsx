"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";

const WHATSAPP_NUMBER = "639760983270";
const CONTACT_EMAIL = "ragofe2@gmail.com";

const experiences = [
  "Manila Signature Ride",
  "Makati & BGC Ride",
  "Tagaytay Escape",
  "Beyond Manila",
  "Private or custom experience",
];

export default function ContactBooking() {
  const [isOpeningWhatsApp, setIsOpeningWhatsApp] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "");
    const email = String(form.get("email") ?? "");
    const phone = String(form.get("phone") ?? "Not provided");
    const experience = String(form.get("experience") ?? "");
    const date = String(form.get("date") ?? "");
    const riders = String(form.get("riders") ?? "");
    const message = String(form.get("message") ?? "No additional message");

    const whatsappMessage = [
      "Hello Tango Rides PH! I'd like to check availability.",
      "",
      `Name: ${name}`,
      `Email: ${email}`,
      `WhatsApp / phone: ${phone}`,
      `Experience: ${experience}`,
      `Preferred date: ${date}`,
      `Riders: ${riders}`,
      `Message: ${message}`,
      "",
      "Sent from tangorides.ph website enquiry form.",
    ].join("\n");

    setIsOpeningWhatsApp(true);
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`,
      "_blank",
      "noopener,noreferrer",
    );
  }

  const fieldClass =
    "mt-2 min-h-14 w-full rounded-2xl border border-[#052b48]/15 bg-white px-4 text-base text-[#052b48] outline-none transition placeholder:text-[#8293a0] focus:border-[#168fe3] focus:ring-4 focus:ring-[#168fe3]/10";

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#052b48] px-6 py-20 sm:px-8 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="absolute -left-52 top-0 h-[520px] w-[520px] rounded-full bg-[#168fe3]/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-60 right-0 h-[520px] w-[520px] rounded-full bg-[#f2b544]/10 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-[1180px] gap-12 lg:grid-cols-[0.72fr_1fr] lg:gap-16">
        <div className="text-white lg:pt-8">
          <p className="text-xs font-black uppercase tracking-[0.25em] text-[#f2b544] sm:text-sm">
            Plan your ride
          </p>
          <h2 className="mt-5 text-4xl font-black uppercase leading-[1.02] tracking-[-0.04em] sm:text-5xl lg:text-[58px]">
            Your Philippines
            <span className="block text-[#77c6f5]">adventure starts here.</span>
          </h2>
          <p className="mt-7 max-w-xl text-base leading-8 text-white/70 sm:text-lg">
            Tell us what you&apos;d like to experience. Your enquiry will open in
            WhatsApp with all the details ready to send directly to Ramiro.
          </p>

          <div className="mt-10 space-y-5 border-t border-white/15 pt-8">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.18em] text-white/65">
                WhatsApp
              </p>
              <Link
                href="https://wa.me/639760983270"
                target="_blank"
                rel="noreferrer"
                className="mt-1 inline-flex text-lg font-extrabold text-white transition hover:text-[#f2b544]"
              >
                +63 976 098 3270
              </Link>
            </div>
            <div>
              <p className="text-xs font-black uppercase tracking-[0.18em] text-white/65">
                Email
              </p>
              <Link
                href={`mailto:${CONTACT_EMAIL}`}
                className="mt-1 inline-flex text-lg font-extrabold text-white transition hover:text-[#f2b544]"
              >
                {CONTACT_EMAIL}
              </Link>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-[32px] bg-[#f7f3ec] p-6 shadow-[0_30px_80px_rgba(0,0,0,0.25)] sm:p-9"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="text-sm font-extrabold text-[#052b48]">
              Your name
              <input
                name="name"
                type="text"
                autoComplete="name"
                required
                placeholder="Name and surname"
                className={fieldClass}
              />
            </label>

            <label className="text-sm font-extrabold text-[#052b48]">
              Email address
              <input
                name="email"
                type="email"
                autoComplete="email"
                required
                placeholder="you@example.com"
                className={fieldClass}
              />
            </label>

            <label className="text-sm font-extrabold text-[#052b48]">
              WhatsApp or phone
              <input
                name="phone"
                type="tel"
                autoComplete="tel"
                placeholder="Include country code"
                className={fieldClass}
              />
            </label>

            <label className="text-sm font-extrabold text-[#052b48]">
              Preferred experience
              <select name="experience" required defaultValue="" className={fieldClass}>
                <option value="" disabled>
                  Choose an experience
                </option>
                {experiences.map((experience) => (
                  <option key={experience} value={experience}>
                    {experience}
                  </option>
                ))}
              </select>
            </label>

            <label className="text-sm font-extrabold text-[#052b48]">
              Preferred date
              <input name="date" type="date" required className={fieldClass} />
            </label>

            <label className="text-sm font-extrabold text-[#052b48]">
              Number of riders
              <select name="riders" required defaultValue="2" className={fieldClass}>
                {[1, 2, 3, 4, 5, 6].map((riders) => (
                  <option key={riders} value={riders}>
                    {riders} {riders === 1 ? "rider" : "riders"}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label className="mt-5 block text-sm font-extrabold text-[#052b48]">
            Anything we should know?
            <textarea
              name="message"
              rows={4}
              placeholder="Tell us about your cycling experience, interests, or questions."
              className={`${fieldClass} resize-y py-4`}
            />
          </label>

          <label className="mt-5 flex cursor-pointer items-start gap-3 text-sm leading-6 text-[#4d6475]">
            <input
              type="checkbox"
              required
              className="mt-1 h-4 w-4 accent-[#052b48]"
            />
            I agree to share these details with Tango Rides PH through WhatsApp
            so they can respond to my enquiry.
          </label>

          <button
            type="submit"
            className="mt-7 flex min-h-14 w-full items-center justify-between rounded-full bg-[#052b48] px-7 text-sm font-black uppercase tracking-[0.08em] text-white shadow-lg transition hover:-translate-y-1 hover:bg-[#168fe3]"
          >
            {isOpeningWhatsApp ? "Open WhatsApp again" : "Continue to WhatsApp"}
            <span aria-hidden="true" className="text-xl">
              →
            </span>
          </button>

          <p className="mt-4 text-center text-xs leading-5 text-[#6f8290]">
            No payment is taken here. Your ride is confirmed personally after
            availability and details are agreed.
          </p>
        </form>
      </div>
    </section>
  );
}
