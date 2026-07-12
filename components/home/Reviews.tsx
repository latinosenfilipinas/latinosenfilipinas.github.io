export default function Reviews() {
  return (
    <section id="reviews" className="bg-white px-6 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-[1100px]">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-black uppercase tracking-[0.25em] text-[#168fe3] sm:text-sm">
            Guest stories
          </p>
          <h2 className="mt-4 text-4xl font-black uppercase leading-[1.02] tracking-[-0.04em] text-[#052b48] sm:text-5xl">
            The first stories are
            <span className="block">about to begin.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-[#4d6475] sm:text-lg">
            Tango Rides PH is preparing its first official experiences. Verified
            rider reviews will live here after launch — in their own words,
            without invented testimonials.
          </p>
        </div>

        <div className="relative mx-auto mt-12 max-w-4xl overflow-hidden rounded-[32px] bg-[#f7f3ec] px-7 py-12 text-center shadow-[0_18px_50px_rgba(5,43,72,0.08)] sm:px-12 sm:py-16">
          <span aria-hidden="true" className="text-5xl text-[#f2b544]">
            ☆ ☆ ☆ ☆ ☆
          </span>
          <blockquote className="mx-auto mt-6 max-w-2xl text-2xl font-bold leading-10 text-[#052b48] sm:text-3xl">
            “Every unforgettable ride starts with someone willing to take the
            first turn.”
          </blockquote>
          <p className="mt-6 text-xs font-black uppercase tracking-[0.2em] text-[#168fe3]">
            Launch chapter · Coming soon
          </p>
        </div>
      </div>
    </section>
  );
}
