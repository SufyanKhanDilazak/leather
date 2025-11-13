// app/page.tsx
import * as React from "react";

// Named exports (keep as-is if your files use `export function ...`)
import { BrandNavbar } from "./components/BrandNavbar";
import { VisionMission } from "./components/VisionMission";
import { ColorPaletteSection } from "./components/ColorPaletteSection";
import { TypographySection } from "./components/TypographySection";
import { VoiceToneSection } from "./components/VoiceToneSection";
import { DosDontsSection } from "./components/DosDontsSection";
import { BrandFooter } from "./components/BrandFooter";

// Default exports (the ones we rewrote)
import BrandHero from "./components/BrandHero";
import BrandIntro from "./components/BrandIntro";
import BrandIdentitySection from "./components/BrandIdentitySection";
import ImagerySection from "./components/ImagerySection";

export default function Page() {
  return (
    <main className="min-h-screen bg-[#EADAC6] text-[#1F1F1A] px-3 md:px-6 lg:px-10 py-6 lg:py-10">
      {/* Big framed container for the entire brand guidelines */}
      <div className="w-full rounded-[32px] border border-[#1F1F1A] bg-[#EADAC6] shadow-[0_18px_60px_rgba(0,0,0,0.2)] overflow-hidden">
        {/* Navbar inside frame */}
        <BrandNavbar />

        {/* Content sections */}
        <main className="border-t border-[#1F1F1A]/15">
          <BrandHero />
          <VisionMission />
          <BrandIntro />
          <BrandIdentitySection />
          <ColorPaletteSection />
          <TypographySection />
          <ImagerySection />
          <VoiceToneSection />
          <DosDontsSection />
        </main>

        {/* Footer */}
        <BrandFooter />
      </div>
    </main>
  );
}
