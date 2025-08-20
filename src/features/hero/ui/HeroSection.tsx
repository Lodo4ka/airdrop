import React from 'react';
import { heroBackground, backgroundPattern, firewarmLogo } from '../../../assets';

interface HeroSectionProps {
  className?: string;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ className = '' }) => {
  return (
    <section className={`relative min-h-screen ${className}`}>
      {/* Background */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${heroBackground})`
          }}
        />
        <div
          className="absolute inset-0 bg-cover bg-center opacity-9"
          style={{
            backgroundImage: `url(${backgroundPattern})`
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background: 'var(--gradient-hero)'
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 pt-32 pb-16">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <img
            src={firewarmLogo}
            alt="FIREWARM"
            className="h-6 md:h-8"
          />
        </div>

        {/* Star decoration */}
        <div className="flex justify-center mb-16">
          <div className="w-16 h-16 border border-white opacity-36 transform rotate-45" style={{ opacity: 0.36 }}></div>
        </div>

        {/* Main heading */}
        <div className="text-center mb-16">
          <h1 className="tenor-sans text-6xl md:text-8xl lg:text-[110px] font-normal leading-[0.93] tracking-[-10%] uppercase text-center mb-8 gradient-text">
            For a chance to win $1000, complete the quests below
          </h1>
        </div>

        {/* Wallet connection section */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <div className="bg-[rgba(116,116,116,0.1)] rounded-[52px] p-6 mb-8">
            <p className="text-white font-medium text-[22px] leading-[5.45] tracking-[-8%]">
              WALLET CONNECTED
            </p>
          </div>

          <button className="bg-white text-black rounded-[52px] px-8 py-4 font-medium text-[25px] leading-[4.8] tracking-[-8%] mb-8">
            Go to quests
          </button>

          <p className="text-white tenor-sans text-[20px] leading-[1.65] tracking-[-2.5%] text-center max-w-2xl mx-auto">
            After connecting the wallet, you will have access to quests. Don't miss your chance to get it $1000
          </p>
        </div>

        {/* Prize pool info */}
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-white tenor-sans text-[20px] leading-[1.65] tracking-[-2.5%]">
            The total airdrop pool is $20,000. There is some formation by places. Here below
          </p>
        </div>
      </div>
    </section>
  );
};
