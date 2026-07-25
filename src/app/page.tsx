import Header from "@/components/Header";
import Hero from "@/components/Hero";
import WhatWeOffer from "@/components/WhatWeOffer";
import CulturalValues from "@/components/CulturalValues";
import HowItWorks from "@/components/HowItWorks";
import StudentForm from "@/components/StudentForm";
import LocationContact from "@/components/LocationContact";
import Footer from "@/components/Footer";
import StickyWhatsApp from "@/components/StickyWhatsApp";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-tokyo-navy flex flex-col selection:bg-japan-red selection:text-white">
      {/* 1. Header Navigation */}
      <Header />

      {/* Main Single Page Sections */}
      <main className="flex-1">
        {/* 2. Hero Section */}
        <Hero />

        {/* 3. What We Offer Section */}
        <WhatWeOffer />

        {/* 4. Cultural Values Section */}
        <CulturalValues />

        {/* 5. How It Works Section */}
        <HowItWorks />

        {/* 6. Student Information Form */}
        <StudentForm />

        {/* 7. Location and Contact Section */}
        <LocationContact />
      </main>

      {/* 8. Footer & Policy Dialogs */}
      <Footer />

      {/* 9. Floating Sticky WhatsApp Button */}
      <StickyWhatsApp />
    </div>
  );
}
