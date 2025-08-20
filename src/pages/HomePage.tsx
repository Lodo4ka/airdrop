import React from "react";
import { HeroSection } from "../features/hero/ui";
import { PrizeDistribution } from "../features/prize-distribution/ui";
import { UidInputSection } from "../features/uid-input/ui";
import { Footer } from "../features/footer/ui";

interface HomePageProps {
  className?: string;
}

export const HomePage: React.FC<HomePageProps> = ({ className = "" }) => {
  return (
    <div className={`min-h-screen bg-black ${className}`}>
      {/* Hero Section */}
      <HeroSection />

      {/* Prize Distribution Section */}
      <PrizeDistribution />

      {/* UID Input Section */}
      {/* <UidInputSection /> */}

      {/* Footer Section */}
      {/* <Footer /> */}
    </div>
  );
};
