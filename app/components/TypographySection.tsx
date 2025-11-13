// app/TypographySection.tsx
import * as React from "react";

export function TypographySection() {
  return (
    <section
      id="typography"
      className="w-full border-b border-[#1F1F1A]/15 bg-[#EADAC6]"
    >
      <div className="px-6 md:px-10 lg:px-16 py-12 lg:py-16">

        {/* Outer premium card */}
        <div className="rounded-[26px] border border-[#1F1F1A]/40 bg-[#F3E4D1] px-6 md:px-10 lg:px-12 py-10 lg:py-12 shadow-[0_14px_40px_rgba(0,0,0,0.16)]">

          {/* Heading & intro */}
          <div className="text-center max-w-3xl mx-auto mb-10">
            <p className="text-xs uppercase tracking-[0.32em] text-[#5a4a3b] mb-2">
              Typography
            </p>
            <h2
              className="text-[2.1rem] lg:text-[2.4rem] leading-tight font-normal"
              style={{ fontFamily: 'Zurse Fashion, "Times New Roman", serif' }}
            >
              Our Typeface System
            </h2>
            <div className="mx-auto mt-4 h-[2px] w-16 bg-[#1F1F1A]" />
            <p className="mt-5 text-sm leading-relaxed text-[#3f342a]">
              Typography plays a vital role in expressing the voice and character 
              of Iron Hide Co. Our chosen font delivers a balance of heritage and 
              modern elegance, ensuring clarity, warmth, and identity across all usage.
            </p>
          </div>

          {/* Content Grid */}
          <div className="grid gap-10 lg:gap-16 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] items-start">

            {/* Left: Typeface Showcase */}
            <div className="text-center lg:text-left">
              <p className="text-xs uppercase tracking-[0.26em] text-[#474130]">
                Primary Typeface
              </p>

              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#1F1F1A] mx-auto lg:mx-0">
                Our primary typeface establishes a confident tone — refined, 
                expressive and distinct. Use it for headlines, brand marks 
                and important statements to reinforce visual identity.
              </p>

              <p
                className="mt-10 text-4xl md:text-6xl lg:text-7xl leading-none"
                style={{ fontFamily: 'Zurse Fashion, "Times New Roman", serif' }}
              >
                Sample Text
              </p>

              <p className="mt-6 text-sm text-[#474130]">Regular</p>
            </div>

            {/* Right Column: Metadata + Alphabet */}
            <div className="flex flex-col items-center lg:items-end gap-8 text-sm text-[#1F1F1A]">

              <div className="text-center lg:text-right">
                <p
                  className="text-xl"
                  style={{ fontFamily: 'Zurse Fashion, "Times New Roman", serif' }}
                >
                  Zurse Fashion
                </p>
                <p className="text-xs text-[#474130] mt-1">Demo Typeface</p>
              </div>

              <div className="space-y-2 text-xs leading-relaxed text-[#474130] text-center lg:text-right">
                <p>ABCDEFGHIJKLMNOPQRSTUVWXYZ</p>
                <p>abcdefghijklmnopqrstuvwxyz</p>
                <p>1234567890&%$!-</p>
              </div>

            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
