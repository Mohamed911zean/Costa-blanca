import { useState } from "react";
import { Header } from "../components/Header";
import { Hero } from "../components/Hero";
import { QuickInfoBar } from "../components/QuickInfoBar";
import { MenuSection } from "../components/MenuSection";

import { ReservationSection } from "../components/ReservationSection";
import { Gallery } from "../components/Gallery";
import { Testimonials } from "../components/Testimonials";
import { LocationsSection } from "../components/LocationsSection";
import { Footer } from "../components/Footer";
import { ChatBot } from "../components/ChatBot";

export function Home() {



  const handleOrderClick = () => {
    const menuSection = document.getElementById("menu");
    if (menuSection) {
      menuSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleReserveClick = () => {
    const reservationSection = document.getElementById("reservations");
    if (reservationSection) {
      reservationSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="min-h-screen">
      <Header />

      <Hero onOrderClick={handleOrderClick} onReserveClick={handleReserveClick} />

      <QuickInfoBar />

      <MenuSection />

      <ReservationSection />

      <Gallery />

      <Testimonials />

      <LocationsSection />

      <Footer />

      <ChatBot />


    </div>
  );
}
