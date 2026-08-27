import { Navbar } from "@/components/landing/Navbar";
import { Hero } from "@/components/landing/Hero";
import { Problem } from "@/components/landing/Problem";
import { PlatformShowcase } from "@/components/landing/PlatformShowcase";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { MidnightStatement } from "@/components/landing/MidnightStatement";
import { LiveStats } from "@/components/landing/LiveStats";
import { SecuritySection } from "@/components/landing/SecuritySection";
import { FAQ } from "@/components/landing/FAQ";
import { CTABlock, Footer } from "@/components/landing/CTAFooter";

export default function LandingPage() {
  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#F8FAFD] text-slate-900">
      <Navbar />
      <main className="relative">
        {/* Scene 01: The High-End Atmospheric Sky Hero */}
        <Hero />

        {/* Scene 02: The Opportunity Cost Problem */}
        <Problem />

        {/* Scene 03: Dedicated Platform & Terminal Showcase inside the BrowserFrame */}
        <PlatformShowcase />

        {/* Scene 04: 3-Step Protocol Mechanism Bento Grid */}
        <HowItWorks />

        {/* Scene 05: Midnight Plum Dramatic Editorial Statement */}
        <MidnightStatement />

        {/* Scene 06: Telemetry Proof & Protocol Metrics */}
        <LiveStats />

        {/* Supporting Trust & FAQ */}
        <SecuritySection />
        <FAQ />

        {/* Closing CTA & Editorial Footer */}
        <CTABlock />
      </main>
      <Footer />
    </div>
  );
}
