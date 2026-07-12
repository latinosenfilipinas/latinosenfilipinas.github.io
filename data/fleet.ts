export type FleetItem = {
  slug: string;
  name: string;
  role: string;
  image: string;
  description: string;
  bestFor: string[];
  note: string;
};

export const fleet: FleetItem[] = [
  {
    slug: "mountain-peak-falcon",
    name: "Mountain Peak Falcon",
    role: "Adventure gravel bike",
    image: "/images/fleet/mountain-peak-falcon.webp",
    description: "A versatile, confident platform for city exploration, rolling roads, and longer adventure routes.",
    bestFor: ["Manila", "Tagaytay", "Norzagaray"],
    note: "Balanced for riders who enjoy a responsive, active ride across changing surfaces.",
  },
  {
    slug: "besv-jg1",
    name: "BESV JG1",
    role: "Premium electric gravel bike",
    image: "/images/fleet/besv-jg1.webp",
    description: "Electric assistance meets gravel-bike versatility for a smooth, premium experience around the city and beyond.",
    bestFor: ["BGC", "Makati", "Extra assistance"],
    note: "A strong option for guests who want support while remaining fully part of the ride.",
  },
  {
    slug: "fiido-t1-pro",
    name: "Fiido T1 Pro",
    role: "Utility and support e-bike",
    image: "/images/fleet/fiido-t1-pro.webp",
    description: "The support vehicle of the collection, designed to help the group stay prepared throughout the experience.",
    bestFor: ["Water", "First aid", "Tools"],
    note: "Carries essential support equipment so the guest experience can remain focused and comfortable.",
  },
  {
    slug: "xiaomi-scooter-pro-2",
    name: "Xiaomi Scooter Pro 2",
    role: "Urban explorer",
    image: "/images/fleet/xiaomi-scooter-pro-2.webp",
    description: "A compact urban option for selected private experiences and shorter explorations around the city.",
    bestFor: ["Private rides", "Short explorations", "Urban routes"],
    note: "Used selectively when the route and experience are better suited to compact electric mobility.",
  },
];
