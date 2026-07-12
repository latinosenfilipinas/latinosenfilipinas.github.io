import AboutStory from "@/components/home/AboutStory";
import ContactBooking from "@/components/home/ContactBooking";
import Features from "@/components/home/Features";
import FeaturedTours from "@/components/home/FeaturedTours";
import Faq from "@/components/home/Faq";
import Gallery from "@/components/home/Gallery";
import Hero from "@/components/home/Hero";
import MeetYourGuide from "@/components/home/MeetYourGuide";
import Reviews from "@/components/home/Reviews";
import RideCollectionTeaser from "@/components/home/RideCollectionTeaser";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <main id="main-content" className="min-h-screen bg-[#f7f3ec]">
      <Navbar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "TouristInformationCenter",
            name: "Tango Rides PH",
            url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://tangorides.ph",
            email: "ragofe2@gmail.com",
            telephone: "+639760983270",
            description: "Premium small-group bicycle experiences through Manila and beyond.",
            areaServed: "Philippines",
          }).replace(/</g, "\\u003c"),
        }}
      />
      <Hero />
      <Features />
      <FeaturedTours />
      <RideCollectionTeaser />
      <AboutStory />
      <MeetYourGuide />
      <Gallery />
      <Reviews />
      <Faq />
      <ContactBooking />
      <Footer />
    </main>
  );
}
