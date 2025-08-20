import React from "react";

interface PrizeDistributionProps {
  className?: string;
}

export const PrizeDistribution: React.FC<PrizeDistributionProps> = ({ className = "" }) => {
  const prizes = [
    { winners: 5, amount: 1000 },
    { winners: 20, amount: 250 },
    { winners: 75, amount: 100 },
    { winners: 200, amount: 50 },
  ];

  return (
    <section className={`py-20 bg-black ${className}`}>
      <div className="container mx-auto px-4 text-center">
        {/* Main heading */}
        <h2 className="text-white text-4xl md:text-5xl lg:text-6xl font-bold uppercase mb-6 leading-tight">
          FOR A CHANCE TO WIN{" "}
          <span className="text-5xl md:text-6xl lg:text-7xl">$1000</span>, COMPLETE THE QUESTS BELOW
        </h2>

        {/* Description */}
        <p className="text-white text-lg md:text-xl mb-16 max-w-3xl mx-auto leading-relaxed">
          The total airdrop pool is $20,000. There is some formation by places. Here below
        </p>

        {/* Prize breakdown */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 max-w-4xl mx-auto">
          {prizes.map((prize, index) => (
            <div
              key={index}
              className="bg-[rgba(116,116,116,0.1)] border border-white rounded-lg p-6 md:p-8 hover:border-gray-300 transition-all duration-300"
              style={{
                transform: `translateY(${index * 10}px)`,
              }}
            >
              <div className="text-white">
                <div className="text-2xl md:text-3xl font-bold mb-2">
                  {prize.winners} winners
                </div>
                <div className="text-xl md:text-2xl font-semibold">
                  ${prize.amount.toLocaleString()}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
