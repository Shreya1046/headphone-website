import CanvasSequence from "../components/CanvasSequence";
import StorySections from "../components/StorySections";

export default function Home() {
  return (
    <main className="relative min-h-[400vh] bg-[#050505]">
      {/* Background soft glow gradient - minimal branding accent */}
      <div className="fixed inset-0 pointer-events-none flex justify-center items-center overflow-hidden">
         <div className="w-[120vw] h-[120vw] rounded-full bg-gradient-radial from-[#0050FF]/[0.08] via-[#050505]/0 to-transparent blur-[120px] opacity-60 mix-blend-screen" />
      </div>

      <CanvasSequence />
      <StorySections />
    </main>
  );
}
