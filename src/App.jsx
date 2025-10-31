import React, { useEffect, useState } from "react";
import bgImage from "./assets/bgImage.svg";
import Navbar from "./components/Navbar";
import LandingSection from "./components/LandingSection";
import SectionHeader from "./components/SectionHeader";
import WeatherSection from "./components/WeatherSection";
import ServicesSection from "./components/ServicesSection";

// Main App Component
const App = () => {
  const [active, setActive] = useState("Home");
  const [openMenu, setOpenMenu] = useState(false); 

  React.useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setOpenMenu(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div
      className="min-h-screen bg-cover bg-center"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <Navbar
        active={active}
        setActive={setActive}
        openMenu={openMenu}
        setOpenMenu={setOpenMenu}
      />

      <main className={`pt-20 flex-1 ${openMenu ? "opacity-5" : "opacity-100"}`}>
        <LandingSection />

        {/* Explore Our Services Section */}
        <SectionHeader
          badgeText="Look At Our Services"
          title="Explore Our"
          highlightedText="Services"
          description="WINDCOOL, Your Goals Are Our Mission. From Ground
          Breaking Marketing Campaigns To Seamless Tech Integrations"
        />
        <ServicesSection />

        {/* Explore Our Weather Section */}
        <SectionHeader
          badgeText="Look At Our Services"
          title="Explore Our"
          highlightedText="Weather"
          description="WINDCOOL, Your Goals Are Our Mission. From Ground
          Breaking Marketing Campaigns To Seamless Tech Integrations"
        />
        <WeatherSection />
      </main>
    </div>
  );
};

export default App;