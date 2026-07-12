const questions = [
  {
    question: "Is Tango Rides PH a bicycle rental company?",
    answer:
      "No. Tango Rides PH creates guided, small-group bicycle experiences. The bicycle is part of the journey; the real focus is the place, its stories, and the connection you make along the way.",
  },
  {
    question: "Do I need to be an experienced cyclist?",
    answer:
      "Not for every ride. Our experiences range from easy city routes to more demanding countryside rides. Each tour clearly shows its expected duration and difficulty so you can choose comfortably.",
  },
  {
    question: "How large are the groups?",
    answer:
      "Groups are intentionally kept small, with a maximum of six riders. This gives everyone more attention, flexibility, and time to enjoy the route.",
  },
  {
    question: "Where do the rides take place?",
    answer:
      "Our current collection covers historic Manila, Makati and BGC, Tagaytay, and selected routes beyond Manila. Each experience reveals a different side of the Philippines.",
  },
  {
    question: "Are assisted bicycles available?",
    answer:
      "Our ride collection includes electric options for guests who may prefer additional assistance. Tell us about your comfort level when enquiring and we will recommend the best available setup.",
  },
  {
    question: "How do I reserve a ride?",
    answer:
      "Choose the experience that interests you and use Book a Tour to send your preferred date and group size. We will personally confirm availability and the remaining details before your ride.",
  },
];

export default function Faq() {
  return (
    <section id="faq" className="bg-[#f7f3ec] px-6 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto grid max-w-[1100px] gap-12 lg:grid-cols-[0.68fr_1fr] lg:gap-20">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.25em] text-[#168fe3] sm:text-sm">
            Good to know
          </p>
          <h2 className="mt-4 text-4xl font-black uppercase leading-[1.02] tracking-[-0.04em] text-[#052b48] sm:text-5xl">
            Questions before
            <span className="block">the first pedal.</span>
          </h2>
          <p className="mt-6 text-base leading-7 text-[#4d6475]">
            The essentials about our experiences, routes, and small-group
            approach.
          </p>
        </div>

        <div className="divide-y divide-[#052b48]/15 border-y border-[#052b48]/15">
          {questions.map((item) => (
            <details key={item.question} className="group py-1">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-left text-lg font-black text-[#052b48] marker:hidden">
                {item.question}
                <span
                  aria-hidden="true"
                  className="relative h-8 w-8 shrink-0 rounded-full border border-[#052b48]/20 transition group-open:rotate-45 group-open:bg-[#052b48] group-open:text-white"
                >
                  <span className="absolute left-1/2 top-1/2 h-0.5 w-3 -translate-x-1/2 -translate-y-1/2 bg-current" />
                  <span className="absolute left-1/2 top-1/2 h-3 w-0.5 -translate-x-1/2 -translate-y-1/2 bg-current" />
                </span>
              </summary>
              <p className="max-w-2xl pb-7 pr-12 text-base leading-7 text-[#4d6475]">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
