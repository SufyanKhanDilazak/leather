"use client";

import * as React from "react";
import { CheckCircle2, XCircle } from "lucide-react";

export function DosDontsSection() {
  return (
    <section
      id="dos-donts"
      className="w-full border-b border-[#1F1F1A]/15 bg-[#EADAC6]"
    >
      <div className="px-6 md:px-10 lg:px-16 py-12 lg:py-16">

        {/* Outer Card */}
        <div className="rounded-[26px] border border-[#1F1F1A]/40 bg-[#F3E4D1] px-6 md:px-10 lg:px-12 py-10 lg:py-12 shadow-[0_14px_40px_rgba(0,0,0,0.16)]">

          {/* Heading */}
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs uppercase tracking-[0.32em] text-[#5a4a3b] mb-2">
              Brand Usage
            </p>
            <h2
              className="text-[2.1rem] lg:text-[2.4rem] leading-tight font-normal"
              style={{ fontFamily: 'Zurse Fashion, "Times New Roman", serif' }}
            >
              Do’s & Don’ts
            </h2>
            <div className="mx-auto mt-4 h-[2px] w-16 bg-[#1F1F1A]" />
          </div>

          {/* Content Grid */}
          <div className="grid gap-12 md:grid-cols-[1fr_0.1fr_1fr] items-start">

            {/* DOs */}
            <div className="space-y-6">
              <h3
                className="text-center md:text-left text-3xl md:text-4xl"
                style={{ fontFamily: 'Zurse Fashion, "Times New Roman", serif' }}
              >
                Do’s
              </h3>

              <DoItem title="Use Official Color Palette" />
              <DoItem title="Typography Consistency" />
              <DoItem title="Follow Imagery Style" />
              <DoItem title="Consistent Messaging" />
            </div>

            {/* Divider */}
            <div className="hidden md:flex items-start justify-center pt-2">
              <div className="h-full w-px bg-[#1F1F1A]/25" />
            </div>

            {/* DON’Ts */}
            <div className="space-y-6">
              <h3
                className="text-center md:text-left text-3xl md:text-4xl"
                style={{ fontFamily: 'Zurse Fashion, "Times New Roman", serif' }}
              >
                Don’ts
              </h3>

              <DontItem title="Modify the Logo" />
              <DontItem title="Typography Inconsistency" />
              <DontItem title="Inappropriate Color Usage" />
              <DontItem title="Conflicting Messages" />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

/* ----------------------- ITEMS ----------------------- */

function DoItem({ title }: { title: string }) {
  return (
    <div className="flex gap-4 items-start">
      <CheckCircle2 className="h-6 w-6 text-[#907960] mt-1" />
      <div className="space-y-1 text-sm">
        <p className="font-semibold text-[#1F1F1A]">{title}</p>
        <p className="text-[#474130] text-xs leading-relaxed">
          Always align with the official color, type, and imagery guidelines.
        </p>
      </div>
    </div>
  );
}

function DontItem({ title }: { title: string }) {
  return (
    <div className="flex gap-4 items-start">
      <XCircle className="h-6 w-6 text-[#1F1F1A] mt-1" />
      <div className="space-y-1 text-sm">
        <p className="font-semibold text-[#1F1F1A]">{title}</p>
        <p className="text-[#474130] text-xs leading-relaxed">
          Avoid introducing elements that distort or break the brand system.
        </p>
      </div>
    </div>
  );
}
