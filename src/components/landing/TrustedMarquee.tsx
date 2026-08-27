"use client";

import React from "react";

// ── Official SVGL & SimpleIcons Vector Logos ──

function SolanaLogo({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 397 311" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <path d="M64.6 237.9c2.4-2.4 5.7-3.8 9.2-3.8h313.7c5.8 0 8.7 7 4.6 11.1l-62.7 62.7c-2.4 2.4-5.7 3.8-9.2 3.8H6.5c-5.8 0-8.7-7-4.6-11.1l62.7-62.7z" fill="url(#solGradMarquee1)" />
      <path d="M64.6 3.8C67 1.4 70.3 0 73.8 0h313.7c5.8 0 8.7 7 4.6 11.1l-62.7 62.7c-2.4 2.4-5.7 3.8-9.2 3.8H6.5c-5.8 0-8.7-7-4.6-11.1L64.6 3.8z" fill="url(#solGradMarquee2)" />
      <path d="M333.1 120.1c-2.4-2.4-5.7-3.8-9.2-3.8H10.2c-5.8 0-8.7 7-4.6 11.1l62.7 62.7c2.4 2.4 5.7 3.8 9.2 3.8h313.7c5.8 0 8.7-7 4.6-11.1l-62.7-62.7z" fill="url(#solGradMarquee3)" />
      <defs>
        <linearGradient id="solGradMarquee1" x1="392.5" y1="311.7" x2="6.5" y2="234.1" gradientUnits="userSpaceOnUse">
          <stop stopColor="#00FFA3" />
          <stop offset="1" stopColor="#DC1FFF" />
        </linearGradient>
        <linearGradient id="solGradMarquee2" x1="392.5" y1="77.6" x2="6.5" y2="0" gradientUnits="userSpaceOnUse">
          <stop stopColor="#00FFA3" />
          <stop offset="1" stopColor="#DC1FFF" />
        </linearGradient>
        <linearGradient id="solGradMarquee3" x1="10.2" y1="120.1" x2="396.2" y2="197.7" gradientUnits="userSpaceOnUse">
          <stop stopColor="#00FFA3" />
          <stop offset="1" stopColor="#DC1FFF" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function KaminoLogo({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 540 540" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <rect width="540" height="540" rx="120" fill="#0A2246" />
      <path d="M230.411 124H170V416.11H230.411V124Z" fill="#38BDF8" />
      <path d="M374.819 412.464C344.558 391.602 324.114 352.799 324.114 308.331C324.114 263.862 344.558 225.059 374.819 204.197V200.684H291.108C271.52 231.032 259.815 268.144 259.815 308.331C259.815 348.517 271.498 385.607 291.108 415.978H374.819V412.464Z" fill="#38BDF8" />
    </svg>
  );
}

function MeteoraLogo({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 34 34" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <path d="M25.9321 9.62981C26.3919 9.17001 27.1044 9.19668 27.3989 9.68352C27.7174 10.2064 27.9581 10.7713 28.1294 11.3632C28.2255 11.6997 28.1139 12.0935 27.8345 12.373L18.8276 21.3798C18.2837 21.9237 17.6074 22.2998 16.8892 22.4531L16.1411 22.6122C15.4259 22.7685 14.7435 23.1436 14.2026 23.6845L7.2876 30.5995C6.99316 29.4638 6.86427 28.6978 7.78662 27.7753L25.9321 9.62981ZM27.8833 13.5097C28.1838 13.2095 28.6458 13.3836 28.6157 13.7802C28.4294 16.2083 27.2728 18.7656 25.2114 20.8271C23.6397 22.549 19.2042 25.1822 16.0337 26.9462C15.3846 27.3068 14.8555 26.5377 15.3872 26.0058L27.8794 13.5126L27.8833 13.5097ZM23.7388 5.98724C24.0242 5.70215 24.4445 5.64176 24.7329 5.83977C25.334 6.24849 25.8956 6.84133 26.1841 7.55657C26.2922 7.83303 26.1998 8.17271 25.9624 8.41009L16.2612 18.1103C15.7173 18.6542 15.041 19.0303 14.3228 19.1835L13.5747 19.3427C12.8595 19.499 12.1772 19.875 11.6362 20.4159L5.65283 26.3993C5.35832 25.2634 5.49976 24.2262 6.42236 23.3036L23.7388 5.98724ZM19.6274 4.26263C20.1684 3.72191 20.9436 3.51151 21.5806 3.75188C21.98 3.90507 22.3646 4.09124 22.728 4.31048C23.2089 4.59898 23.2335 5.30305 22.7827 5.75384L13.9106 14.6249C13.4029 15.1325 12.7122 15.4033 12.0513 15.3554C11.3571 15.3043 10.6263 15.5899 10.0884 16.1279L5.229 20.9872C4.9345 19.8513 5.31623 18.5739 6.23877 17.6513L19.6274 4.26263ZM18.2056 3.40032C18.6323 3.39431 18.7977 3.90193 18.4731 4.22649L13.8667 8.83392L9.04346 13.6572C9.04045 13.6602 9.03955 13.6601 9.03955 13.6601L7.54639 15.1533C7.23384 15.4658 6.7715 15.1837 6.9458 14.787L8.3999 11.4814C8.48104 11.28 8.57124 11.0755 8.67041 10.8681L8.6792 10.8476C9.51761 9.07159 10.8671 7.18708 12.1353 5.91888C14.1697 3.88445 15.9969 3.42141 18.2056 3.40032Z" fill="url(#meteoraGradMarquee)" />
      <defs>
        <linearGradient id="meteoraGradMarquee" x1="32.9962" y1="3.43269" x2="9.55939" y2="30.5317" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F5BD00" />
          <stop offset="0.364891" stopColor="#F54B00" />
          <stop offset="1" stopColor="#6E45FF" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function JitoLogo({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <path d="M12 2C12 7.52285 7.52285 12 2 12C7.52285 12 12 16.4772 12 22C12 16.4772 16.4772 12 22 12C16.4772 12 12 7.52285 12 2Z" fill="url(#jitoGradMarquee)" />
      <circle cx="12" cy="12" r="2" fill="#FFFFFF" />
      <defs>
        <linearGradient id="jitoGradMarquee" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
          <stop stopColor="#10B981" />
          <stop offset="1" stopColor="#06B6D4" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function JupiterLogo({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 33 32" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <path d="M3.09074 25.1666C4.44267 27.0471 6.17683 28.6205 8.1795 29.7838C10.1822 30.947 12.4081 31.6738 14.7114 31.9165C13.5264 30.1333 11.8039 28.4928 9.65354 27.2438C7.50318 25.9948 5.22592 25.3125 3.09074 25.1666Z" fill="url(#jupGradMarquee)" />
      <path d="M12.543 22.2705C8.40015 19.8636 3.91612 19.2502 0.707663 20.3338C1.0174 21.3575 1.42589 22.3487 1.92738 23.2934C4.71498 23.2288 7.75856 23.9859 10.5906 25.6308C13.4227 27.2757 15.5888 29.5459 16.9143 32C17.9839 31.9672 19.0479 31.8309 20.0913 31.5932C19.4426 28.2698 16.6849 24.6779 12.543 22.2705Z" fill="url(#jupGradMarquee)" />
      <path d="M32.2852 12.5009C31.7585 10.3584 30.8054 8.34403 29.4829 6.57804C28.1604 4.81205 26.4956 3.33067 24.5879 2.22235C22.6802 1.11403 20.5687 0.401504 18.3796 0.127309C16.1904 -0.146885 13.9684 0.0228794 11.8463 0.626465C15.3915 1.06033 19.3267 2.39122 23.1859 4.63324C27.0452 6.87525 30.1533 9.63411 32.2852 12.5009Z" fill="url(#jupGradMarquee)" />
      <path d="M27.1271 20.3583C25.3124 17.3446 22.2038 14.4588 18.3743 12.2342C14.5449 10.0095 10.4991 8.7388 6.98531 8.65474C3.894 8.58152 1.57389 9.48017 0.621548 11.1197C0.616125 11.1294 0.608532 11.1386 0.602566 11.1484C0.516877 11.4559 0.44312 11.7639 0.37587 12.0731C1.70568 11.5481 3.24645 11.2558 4.95969 11.2232C8.76959 11.1517 13.0334 12.3703 16.9681 14.6562C20.9027 16.9422 24.0759 20.0438 25.9003 23.3878C26.7182 24.8944 27.2285 26.3777 27.4308 27.7948C27.6662 27.5844 27.8972 27.3669 28.1212 27.1408C28.1272 27.1305 28.131 27.1196 28.1369 27.1088C29.0893 25.4677 28.721 23.0076 27.1271 20.3583Z" fill="url(#jupGradMarquee)" />
      <path d="M15.4609 17.2485C9.59662 13.8416 3.11626 13.3079 0 15.6855C0.00612096 16.4297 0.0630166 17.1726 0.170292 17.9091C1.08699 17.6312 2.03177 17.4562 2.98718 17.3874C6.46952 17.1254 10.3087 18.0957 13.7927 20.1207C17.2766 22.1458 20.023 25.0018 21.5209 28.1543C21.935 29.018 22.2508 29.9254 22.4624 30.8595C23.1555 30.5878 23.8294 30.2694 24.4794 29.9066C25.0011 26.0213 21.3268 20.656 15.4609 17.2485Z" fill="url(#jupGradMarquee)" />
      <path d="M30.1434 15.3141C28.3082 12.3036 25.1724 9.40969 21.3158 7.17039C17.4593 4.93109 13.3977 3.64033 9.87257 3.53674C7.1853 3.45919 5.10382 4.11053 4.02457 5.34109C8.50588 4.58182 14.4168 5.85794 20.146 9.18625C25.8753 12.5146 29.9135 17.0181 31.4722 21.2868C32.0064 19.7406 31.5416 17.6098 30.1434 15.3141Z" fill="url(#jupGradMarquee)" />
      <defs>
        <linearGradient id="jupGradMarquee" x1="21.5" y1="6.5" x2="6.66667" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0.0001" stopColor="#C7F284" />
          <stop offset="1" stopColor="#00BEF0" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function PythLogo({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <circle cx="256" cy="256" r="256" fill="#1B1430" />
      <path d="M303.4 228.5c0 20.7-16.7 37.5-37.4 37.5v37.5c41.3 0 74.7-33.5 74.7-74.9s-33.5-74.9-74.7-74.9c-13.6 0-26.4 3.6-37.4 10-22.3 12.9-37.4 37.2-37.4 64.9v187.3l33.6 33.7 3.8 3.8V228.5c0-20.7 16.7-37.5 37.4-37.5s37.4 16.9 37.4 37.5z" fill="#C4B5FD" />
      <path d="M266 78.7c-27.2 0-52.7 7.3-74.7 20.1-14.1 8.1-26.7 18.5-37.4 30.7-23.2 26.4-37.4 61.1-37.4 99.1v112.4l37.4 37.5V228.5c0-33.3 14.4-63.2 37.4-83.8 10.8-9.7 23.4-17.3 37.4-22.2 11.7-4.2 24.3-6.4 37.4-6.4 61.9 0 112.1 50.3 112.1 112.4S327.9 340.9 266 340.9v37.5c82.5 0 149.4-67.1 149.4-149.8S348.5 78.7 266 78.7z" fill="#A78BFA" />
    </svg>
  );
}

function UsdcLogo({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 2000 2000" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <circle cx="1000" cy="1000" r="1000" fill="#2775CA" />
      <path d="M1275 1158.33c0-145.83-87.5-195.83-262.5-216.66-125-16.67-150-50-150-108.34s41.67-95.83 125-95.83c75 0 116.67 25 137.5 87.5 4.17 12.5 16.67 20.83 29.17 20.83h66.66c16.67 0 29.17-12.5 29.17-29.16v-4.17c-16.67-91.67-91.67-162.5-187.5-170.83v-100c0-16.67-12.5-29.17-33.33-33.34h-62.5c-16.67 0-29.17 12.5-33.34 33.34v95.83c-125 16.67-204.16 100-204.16 204.17 0 137.5 83.33 191.66 258.33 212.5 116.67 20.83 154.17 45.83 154.17 112.5s-58.34 112.5-137.5 112.5c-108.34 0-145.84-41.67-162.5-104.17-4.17-12.5-16.67-20.83-29.17-20.83h-70.83c-16.67 0-29.17 12.5-29.17 29.17v4.16c16.67 100 87.5 170.84 191.67 183.34v95.83c0 16.67 12.5 29.17 33.33 33.34h62.5c16.67 0 29.17-12.5 33.34-33.34v-91.67c133.33-20.83 208.33-100 208.33-212.5z" fill="#FFFFFF" />
    </svg>
  );
}

function AnchorLogo({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <circle cx="12" cy="5" r="2.5" stroke="#4F46E5" strokeWidth="2.2" />
      <path d="M12 7.5V19M12 19C7.5 19 4 15.5 4 11M12 19C16.5 19 20 15.5 20 11M6 10H18" stroke="#4F46E5" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export function TrustedMarquee() {
  const PARTNERS = [
    {
      name: "SOLANA",
      type: "L1 Network",
      logo: SolanaLogo,
    },
    {
      name: "KAMINO",
      type: "Lending Reserves",
      logo: KaminoLogo,
    },
    {
      name: "METEORA",
      type: "DLMM Liquidity",
      logo: MeteoraLogo,
    },
    {
      name: "JITO",
      type: "Private MEV Bundles",
      logo: JitoLogo,
    },
    {
      name: "JUPITER",
      type: "DEX Routing",
      logo: JupiterLogo,
    },
    {
      name: "PYTH",
      type: "Sub-Second Oracles",
      logo: PythLogo,
    },
    {
      name: "CIRCLE USDC",
      type: "Collateral Standard",
      logo: UsdcLogo,
    },
    {
      name: "ANCHOR",
      type: "Audited Smart Vaults",
      logo: AnchorLogo,
    },
  ];

  return (
    <div className="w-full pt-16 sm:pt-28 pb-4 sm:pb-6 relative z-20 overflow-hidden">
      <div className="text-center space-y-3 sm:space-y-4 max-w-6xl mx-auto px-4">
        {/* Subtle Section Tag */}
        <span className="text-[10px] sm:text-[11px] font-mono font-bold tracking-wider sm:tracking-widest text-slate-500 uppercase block select-none">
          POWERED BY SOLANA DEFI ECOSYSTEM & INDUSTRY LEADERS
        </span>

        {/* Continuous Left-Scrolling Marquee Container (Cardless / Borderless Clean Design) */}
        <div className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_10%,white_90%,transparent)] py-2">
          <div className="flex w-max gap-6 sm:gap-12 animate-marquee items-center">
            {/* Sequence 1 */}
            <div className="flex gap-6 sm:gap-12 items-center">
              {PARTNERS.map((p, idx) => {
                const Logo = p.logo;
                return (
                  <div
                    key={idx}
                    className="flex items-center gap-2 sm:gap-2.5 transition-all duration-200 group cursor-default whitespace-nowrap opacity-85 hover:opacity-100 hover:scale-105 px-1"
                  >
                    <div className="w-4.5 h-4.5 sm:w-5 sm:h-5 md:w-6 md:h-6 flex items-center justify-center shrink-0">
                      <Logo className="w-4.5 h-4.5 sm:w-5 sm:h-5 md:w-6 md:h-6" />
                    </div>
                    <span className="text-xs sm:text-sm font-black font-sans tracking-wider text-[#0F172A]">
                      {p.name}
                    </span>
                    <span className="text-[9px] sm:text-[10px] font-mono text-slate-500 font-medium pl-1.5 sm:pl-2 border-l border-slate-300">
                      {p.type}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Sequence 2 (Seamless loop) */}
            <div className="flex gap-6 sm:gap-12 items-center" aria-hidden="true">
              {PARTNERS.map((p, idx) => {
                const Logo = p.logo;
                return (
                  <div
                    key={`dup-${idx}`}
                    className="flex items-center gap-2 sm:gap-2.5 transition-all duration-200 group cursor-default whitespace-nowrap opacity-85 hover:opacity-100 hover:scale-105 px-1"
                  >
                    <div className="w-4.5 h-4.5 sm:w-5 sm:h-5 md:w-6 md:h-6 flex items-center justify-center shrink-0">
                      <Logo className="w-4.5 h-4.5 sm:w-5 sm:h-5 md:w-6 md:h-6" />
                    </div>
                    <span className="text-xs sm:text-sm font-black font-sans tracking-wider text-[#0F172A]">
                      {p.name}
                    </span>
                    <span className="text-[9px] sm:text-[10px] font-mono text-slate-500 font-medium pl-1.5 sm:pl-2 border-l border-slate-300">
                      {p.type}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
