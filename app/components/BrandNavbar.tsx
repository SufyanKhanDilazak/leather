"use client";

import * as React from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";

const NAV_ITEMS = [
  { label: "Overview", href: "#overview" },
  { label: "Vision", href: "#vision" },
  { label: "Mission", href: "#mission" },
  { label: "Intro", href: "#brand-intro" },
  { label: "Identity", href: "#brand-identity" },
  { label: "Colors", href: "#color-palette" },
  { label: "Type", href: "#typography" },
  { label: "Imagery", href: "#imagery" },
  { label: "Voice", href: "#voice-tone" },
  { label: "Rules", href: "#dos-donts" },
];

export function BrandNavbar() {
  const [isScrolled, setIsScrolled] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b border-black/40 bg-[#1F1F1A] text-[#EADAC6] transition-all duration-300 ${
        isScrolled ? "bg-[#1F1F1A]/95 backdrop-blur-md" : ""
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3">
        {/* Left: hamburger + wordmark */}
        <div className="flex items-center gap-3">
          <div className="lg:hidden">
            <NavSheet />
          </div>

          <Link href="#overview" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded bg-[#EADAC6] text-[10px] font-semibold tracking-[0.26em] text-[#1F1F1A]">
              IH
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-[11px] font-medium uppercase tracking-[0.24em] whitespace-nowrap">
                Iron Hide Co.
              </span>
              <span className="text-[10px] text-[#EADAC6]/70">Brand · 2025</span>
            </div>
          </Link>
        </div>

        {/* Center nav – desktop */}
        <nav className="hidden flex-1 items-center justify-center gap-4 lg:flex">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#EADAC6]/75 whitespace-nowrap transition-colors duration-200 hover:text-[#EADAC6]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right CTA – desktop */}
        <div className="hidden items-center lg:flex">
          <Button
            variant="outline"
            className="rounded-full border-[#EADAC6]/60 bg-transparent px-4 py-2 text-[11px] font-medium uppercase tracking-[0.2em] text-[#EADAC6] hover:bg-[#EADAC6] hover:text-[#1F1F1A]"
          >
            Brand PDF
          </Button>
        </div>

        {/* Spacer on mobile to balance layout */}
        <div className="lg:hidden w-9" />
      </div>
    </header>
  );
}

function NavSheet() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <button
          aria-label="Open navigation"
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#EADAC6]/30 bg-[#1F1F1A] text-[#EADAC6] shadow-sm transition-all duration-200 hover:bg-[#EADAC6]/10"
        >
          <Menu className="h-4 w-4" />
        </button>
      </SheetTrigger>
      <SheetContent
        side="left"
        className="flex flex-col gap-4 bg-[#1F1F1A] text-[#EADAC6]"
      >
        <SheetHeader className="mt-2">
          <SheetTitle className="text-xs font-medium uppercase tracking-[0.24em] text-[#EADAC6]/80">
            Iron Hide Co.
          </SheetTitle>
        </SheetHeader>

        <nav className="mt-4 flex flex-col gap-1">
          {NAV_ITEMS.map((item) => (
            <SheetClose asChild key={item.href}>
              <Link
                href={item.href}
                className="rounded-md px-2 py-2 text-sm font-medium tracking-wide text-[#EADAC6] hover:bg-[#EADAC6]/10"
              >
                {item.label}
              </Link>
            </SheetClose>
          ))}
        </nav>

        <div className="mt-auto border-t border-[#EADAC6]/15 pt-4">
          <SheetClose asChild>
            <Button className="w-full rounded-full bg-[#EADAC6] text-[11px] font-medium uppercase tracking-[0.2em] text-[#1F1F1A] hover:bg-[#EADAC6]/90">
              Brand PDF
            </Button>
          </SheetClose>
        </div>
      </SheetContent>
    </Sheet>
  );
}
