import React, { useState } from "react";

interface UidInputSectionProps {
  className?: string;
}

export const UidInputSection: React.FC<UidInputSectionProps> = ({ className = "" }) => {
  const [uid, setUid] = useState("");

  const handleCheckUid = () => {
    // Handle UID check logic here
    console.log("Checking UID:", uid);
  };

  return (
    <section className={`py-20 bg-black ${className}`}>
      <div className="container mx-auto px-4 text-center">
        {/* Heading */}
        <h2 className="text-white text-4xl md:text-5xl font-bold uppercase mb-12 tenor-sans">
          ENTER YOUR UID FROM OUR GAME
        </h2>

        {/* Input and button */}
        <div className="max-w-2xl mx-auto flex flex-col sm:flex-row gap-4 items-center justify-center">
          <input
            type="text"
            placeholder="Enter your UID"
            value={uid}
            onChange={(e) => setUid(e.target.value)}
            className="flex-1 bg-white text-black rounded-lg px-6 py-4 text-lg placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50"
          />

          <button
            onClick={handleCheckUid}
            className="bg-[rgba(116,116,116,0.1)] border border-white text-white rounded-lg px-6 py-4 font-medium text-lg hover:bg-[rgba(116,116,116,0.2)] transition-all duration-300 tenor-sans"
          >
            Check UID
          </button>
        </div>
      </div>
    </section>
  );
};
