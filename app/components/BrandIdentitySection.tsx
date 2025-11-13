// app/BrandIdentitySection.tsx
import * as React from "react";

export default function BrandIdentitySection() {
  return (
    <section
      id="identity"
      className="w-full border-b border-[#1F1F1A]/15 bg-[#EADAC6]"
    >
      <div className="px-6 md:px-10 lg:px-16 py-12 lg:py-16">

        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1.1fr)] items-stretch">

          {/* LEFT TEXT CARD */}
          <div className="rounded-[26px] border border-[#1F1F1A]/30 bg-[#F3E4D1] px-6 md:px-10 py-10 shadow-[0_12px_36px_rgba(0,0,0,0.14)] text-center lg:text-left flex flex-col justify-center">
            
            <p className="text-xs uppercase tracking-[0.32em] text-[#5a4a3b] mb-3">
              Brand Pillars
            </p>

            <h2
              className="text-[2.1rem] lg:text-[2.4rem] leading-tight font-normal mb-5"
              style={{ fontFamily: 'Zurse Fashion, "Times New Roman", serif' }}
            >
              Brand Identity
            </h2>

            <p className="text-sm leading-relaxed text-[#3f342a] max-w-2xl mx-auto lg:mx-0">
              Our brand identity is rooted in the art of craftsmanship and the
              spirit of innovation. From the precision of our logo to the warmth
              of our tones, every element tells a story of resilience, purpose,
              and timeless style.
              <br />
              <br />
              It’s where classic design meets modern attitude – confident,
              enduring and distinctly Iron Hide Co.
            </p>
          </div>

          {/* RIGHT LOGO BLOCK */}
          <div className="rounded-[26px] border border-[#1F1F1A] bg-[#151513] text-[#EADAC6] px-8 py-10 shadow-[0_18px_50px_rgba(0,0,0,0.45)] flex flex-col items-center justify-center text-center">
            
            <div className="mb-6 text-xs uppercase tracking-[0.3em] text-[#a5916f]">
              Primary Mark
            </div>

            <div
              className="text-[2rem] md:text-[2.4rem] lg:text-[2.8rem] leading-none font-normal"
              style={{ fontFamily: 'Zurse Fashion, "Times New Roman", serif' }}
            >
              Iron Hide Co.
            </div>

            <div className="mt-6 flex h-1.5 w-24 items-center justify-center rounded-full bg-[#EADAC6]/10">
              <span className="h-1 w-10 rounded-full bg-[#EADAC6]" />
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
