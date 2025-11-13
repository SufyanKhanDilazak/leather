// app/components/BrandFooter.tsx
import * as React from "react";

export function BrandFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#1F1F1A] bg-[#1F1F1A] px-6 py-8 text-[#EADAC6]">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 md:flex-row md:items-center md:justify-between">
        {/* Brand block */}
        <div className="space-y-1 text-center md:text-left">
          <p className="text-xs md:text-sm font-medium tracking-[0.22em] uppercase">
            Iron Hide Co.
          </p>
          <p className="text-[11px] text-[#EADAC6]/75">
            Where heritage meets the modern frontier.
          </p>
        </div>

        {/* Center nav links */}
        <nav className="flex flex-wrap items-center justify-center gap-4 text-[11px] uppercase tracking-[0.2em] text-[#EADAC6]/80">
          {/* Replace the href number below with your real WhatsApp number, e.g. 923001234567 */}
          <a
            href="https://wa.me/923001234567"
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-transparent px-3 py-1 transition hover:border-[#EADAC6]/40 hover:bg-[#EADAC6]/10 hover:text-[#EADAC6]"
          >
            WhatsApp
          </a>
          <a
            href="https://instagram.com/"
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-transparent px-3 py-1 transition hover:border-[#EADAC6]/40 hover:bg-[#EADAC6]/10 hover:text-[#EADAC6]"
          >
            Instagram
          </a>
          <a
            href="https://facebook.com/"
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-transparent px-3 py-1 transition hover:border-[#EADAC6]/40 hover:bg-[#EADAC6]/10 hover:text-[#EADAC6]"
          >
            Facebook
          </a>
          <a
            href="#about"
            className="rounded-full border border-transparent px-3 py-1 transition hover:border-[#EADAC6]/40 hover:bg-[#EADAC6]/10 hover:text-[#EADAC6]"
          >
            About Us
          </a>
          <a
            href="#contact"
            className="rounded-full border border-transparent px-3 py-1 transition hover:border-[#EADAC6]/40 hover:bg-[#EADAC6]/10 hover:text-[#EADAC6]"
          >
            Contact
          </a>
        </nav>

        {/* Copyright */}
        <p className="text-[11px] text-[#EADAC6]/70 text-center md:text-right">
          © {year} Iron Hide Co. Brand Guidelines. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
