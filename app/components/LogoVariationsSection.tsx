import * as React from "react";

export function LogoVariationsSection() {
  return (
    <section
      id="logo-variations"
      className="mx-auto max-w-7xl border-t border-[#1F1F1A]/30 bg-[#EADAC6] px-6 pb-16 pt-10 text-[#1F1F1A]"
    >
      <div className="grid h-[320px] w-full grid-cols-2 grid-rows-2 border border-[#1F1F1A]/15">
        {/* Top left – beige */}
        <LogoPanel bg="#EADAC6" iconColor="#1F1F1A" textColor="#1F1F1A" />

        {/* Top right – brown */}
        <LogoPanel bg="#907960" iconColor="#EADAC6" textColor="#EADAC6" />

        {/* Bottom left – deep olive */}
        <LogoPanel bg="#474130" iconColor="#EADAC6" textColor="#EADAC6" />

        {/* Bottom right – black */}
        <LogoPanel bg="#1F1F1A" iconColor="#EADAC6" textColor="#EADAC6" />
      </div>
    </section>
  );
}

function LogoPanel({
  bg,
  iconColor,
  textColor,
}: {
  bg: string;
  iconColor: string;
  textColor: string;
}) {
  return (
    <div
      className="flex flex-col items-center justify-center gap-3 px-4"
      style={{ backgroundColor: bg }}
    >
      <span
        className="font-zurse text-2xl md:text-3xl"
        style={{ color: textColor }}
      >
        Iron Hide Co.
      </span>
      <div className="flex h-8 w-6 items-center justify-center rounded bg-transparent border border-current/30">
        <span
          className="text-[10px] tracking-[0.28em]"
          style={{ color: iconColor }}
        >
          H
        </span>
      </div>
    </div>
  );
}
