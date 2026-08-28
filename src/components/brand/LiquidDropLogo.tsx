import React from "react";

interface LiquidDropLogoProps {
  className?: string;
  size?: number;
  glow?: boolean;
}

export function LiquidDropLogo({
  className = "",
  size = 28,
  glow = true,
}: LiquidDropLogoProps) {
  return (
    <div
      className={`relative inline-flex items-center justify-center shrink-0 group ${className}`}
      style={{ width: size, height: size }}
    >
      {/* Ambient background glow matching liquid aesthetics */}
      {glow && (
        <div
          className="absolute inset-[10%] rounded-full bg-gradient-to-tr from-violet-600 via-purple-500 to-indigo-400 blur-[5px] opacity-70 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        />
      )}

      <svg
        width={size}
        height={size}
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10 drop-shadow-md group-hover:scale-105 transition-transform duration-300"
      >
        <defs>
          {/* Main Drop Body Gradient */}
          <linearGradient
            id="liquidDropBodyGrad"
            x1="6"
            y1="2"
            x2="26"
            y2="30"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#A855F7" />
            <stop offset="45%" stopColor="#7C3AED" />
            <stop offset="100%" stopColor="#4F46E5" />
          </linearGradient>

          {/* Inner Fluid Stream Gradient */}
          <linearGradient
            id="liquidDropStreamGrad"
            x1="10"
            y1="24"
            x2="22"
            y2="10"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="60%" stopColor="#F3E8FF" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#C084FC" stopOpacity="0.4" />
          </linearGradient>

          {/* Glint / Specular Highlight Gradient */}
          <linearGradient
            id="liquidDropGlintGrad"
            x1="10"
            y1="4"
            x2="16"
            y2="16"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.0" />
          </linearGradient>

          {/* Glass Rim Specular Edge */}
          <linearGradient
            id="liquidDropRimGrad"
            x1="16"
            y1="2"
            x2="16"
            y2="31"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.85" />
            <stop offset="50%" stopColor="#E9D5FF" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#818CF8" stopOpacity="0.6" />
          </linearGradient>
        </defs>

        {/* Outer Liquid Drop Silhouette */}
        <path
          d="M16 2.5C16 2.5 6 13.8 6 20.5C6 26.02 10.48 30.5 16 30.5C21.52 30.5 26 26.02 26 20.5C26 13.8 16 2.5 16 2.5Z"
          fill="url(#liquidDropBodyGrad)"
          stroke="url(#liquidDropRimGrad)"
          strokeWidth="1.2"
        />

        {/* Primary Inner Fluid Swoosh (Yield Stream) */}
        <path
          d="M11.5 22.8C12.8 18.2 17.2 18.5 19.5 13.2C20.4 11.1 20.2 8.8 19.2 7"
          stroke="url(#liquidDropStreamGrad)"
          strokeWidth="1.8"
          strokeLinecap="round"
        />

        {/* Secondary Parallel Fluid Wave Stream */}
        <path
          d="M14 25.2C15.2 21.8 18.5 21.8 20.2 17.5"
          stroke="url(#liquidDropStreamGrad)"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeOpacity="0.75"
        />

        {/* Specular Glint Highlight on Top-Left Edge */}
        <path
          d="M14.5 5.2C11.8 8.8 8.8 14 8.8 18.8"
          stroke="url(#liquidDropGlintGrad)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />

        {/* Micro Specular Flare Node */}
        <circle cx="16" cy="7.2" r="0.9" fill="#FFFFFF" fillOpacity="0.95" />
      </svg>
    </div>
  );
}
