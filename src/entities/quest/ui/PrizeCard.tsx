import React from "react";
import type { PrizeTier } from "../index";

interface PrizeCardProps {
  prize: PrizeTier;
  className?: string;
}

export const PrizeCard: React.FC<PrizeCardProps> = ({
  prize,
  className = "",
}) => {
  return (
    <div
      className={`bg-[rgba(116,116,116,0.1)] rounded-[52px] p-6 flex items-center justify-center ${className}`}
    >
      <div className="text-white font-medium text-[25px] leading-[4.8] tracking-[-8%] text-center tenor-sans">
        {prize.description}
      </div>
    </div>
  );
};
