import * as React from "react";

const TAGS = [
  { label: "Inspirational", tone: "outline" },
  { label: "Energetic", tone: "dark" },
  { label: "Exclusive", tone: "brown" },
  { label: "Friendly", tone: "dark" },
  { label: "Stylish", tone: "brown" },
  { label: "Authentic", tone: "outline" },
  { label: "Playful", tone: "outline" },
];

export function VoiceToneSection() {
  return (
    <section
      id="voice-tone"
      className="mx-auto max-w-7xl border-t border-[#1F1F1A]/40 bg-[#EADAC6] px-6 py-16 md:py-20 text-[#1F1F1A]"
    >
      <div className="relative">
        {/* faint background shape */}
        <div className="pointer-events-none absolute inset-y-0 left-[-10%] w-1/2 opacity-15">
          <div className="h-full w-full bg-[#DFC9AA]" />
        </div>

        <div className="relative space-y-4 text-center md:space-y-6">
          <h3
            className="text-3xl md:text-4xl"
            style={{ fontFamily: 'Zurse Fashion, "Times New Roman", serif' }}
          >
            Voice &amp; Tone
          </h3>
          <p className="mx-auto max-w-2xl text-sm leading-relaxed text-[#1F1F1A]">
            Our brand voice is confident, authentic, and approachable, reflecting
            our commitment to craftsmanship, quality, and meaningful connections.
            Our tone adjusts to suit the context and audience while staying true
            to the brand identity.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 md:gap-6">
            {TAGS.map((tag) => {
              const base =
                "flex h-16 min-w-[140px] items-center justify-center rounded-full border text-sm font-semibold";
              let classes = "";
              if (tag.tone === "dark") {
                classes = "border-[#1F1F1A] bg-[#1F1F1A] text-[#EADAC6]";
              } else if (tag.tone === "brown") {
                classes = "border-[#907960] bg-[#907960] text-[#EADAC6]";
              } else {
                classes =
                  "border-[#1F1F1A] bg-transparent text-[#1F1F1A]";
              }
              return (
                <div key={tag.label} className={`${base} ${classes}`}>
                  {tag.label}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
