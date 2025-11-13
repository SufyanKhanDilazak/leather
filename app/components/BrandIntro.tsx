// app/BrandIntro.tsx
import * as React from "react";

export default function BrandIntro() {
  return (
    <section
      id="intro"
      className="w-full border-b border-[#1F1F1A]/15 bg-[#EADAC6]"
    >
      <div className="px-6 md:px-10 lg:px-16 py-12 lg:py-16">
        <div className="rounded-[26px] border border-[#1F1F1A]/40 bg-[#F3E4D1] px-6 md:px-10 lg:px-12 py-10 lg:py-12 shadow-[0_14px_40px_rgba(0,0,0,0.16)]">
          
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1.2fr)] items-start">

            {/* Left heading block */}
            <div className="space-y-4 text-center lg:text-left">
              <p className="text-xs uppercase tracking-[0.32em] text-[#5a4a3b]">
                Iron Hide Co.
              </p>
              <h2
                className="text-[2.1rem] lg:text-[2.5rem] leading-tight font-normal"
                style={{ fontFamily: 'Zurse Fashion, "Times New Roman", serif' }}
              >
                Brand Introduction
              </h2>
              <div className="mx-auto lg:mx-0 h-[2px] w-16 bg-[#1F1F1A]" />
            </div>

            {/* Right body copy */}
            <p className="text-sm leading-relaxed text-[#3f342a] max-w-2xl text-center lg:text-left mx-auto lg:mx-0">
              Iron Hide Co. is built for those who value strength, authenticity
              and timeless craftsmanship. We create leather goods that blend
              heritage with modern design – pieces made to last a lifetime and
              carry stories worth remembering. Every detail, from stitching to
              packaging, is crafted to feel warm, enduring and confidently
              minimal.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
