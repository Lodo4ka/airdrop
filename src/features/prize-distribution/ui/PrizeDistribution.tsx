import React from "react";
import airdropBg from "../../../assets/background-pattern-42b50e.png";
import { Button } from "../../../shared/ui/Button";

interface PrizeDistributionProps {
  className?: string;
}

export const PrizeDistribution: React.FC<PrizeDistributionProps> = ({
  className = "",
}) => {
  const prizes = [
    { winners: 5, amount: 1000 },
    { winners: 20, amount: 250 },
    { winners: 75, amount: 100 },
    { winners: 200, amount: 50 },
  ];

  return (
    <section
      className={`py-20 bg-black relative ${className}`}
      style={{
        backgroundImage: `url(${airdropBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Overlay для прозрачности */}
      <div
        className="absolute inset-0 bg-black opacity-70"
        style={{ mixBlendMode: "overlay" }}
      ></div>

      <div className="container mx-auto px-4 text-center relative z-10">
        {/* Main heading */}
        <h2 className="text-white text-[110px] font-bold uppercase leading-[0.9] tenor-sans">
          For a chance to win $1000, complete the quests below
        </h2>

        {/* Description */}
        <p className="text-white text-[20px] md:text-xl mb-[50px] max-w-3xl mx-auto leading-relaxed">
          The total airdrop pool is $20,000. There is some formation by places.
          Here below
        </p>

        {/* Prize breakdown */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 max-w-4xl mx-auto">
          {prizes.map((prize, index) => (
            <Button key={index} variant="transparent" className="w-full">
              {prize.winners} winners - ${prize.amount.toLocaleString()}
            </Button>
          ))}
        </div>
      </div>
    </section>
  );
};
