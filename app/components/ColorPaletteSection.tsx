// app/ColorPaletteSection.tsx
import * as React from "react";
import Image from "next/image";

const COLORS = [
  {
    name: "Soft Beige",
    hex: "#EADAC6",
    rgb: "234, 218, 198",
    label: "Soft Beige",
    image:
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Muted Brown",
    hex: "#907960",
    rgb: "144, 121, 96",
    label: "Muted Brown",
    image:
      "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Deep Olive",
    hex: "#474130",
    rgb: "71, 65, 48",
    label: "Deep Olive",
    image:
      "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Charcoal Black",
    hex: "#1F1F1A",
    rgb: "31, 31, 26",
    label: "Charcoal Black",
    image:
      "https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=800&q=80",
  },
];

export function ColorPaletteSection() {
  return (
    <section
      id="color-palette"
      className="w-full border-b border-[#1F1F1A]/15 bg-[#EADAC6]"
    >
      <div className="px-6 md:px-10 lg:px-16 py-12 lg:py-16">
        {/* Outer container card */}
        <div className="rounded-[26px] border border-[#1F1F1A]/40 bg-[#F3E4D1] px-6 md:px-10 lg:px-12 py-10 lg:py-12 shadow-[0_14px_40px_rgba(0,0,0,0.16)]">
          {/* Heading + intro */}
          <div className="text-center max-w-3xl mx-auto">
            <p className="text-xs uppercase tracking-[0.32em] text-[#5a4a3b] mb-2">
              Brand Colors
            </p>
            <h2
              className="text-[2.1rem] lg:text-[2.4rem] leading-tight font-normal"
              style={{ fontFamily: 'Zurse Fashion, "Times New Roman", serif' }}
            >
              Color Palette
            </h2>
            <div className="mx-auto mt-4 h-[2px] w-16 bg-[#1F1F1A]" />
            <p className="mt-5 text-sm leading-relaxed text-[#3f342a]">
              Our palette draws from raw natural textures – warm neutrals,
              grounded browns and deep, inky blacks. These tones should be used
              consistently across all touchpoints to maintain a cohesive and
              recognisable Iron Hide Co. presence.
            </p>
          </div>

          {/* Color cards */}
          <div className="mt-10 grid gap-6 md:gap-7 md:grid-cols-2 lg:grid-cols-4">
            {COLORS.map((c) => (
              <div
                key={c.name}
                className="flex flex-col gap-3 text-sm text-center"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[22px] border border-[#1F1F1A]/25 bg-[#EADAC6] shadow-[0_10px_26px_rgba(0,0,0,0.16)]">
                  {/* Split layout: image + solid color */}
                  <div className="absolute inset-0 grid grid-cols-[1.4fr_1fr]">
                    <div className="relative overflow-hidden">
                      <Image
                        src={c.image}
                        alt={c.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div
                      className="relative flex flex-col items-center justify-center gap-2 px-2"
                      style={{ backgroundColor: c.hex }}
                    >
                      <span className="text-[11px] font-medium tracking-[0.12em] uppercase text-[#1F1F1A]">
                        {c.label}
                      </span>
                      <span className="h-[1px] w-8 bg-[#1F1F1A]/60" />
                      <span className="text-[10px] text-[#1F1F1A]/80">
                        {c.hex.toLowerCase()}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="space-y-1 text-[11px] text-[#474130]">
                  <p>HEX: {c.hex.toLowerCase()}</p>
                  <p>RGB: {c.rgb}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
