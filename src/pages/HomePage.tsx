import React from 'react';
import { HeroSection } from '../features/hero/ui';
import { QuestList } from '../features/quest-list/ui';
import { PrizeDistribution } from '../features/prize-distribution/ui';
import { Footer } from '../features/footer/ui';
import { mockQuests } from '../features/quest-list';
import { mockPrizes } from '../features/prize-distribution';

interface HomePageProps {
  className?: string;
}

export const HomePage: React.FC<HomePageProps> = ({ className = '' }) => {
  return (
    <div className={`min-h-screen bg-black ${className}`}>
      {/* Hero Section */}
      <HeroSection />

      {/* Prize Distribution Section */}
      <section className="py-16 bg-black">
        <div className="container mx-auto px-4">
          <PrizeDistribution prizes={mockPrizes} className="mb-16" />
        </div>
      </section>

      {/* Quests Section */}
      <section className="py-16 bg-black">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="tenor-sans text-6xl md:text-8xl lg:text-[110px] font-normal leading-[0.93] tracking-[-10%] uppercase text-center mb-16 gradient-text">
              Quests
            </h2>

            <div className="mb-16">
              <p className="text-white tenor-sans text-[20px] leading-[1.65] tracking-[-2.5%] text-center mb-8">
                Without completing quests - your participation will not be accepted. You need to complete all quests to be able to get a prize
              </p>
            </div>

            <QuestList quests={mockQuests} />
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
};
