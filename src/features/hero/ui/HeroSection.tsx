import React from "react";
import { firewarmLogo, knight, starLogo } from "../../../assets";
import { Button } from "../../../shared/ui/Button";

interface HeroSectionProps {
  className?: string;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ className = "" }) => {
  return (
    <section
      className={`relative min-h-screen w-full bg-cover bg-center bg-no-repeat aspect-auto ${className}`}
      style={{
        backgroundImage: `url(${knight})`,
      }}
    >
      {/* Content */}
      <div className="relative z-10 container mx-auto min-h-screen flex flex-col justify-between items-center  !py-[100px]">
        {/* Logo */}
        <div className="flex justify-center mb-16 relative">
          <img src={firewarmLogo} alt="FIREWARM" className="h-8 md:h-10" />
          <img
            src={starLogo}
            alt="starLogo"
            className="h-8 md:h-10 absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2"
          />
        </div>

        {/* Bottom content */}
        <div className="flex flex-col items-center">
          {/* Description */}
          <div className="max-w-4xl mx-auto text-center !mb-[40px]">
            <p className="text-white text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
              After connecting the wallet, you will have access to quests. Don't
              miss your chance to get it $1000
            </p>
          </div>

          {/* Buttons */}
          <div className="flex gap-4 justify-center items-center w-full">
            <div className="mr-[20px]">
              <Button variant="transparent">WALLET CONNECTED</Button>
            </div>

            <div>
              <Button variant="white">Go to quests</Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
