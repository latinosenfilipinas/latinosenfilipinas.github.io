export type Tour = {
  slug: string;
  title: string;
  label: string;
  category: string;
  description: string;
  duration: string;
  level: string;
  group: string;
  image: string;
  promise: string;
  highlights: string[];
  idealFor: string;
};

export const tours: Tour[] = [
  {
    slug: "manila-signature-ride",
    title: "Manila Signature Ride",
    label: "Signature",
    category: "City & Heritage",
    description: "Explore Intramuros, Rizal Park, Manila Bay and the Mall of Asia waterfront while discovering the city's history, culture and most iconic landmarks.",
    duration: "3–4 hours",
    level: "Easy",
    group: "Max. 6 riders",
    image: "/images/tours/manila-signature-ride.webp",
    promise: "A relaxed introduction to Manila where centuries of history meet the energy of the modern waterfront.",
    highlights: ["Intramuros", "Rizal Park", "Manila Bay", "Mall of Asia waterfront"],
    idealFor: "First-time visitors, curious locals, and riders who want culture, history, and city views at an approachable pace.",
  },
  {
    slug: "makati-bgc-ride",
    title: "Makati & BGC Ride",
    label: "Urban",
    category: "Modern Manila",
    description: "Experience the modern side of the Philippines through vibrant streets, green parks, skyline views, hidden cafés and contemporary city life.",
    duration: "3 hours",
    level: "Easy",
    group: "Max. 6 riders",
    image: "/images/tours/makati-bgc-ride.webp",
    promise: "A polished urban ride through two of Metro Manila's most dynamic districts, balancing architecture, green spaces, and everyday city culture.",
    highlights: ["Makati streets", "BGC skyline", "Green urban parks", "Local café culture"],
    idealFor: "Travelers who enjoy modern architecture, active city life, design, parks, and an easy social ride.",
  },
  {
    slug: "tagaytay-escape",
    title: "Tagaytay Escape",
    label: "Nature",
    category: "Volcano & Highlands",
    description: "Escape the city and enjoy fresh air, scenic roads, beautiful landscapes and unforgettable views of Taal Volcano.",
    duration: "Full day",
    level: "Moderate",
    group: "Max. 6 riders",
    image: "/images/tours/tagaytay-escape.webp",
    promise: "A refreshing highland experience shaped by open views, cooler air, and one of the Philippines' most memorable landscapes.",
    highlights: ["Taal Volcano views", "Scenic highland roads", "Fresh mountain air", "Countryside landscapes"],
    idealFor: "Riders ready for a longer, more active day who want nature, elevation, and a rewarding escape from the city.",
  },
  {
    slug: "beyond-manila",
    title: "Beyond Manila",
    label: "Countryside",
    category: "Roads Less Travelled",
    description: "Discover Bulacan, the Philippine Arena and the natural landscapes of Norzagaray while exploring a quieter and more authentic side of the Philippines.",
    duration: "Half / Full day",
    level: "Moderate",
    group: "Max. 6 riders",
    image: "/images/tours/beyond-manila.webp",
    promise: "A journey beyond the familiar city routes into quieter roads, local communities, and wide Philippine landscapes.",
    highlights: ["Bulacan", "Philippine Arena", "Norzagaray landscapes", "Quiet countryside roads"],
    idealFor: "Curious riders looking for a less-touristed perspective, longer roads, and a deeper sense of place.",
  },
];

export function getTour(slug: string) {
  return tours.find((tour) => tour.slug === slug);
}
