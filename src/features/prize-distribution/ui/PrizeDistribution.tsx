import React from 'react';
import { PrizeCard } from '../../../entities/quest/ui';
import type { PrizeTier } from '../../../entities/quest';

interface PrizeDistributionProps {
  prizes: PrizeTier[];
  className?: string;
}

export const PrizeDistribution: React.FC<PrizeDistributionProps> = ({ prizes, className = '' }) => {
  return (
    <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 ${className}`}>
      {prizes.map((prize) => (
        <PrizeCard key={prize.id} prize={prize} />
      ))}
    </div>
  );
};
