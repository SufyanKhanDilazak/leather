import * as React from "react";

export function OurLogoSection() {
  return (
    <section
      id="our-logo"
      className="mx-auto max-w-7xl border-t border-[#1F1F1A]/30 bg-[#EADAC6] px-6 py-16 md:py-20 text-[#1F1F1A]"
    >
      <div className="grid gap-10 md:grid-cols-[1.2fr_1.4fr]">
        {/* Heading & description */}
        <div>
          <h3 className="font-zurse text-3xl md:text-4xl">Our Logo</h3>
          <p className="mt-5 text-sm leading-relaxed text-[#1F1F1A]">
            Our logo is the core symbol of Iron Hide Co.’s identity — a mark of
            craftsmanship, confidence, and timeless design. It should always be
            used with respect to brand guidelines, ensuring proper color usage,
            clear space, and consistent scale to maintain its integrity.
          </p>
        </div>

        {/* Three logo blocks */}
        <div className="grid gap-6 md:grid-cols-3">
          {/* Symbol */}
          <div className="flex flex-col items-center gap-3 text-sm">
            <div className="flex aspect-[4/3] w-full items-center justify-center bg-[#474130]">
              <span className="text-3xl font-semibold tracking-[0.3em] text-[#EADAC6]">
                H
              </span>
            </div>
            <p className="text-xs text-[#474130]">Symbol</p>
          </div>

          {/* Wordmark */}
          <div className="flex flex-col items-center gap-3 text-sm">
            <div className="flex aspect-[4/3] w-full items-center justify-center bg-[#907960]">
              <span className="font-zurse text-2xl text-[#EADAC6]">
                Iron Hide Co.
              </span>
            </div>
            <p className="text-xs text-[#474130]">Wordmark</p>
          </div>

          {/* Main logo */}
          <div className="flex flex-col items-center gap-3 text-sm">
            <div className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-2 bg-[#1F1F1A]">
              <span className="text-base font-semibold tracking-[0.3em] text-[#EADAC6]">
                H
              </span>
              <span className="font-zurse text-xl text-[#EADAC6]">
                Iron Hide Co.
              </span>
            </div>
            <p className="text-xs text-[#474130]">Main Logo</p>
          </div>
        </div>
      </div>
    </section>
  );
}
