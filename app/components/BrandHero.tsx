// app/components/BrandHero.tsx
import * as React from "react";
import Image from "next/image";

export default function BrandHero() {
  return (
    <section
      id="overview"
      className="w-full border-b border-[#1F1F1A]/15 bg-[#EADAC6]"
    >
      <div className="px-6 md:px-10 lg:px-16 py-10 lg:py-14 space-y-6">
        {/* Top mini nav / badge row */}
        <div className="flex items-center justify-between gap-4 text-xs tracking-[0.18em] uppercase text-[#5a4a3b]">
        </div>

        {/* Full-width hero card with image + overlay text */}
        <div className="rounded-[28px] border border-[#1F1F1A]/50 bg-[#F3E4D1] shadow-[0_18px_60px_rgba(0,0,0,0.22)] overflow-hidden -mx-6 md:-mx-10 lg:-mx-16">
          <div className="relative h-[480px] md:h-[560px] lg:h-[720px]">
            {/* Background image */}
            <Image
              src="https://images.unsplash.com/photo-1543076447-215ad9ba6923?auto=format&fit=crop&w=1600&q=80"
              alt="Warm studio with leather jacket on mannequin"
              fill
              priority
              className="object-cover"
            />

            {/* Soft gradient for text readability */}
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(0,0,0,0.45),transparent_55%),linear-gradient(to_bottom,rgba(0,0,0,0.6),rgba(0,0,0,0.15),rgba(0,0,0,0.8))]" />

            {/* Overlay content */}
            <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 md:px-10 lg:px-16 text-center text-[#F3E4D1]">
              <p className="mb-3 text-[11px] md:text-xs uppercase tracking-[0.32em] text-[#e3c6a0]">
                Iron Hide Co.
              </p>

              <div className="space-y-4 md:space-y-5">
                <h1
                  className="text-[2.4rem] md:text-[3rem] lg:text-[3.4rem] leading-tight font-normal"
                  style={{
                    fontFamily: 'Zurse Fashion, "Times New Roman", serif',
                  }}
                >
                  Brand
                  <br />
                  Guidelines
                </h1>

                <p className="mx-auto max-w-2xl text-xs md:text-sm leading-relaxed text-[#F7E9D7]">
                  A refined visual system for a leather goods brand that blends
                  heritage craftsmanship with modern sensibility. These
                  guidelines align logo, color, typography, and imagery into one
                  cohesive story.
                </p>
              </div>

              <div className="mt-6 flex items-center gap-3 text-[11px] md:text-xs text-[#e3c6a0]/90">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#1F1F1A]/65 px-3 py-1 border border-[#F3E4D1]/25">
                  <span className="h-1 w-1 rounded-full bg-[#F3E4D1]" />
                  Visual Identity
                </span>
                <span className="hidden sm:inline">
                  Logos · Color · Typography · Imagery · Voice
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
