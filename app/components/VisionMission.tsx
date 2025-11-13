"use client";

import * as React from "react";
import Image from "next/image";

export function VisionMission() {
  return (
    <section className="bg-[#EADAC6] text-[#1F1F1A] border-t border-[#1F1F1A]/15">
      <div className="px-6 md:px-10 lg:px-16 py-12 lg:py-16 space-y-10 lg:space-y-12">
        {/* ================= VISION ================= */}
        <div
          id="vision"
          className="rounded-[26px] border border-[#1F1F1A] overflow-hidden shadow-[0_14px_40px_rgba(0,0,0,0.22)]"
        >
          <div className="grid md:grid-cols-[minmax(0,1.1fr)_minmax(0,1.1fr)]">
            {/* Left: dark text panel */}
            <div className="bg-[#11100E] px-6 py-10 md:px-10 md:py-12 flex flex-col items-center md:items-start justify-center text-[#EADAC6]">
              <div className="space-y-4 text-center md:text-left max-w-xl">
                <p className="text-[11px] uppercase tracking-[0.32em] text-[#b59b73]">
                  Brand Direction
                </p>
                <h3
                  className="text-3xl md:text-4xl leading-tight"
                  style={{
                    fontFamily: 'Zurse Fashion, "Times New Roman", serif',
                  }}
                >
                  Vision
                </h3>
                <p className="text-sm leading-relaxed text-[#F3E4D1]/92">
                  To create innovative and timeless fashion pieces that empower
                  individuals to make a statement and celebrate their
                  individuality. To continuously push the boundaries of
                  creativity and craftsmanship, delivering exceptional quality
                  and design in every product. To cultivate a supportive and
                  inclusive fashion community where everyone feels valued,
                  respected, and encouraged to explore their personal style.
                </p>
              </div>
            </div>

            {/* Right: cream image */}
            <div className="relative bg-[#EADAC6] h-[260px] md:h-[320px] lg:h-[360px]">
              <Image
                src="https://images.unsplash.com/photo-1530023367847-a683933f4172?auto=format&fit=crop&w=1200&q=80"
                alt="Workshop wall with leather rolls"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* ================= MISSION ================= */}
        <div
          id="mission"
          className="rounded-[26px] border border-[#1F1F1A] overflow-hidden shadow-[0_14px_40px_rgba(0,0,0,0.22)]"
        >
          <div className="grid md:grid-cols-[minmax(0,1.1fr)_minmax(0,1.1fr)]">
            {/* Left: cream image */}
            <div className="relative bg-[#EADAC6] h-[260px] md:h-[320px] lg:h-[360px]">
              <Image
                src="https://images.unsplash.com/photo-1600093463592-9f61807aef11?auto=format&fit=crop&w=1200&q=80"
                alt="Leather embossing detail"
                fill
                className="object-cover"
              />
            </div>

            {/* Right: dark text panel */}
            <div className="bg-[#151310] px-6 py-10 md:px-10 md:py-12 flex flex-col items-center md:items-start justify-center text-[#EADAC6]">
              <div className="space-y-4 text-center md:text-left max-w-xl">
                <p className="text-[11px] uppercase tracking-[0.32em] text-[#b59b73]">
                  Brand Commitment
                </p>
                <h3
                  className="text-3xl md:text-4xl leading-tight"
                  style={{
                    fontFamily: 'Zurse Fashion, "Times New Roman", serif',
                  }}
                >
                  Mission
                </h3>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#F3E4D1]/92">
                  <li>
                    • To design timeless fashion that merges elegance and
                    individuality, empowering people to express their true
                    selves with confidence.
                  </li>
                  <li>
                    • To redefine craftsmanship through precision, creativity,
                    and attention to every detail in pursuit of enduring
                    quality.
                  </li>
                  <li>
                    • To foster a global community that celebrates authenticity,
                    inclusivity, and the art of self-expression.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
