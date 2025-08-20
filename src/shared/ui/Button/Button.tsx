import React from "react";

interface ButtonProps {
  children: React.ReactNode;
  variant?: "black" | "white" | "transparent";
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = "white",
  className = "",
  onClick,
  disabled = false,
}) => {
  const baseClasses =
    "font-medium rounded-[52px] px-[38px] py-[13px] transition-all duration-300 cursor-pointer text-center";

  const classes = `${baseClasses} ${className}`;

  if (variant === "transparent") {
    return (
      <div
        className={`${classes} relative bg-gradient-to-b from-gray-700 via-gray-800 to-gray-900 border border-gray-400/30 shadow-lg hover:border-gray-300/50 hover:shadow-xl hover:scale-105`}
      >
        {/* Glossy effect overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-white/5 to-transparent rounded-[52px] pointer-events-none"></div>
        <span className="text-white font-medium text-[22px] tracking-[-8%] uppercase relative z-10">
          {children}
        </span>
      </div>
    );
  }

  if (variant === "white") {
    return (
      <button
        className={classes}
        style={{
          background: "#FFF",
          color: "#000",
        }}
        onClick={onClick}
        disabled={disabled}
      >
        <span className="font-medium text-[25px] tracking-[-8%]">
          {children}
        </span>
      </button>
    );
  }

  if (variant === "black") {
    return (
      <button className={classes} onClick={onClick} disabled={disabled}>
        <span className="font-medium text-[25px] tracking-[8%]">
          {children}
        </span>
      </button>
    );
  }
};
