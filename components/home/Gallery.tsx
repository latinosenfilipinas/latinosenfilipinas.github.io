import Image from "next/image";

const galleryItems = [
  {
    src: "/images/hero.png",
    alt: "Tango Rides PH cyclists riding beside Manila Bay",
    title: "Manila Bay",
    eyebrow: "Ride together",
    className: "md:col-span-7 md:row-span-2",
    showCaption: true,
  },
  {
    src: "/images/tours/manila-signature-ride.webp",
    alt: "Cyclist exploring the historic streets of Intramuros",
    title: "Intramuros",
    eyebrow: "History in motion",
    className: "md:col-span-5",
    showCaption: false,
  },
  {
    src: "/images/tours/makati-bgc-ride.webp",
    alt: "Small group cycling through the modern streets of BGC",
    title: "Makati & BGC",
    eyebrow: "Urban energy",
    className: "md:col-span-5",
    showCaption: false,
  },
  {
    src: "/images/tours/tagaytay-escape.webp",
    alt: "Cyclists descending a scenic road overlooking Taal",
    title: "Tagaytay",
    eyebrow: "Volcano views",
    className: "md:col-span-6",
    showCaption: false,
  },
  {
    src: "/images/tours/beyond-manila.webp",
    alt: "Cyclists discovering countryside roads beyond Manila",
    title: "Beyond Manila",
    eyebrow: "Open roads",
    className: "md:col-span-6",
    showCaption: false,
  },
];

export default function Gallery() {
  return (
    <section id="gallery" className="bg-[#f7f3ec] px-6 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-[1200px]">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.25em] text-[#168fe3] sm:text-sm">
              Moments from the road
            </p>
            <h2 className="mt-4 max-w-3xl text-4xl font-black uppercase leading-[1.02] tracking-[-0.04em] text-[#052b48] sm:text-5xl lg:text-[58px]">
              This is what adventure
              <span className="block">looks like.</span>
            </h2>
          </div>

          <p className="max-w-md text-base leading-7 text-[#4d6475] lg:text-right">
            City streets, tropical landscapes, and the moments between them —
            experienced at the perfect pace.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-12 md:auto-rows-[300px]">
          {galleryItems.map((item) => (
            <figure
              key={item.title}
              className={`group relative min-h-[280px] overflow-hidden rounded-[26px] bg-[#052b48] shadow-[0_18px_45px_rgba(5,43,72,0.12)] md:min-h-0 ${item.className}`}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(min-width: 768px) 60vw, 100vw"
                loading={item.showCaption ? "eager" : undefined}
                className="object-cover transition duration-700 group-hover:scale-105"
              />
              {item.showCaption ? (
                <div className="absolute inset-0 bg-gradient-to-t from-[#031d31]/80 via-transparent to-transparent" />
              ) : null}
              {item.showCaption ? (
                <figcaption className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <p className="text-xs font-black uppercase tracking-[0.2em] text-[#f2b544]">
                    {item.eyebrow}
                  </p>
                  <p className="mt-2 text-2xl font-black uppercase tracking-[-0.02em]">
                    {item.title}
                  </p>
                </figcaption>
              ) : null}
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
