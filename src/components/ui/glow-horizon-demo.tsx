import GlowHorizonFM from "@/components/ui/glow-horizon";

export default function GlowHorizonDemo() {
  return (
    <div style={{ width: "100%", height: "100vh", position: "relative", overflow: "hidden", background: "#050507" }}>
      <GlowHorizonFM variant="top" />
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <h1 className="text-4xl font-bold text-white font-sans">Glow Horizon Demo</h1>
      </div>
    </div>
  );
}
