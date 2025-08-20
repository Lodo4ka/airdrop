import React from 'react';
import { firewarmLogoLarge, twitterIcon, discordIcon, telegramIcon } from '../../../assets';

interface FooterProps {
  className?: string;
}

export const Footer: React.FC<FooterProps> = ({ className = '' }) => {
  return (
    <footer className={`bg-black py-16 ${className}`}>
      <div className="container mx-auto px-4">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <img
            src={firewarmLogoLarge}
            alt="FIREWARM"
            className="h-16 md:h-20"
          />
        </div>

        {/* Star decoration */}
        <div className="flex justify-center mb-8">
          <div className="w-24 h-24 border border-white transform rotate-45" style={{ opacity: 0.31 }}></div>
        </div>

        {/* Social icons */}
        <div className="flex justify-center space-x-8 mb-8">
          <a href="#" className="hover:opacity-80 transition-opacity">
            <img src={twitterIcon} alt="Twitter" className="h-10 w-10" />
          </a>
          <a href="#" className="hover:opacity-80 transition-opacity">
            <img src={discordIcon} alt="Discord" className="h-10 w-10" />
          </a>
          <a href="#" className="hover:opacity-80 transition-opacity">
            <img src={telegramIcon} alt="Telegram" className="h-10 w-10" />
          </a>
        </div>

        {/* Copyright */}
        <div className="text-center">
          <p className="text-white font-normal text-[20px] leading-[1.7] max-w-4xl mx-auto" style={{ opacity: 0.34 }}>
            ©2025 FIREWARM. All rights reserved. FIREWARM and the FIREWARM logo are trademarks of FIREWARM in the U.S. and/or other countries.
          </p>
        </div>
      </div>
    </footer>
  );
};
