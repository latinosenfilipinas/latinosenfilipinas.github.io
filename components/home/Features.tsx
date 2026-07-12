const features = [
  {
    icon: "🚲",
    title: "Premium Bikes",
    description: "High-quality bikes for a smooth and safe ride.",
  },
  {
    icon: "👥",
    title: "Small Groups",
    description: "Personalized tours with local insight.",
  },
  {
    icon: "📍",
    title: "Unique Routes",
    description: "Handpicked routes beyond the tourist spots.",
  },
  {
    icon: "🛡️",
    title: "Safety First",
    description: "Your safety is our top priority.",
  },
];

export default function Features() {
  return (
    <section
      id="experiences"
      className="relative z-20 mx-auto -mt-14 max-w-[1360px] px-5 sm:px-8"
    >
      <div className="grid overflow-hidden rounded-2xl bg-[#042f4f] shadow-[0_24px_60px_rgba(0,29,50,0.28)] sm:grid-cols-2 lg:grid-cols-4">
        {features.map((feature, index) => (
          <article
            key={feature.title}
            className={`flex min-h-32 items-center gap-5 px-7 py-6 ${
              index < features.length - 1
                ? "border-b border-white/15 sm:border-r lg:border-b-0"
                : ""
            }`}
          >
            <div className="text-4xl" aria-hidden="true">
              {feature.icon}
            </div>

            <div>
              <h2 className="text-base font-extrabold uppercase tracking-wide text-white">
                {feature.title}
              </h2>

              <p className="mt-2 text-sm leading-5 text-white/80">
                {feature.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}