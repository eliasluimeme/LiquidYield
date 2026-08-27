"use client";

import { useState } from "react";
import Link from "next/link";
import { List, X, Lightning, ArrowUpRight, Sparkle } from "@phosphor-icons/react";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-4 sm:top-6 inset-x-0 z-50 px-4 sm:px-6 pointer-events-none">
      <div className="mx-auto max-w-4xl">
        {/* Main Liquid Glass Pill Container */}
        <div className="pointer-events-auto relative rounded-full liquid-glass liquid-glass-shimmer px-4 sm:px-6 py-2.5 flex items-center justify-between transition-all duration-300 overflow-hidden shadow-2xl">
          {/* Top Meniscus Specular Refraction Glow */}
          <div className="pointer-events-none absolute top-0 inset-x-8 h-[1.5px] bg-gradient-to-r from-transparent via-white to-transparent opacity-95 z-20" />

          {/* Left: Brand Logo with Liquid Sphere */}
          <Link href="/" className="flex items-center gap-2.5 group relative z-20">
            <div className="relative flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-tr from-violet-600 via-purple-600 to-indigo-500 text-white shadow-md ring-2 ring-white/60 group-hover:scale-105 transition-transform duration-300">
              <Lightning size={16} weight="fill" />
              {/* Micro specular orb glare */}
              <span className="pointer-events-none absolute top-0.5 left-1 w-2.5 h-1.5 rounded-full bg-white/70 rotate-[-25deg] blur-[0.4px]" />
            </div>
            <span className="text-base sm:text-lg font-black tracking-tight text-[#0F172A] drop-shadow-xs">
              Liquid<span className="text-violet-600">Yield</span>
            </span>
          </Link>

          {/* Center: Desktop Nav Links with Liquid Hover Capsules */}
          <nav className="hidden md:flex items-center gap-1.5 relative z-20">
            <NavLink href="#how-it-works">How It Works</NavLink>
            <NavLink href="#opportunity-cost">Why Yield</NavLink>
            <NavLink href="#platform-showcase">Platform</NavLink>
            <NavLink href="#protocol-stats">Telemetry</NavLink>
            <NavLink href="#faq">FAQ</NavLink>
          </nav>

          {/* Right: CTA Button (3D Liquid Violet Crystal) */}
          <div className="hidden sm:flex items-center gap-3 relative z-20">
            <Link
              href="/terminal"
              className="relative group flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#7C3AED] via-[#8B5CF6] to-[#A855F7] px-5 py-2.5 text-xs sm:text-sm font-bold text-white transition-all duration-200 hover:brightness-110 shadow-lg shadow-violet-500/30 border border-white/40 hover:scale-[1.02] active:scale-[0.98] overflow-hidden"
            >
              {/* 3D Button Meniscus Glint */}
              <span className="pointer-events-none absolute top-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-white/80 to-transparent" />
              <span className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-b from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <span>Launch Terminal</span>
              <ArrowUpRight size={14} weight="bold" className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="sm:hidden flex items-center justify-center w-9 h-9 rounded-full text-slate-800 hover:bg-white/50 transition-colors relative z-20 border border-transparent hover:border-white/60"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <X size={20} /> : <List size={20} />}
          </button>
        </div>

        {/* Mobile Dropdown (Matching Liquid Glass Sheet) */}
        {mobileOpen && (
          <div className="pointer-events-auto mt-2 sm:hidden rounded-3xl liquid-glass p-5 space-y-2.5 transition-all shadow-2xl overflow-hidden animate-fadeIn">
            <div className="pointer-events-none absolute top-0 inset-x-8 h-[1px] bg-gradient-to-r from-transparent via-white to-transparent opacity-90" />
            
            <MobileNavLink href="#how-it-works" onClick={() => setMobileOpen(false)}>
              How It Works
            </MobileNavLink>
            <MobileNavLink href="#opportunity-cost" onClick={() => setMobileOpen(false)}>
              Why Yield
            </MobileNavLink>
            <MobileNavLink href="#platform-showcase" onClick={() => setMobileOpen(false)}>
              Platform Showcase
            </MobileNavLink>
            <MobileNavLink href="#protocol-stats" onClick={() => setMobileOpen(false)}>
              Telemetry
            </MobileNavLink>
            <MobileNavLink href="#faq" onClick={() => setMobileOpen(false)}>
              FAQ
            </MobileNavLink>
            <div className="pt-2">
              <Link
                href="/terminal"
                className="w-full flex items-center justify-center gap-1.5 rounded-2xl bg-gradient-to-r from-violet-600 to-purple-600 px-4 py-3 text-sm font-bold text-white shadow-violet-glow border border-white/30"
                onClick={() => setMobileOpen(false)}
              >
                <span>Launch Terminal</span>
                <ArrowUpRight size={14} weight="bold" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="liquid-nav-pill px-4 py-1.5 text-xs sm:text-sm font-bold text-slate-700 hover:text-violet-950 hover:scale-[1.05] active:scale-[0.95] group"
    >
      <span className="relative z-10">{children}</span>
    </Link>
  );
}

function MobileNavLink({
  href,
  children,
  onClick,
}: {
  href: string;
  children: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className="liquid-nav-pill block px-4 py-2.5 text-sm font-bold text-slate-800 hover:text-violet-900 active:scale-[0.98]"
    >
      <span className="relative z-10">{children}</span>
    </Link>
  );
}
