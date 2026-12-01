import { LiquidPixelCanvas } from "./LiquidPixelCanvas";

export function GenerativeBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-gradient-to-br from-[#EAD9E1] via-[#E5CCD8] to-[#DEC7D9]"
    >
      {/* Layered soft lavender & dusty-rose gradient lighting */}
      <div className="animate-blob-slow absolute -top-40 -left-36 h-[38rem] w-[38rem] rounded-full bg-[#F1A9C5]/45 blur-[115px]" />
      <div className="animate-blob-slower absolute top-[22%] -right-40 h-[36rem] w-[36rem] rounded-full bg-[#C9B6D0]/65 blur-[125px]" />
      <div className="animate-blob-slow absolute bottom-[-12rem] left-[16%] h-[34rem] w-[34rem] rounded-full bg-[#D99AAF]/42 blur-[115px]" />
      <div className="animate-blob-slower absolute top-[58%] left-[48%] h-[24rem] w-[24rem] rounded-full bg-[#C76B91]/18 blur-[100px]" />

      {/* Subtle fine grain/noise texture for tactile editorial depth */}
      <div className="editorial-noise absolute inset-0 opacity-[0.055] mix-blend-multiply" />

      {/* Enhanced multi-layer liquid pixel particle & ripple canvas */}
      <LiquidPixelCanvas />
    </div>
  );
}
