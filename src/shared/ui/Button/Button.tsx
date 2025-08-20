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
      <button
        className={`${classes} relative bg-black/20 backdrop-blur-md border border-white/20 shadow-2xl hover:shadow-3xl hover:scale-105 transition-all duration-300 before:absolute before:inset-0 before:bg-gradient-to-b before:from-white/30 before:via-white/5 before:to-transparent before:rounded-[52px] before:pointer-events-none before:backdrop-blur-sm after:absolute after:top-0 after:left-0 after:right-0 after:h-[1px] after:bg-gradient-to-r after:from-transparent after:via-white/80 after:to-transparent after:rounded-t-[52px] after:pointer-events-none`}
        onClick={onClick}
        disabled={disabled}
      >
        <span className="text-white font-bold text-[22px] tracking-[-1.76px] uppercase relative z-10 drop-shadow-lg">
          {children}
        </span>
      </button>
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
        <span className="font-medium text-[25px] tracking-[-8%] tenor-sans">
          {children}
        </span>
      </button>
    );
  }

  if (variant === "black") {
    return (
      <button className={classes} onClick={onClick} disabled={disabled}>
        <span className="font-medium text-[25px] tracking-[8%] tenor-sans">
          {children}
        </span>
      </button>
    );
  }
};
