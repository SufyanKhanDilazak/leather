// app/ImagerySection.tsx
import * as React from "react";
import Image from "next/image";

const IMAGES = [
  "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1528701800489-20be3c30c1d5?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1523895665936-7bfe172b757d?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1523205565295-f8e91625443c?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1514986888952-8cd320577b68?auto=format&fit=crop&w=1200&q=80",
];

export default function ImagerySection() {
  return (
    <section
      id="imagery"
      className="w-full border-b border-[#1F1F1A]/15 bg-[#EADAC6]"
    >
      <div className="px-6 md:px-10 lg:px-16 py-12 lg:py-16">
        {/* Outer card */}
        <div className="rounded-[26px] border border-[#1F1F1A]/40 bg-[#F3E4D1] px-6 md:px-10 lg:px-12 py-10 lg:py-12 shadow-[0_14px_40px_rgba(0,0,0,0.16)]">
          {/* Heading + intro */}
          <div className="text-center max-w-3xl mx-auto mb-10">
            <p className="text-xs uppercase tracking-[0.32em] text-[#5a4a3b] mb-2">
              Photography
            </p>
            <h2
              className="text-[2.1rem] lg:text-[2.4rem] leading-tight font-normal"
              style={{ fontFamily: 'Zurse Fashion, "Times New Roman", serif' }}
            >
              Imagery Style
            </h2>
            <div className="mx-auto mt-4 h-[2px] w-16 bg-[#1F1F1A]" />
            <p className="mt-5 text-sm leading-relaxed text-[#3f342a]">
              Imagery should feel warm, tactile and intimate – highlighting
              material, craftsmanship and subtle styling details. Prefer natural
              light, soft shadows and a slightly cinematic mood that supports
              the timeless character of Iron Hide Co.
            </p>
          </div>

          {/* 6-image layout */}
          <div className="grid gap-4 md:gap-5 lg:gap-6">
            {/* Top row: big left + 3 right */}
            <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1.3fr)] gap-4 md:gap-5 lg:gap-6">
              {/* Tall left image */}
              <div className="relative h-[260px] md:h-[320px] lg:h-[380px] rounded-[22px] overflow-hidden border border-[#1F1F1A]/35 bg-[#D8C6AF] shadow-[0_10px_26px_rgba(0,0,0,0.14)]">
                <Image
                  src={IMAGES[0]}
                  alt="Leather jacket with logo"
                  fill
                  className="object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
                <span className="absolute left-4 bottom-4 text-[11px] tracking-[0.14em] uppercase text-[#F3E4D1] bg-black/45 px-3 py-1 rounded-full border border-white/15">
                  Hero Mood
                </span>
              </div>

              {/* Right 3-image grid */}
              <div className="grid grid-cols-2 grid-rows-2 gap-4 md:gap-5 lg:gap-6">
                <div className="relative col-span-2 h-[160px] md:h-[180px] rounded-[22px] overflow-hidden border border-[#1F1F1A]/35 bg-[#D8C6AF] shadow-[0_8px_22px_rgba(0,0,0,0.14)]">
                  <Image
                    src={IMAGES[1]}
                    alt="Side profile jacket detail"
                    fill
                    className="object-cover"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/28 via-transparent to-transparent" />
                  <span className="absolute left-4 bottom-4 text-[11px] tracking-[0.14em] uppercase text-[#F3E4D1]">
                    Detail Focus
                  </span>
                </div>

                <div className="relative h-[150px] md:h-[160px] rounded-[22px] overflow-hidden border border-[#1F1F1A]/35 bg-[#D8C6AF]">
                  <Image
                    src={IMAGES[2]}
                    alt="Leather bag still life"
                    fill
                    className="object-cover"
                  />
                </div>

                <div className="relative h-[150px] md:h-[160px] rounded-[22px] overflow-hidden border border-[#1F1F1A]/35 bg-[#D8C6AF]">
                  <Image
                    src={IMAGES[3]}
                    alt="Person holding leather bag"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Bottom row: 2 wide images */}
            <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1.1fr)] gap-4 md:gap-5 lg:gap-6">
              <div className="relative h-[190px] md:h-[220px] lg:h-[240px] rounded-[22px] overflow-hidden border border-[#1F1F1A]/35 bg-[#D8C6AF] shadow-[0_8px_22px_rgba(0,0,0,0.14)]">
                <Image
                  src={IMAGES[4]}
                  alt="Storefront signage"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="relative h-[190px] md:h-[220px] lg:h-[240px] rounded-[22px] overflow-hidden border border-[#1F1F1A]/35 bg-[#D8C6AF] shadow-[0_8px_22px_rgba(0,0,0,0.14)]">
                <Image
                  src={IMAGES[5]}
                  alt="Wallet and jewellery still life"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
