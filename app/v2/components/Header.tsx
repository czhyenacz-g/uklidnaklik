"use client";

import { useEffect, useState } from "react";
import { PhoneIcon } from "./icons";

const NAV_LINKS = [
  { href: "#services", label: "Služby" },
  { href: "#cenik", label: "Ceník" },
  { href: "#jak-to-funguje", label: "Jak to funguje" },
  { href: "#fotky", label: "Fotky" },
  { href: "#objednavka", label: "Poptávka" },
  { href: "#kontakt", label: "Kontakt" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={[
        "sticky top-0 z-40 transition-colors duration-300",
        scrolled || open ? "bg-white/80 backdrop-blur-md shadow-[0_1px_0_rgba(15,23,42,0.08)]" : "bg-white/30 backdrop-blur-sm",
      ].join(" ")}
    >
      <div className="page-container px-4 h-14 flex items-center gap-4">
        <a href="#uvod" className="flex items-center gap-1.5 font-black tracking-tight text-[#26313F] shrink-0">
          <span className="text-lg leading-none">✦</span>
          <span className="text-[15px]">Úklidovka<span className="text-[#1E8FA0]">TopTerka</span></span>
        </a>

        <nav className="hidden lg:flex items-center gap-1 mx-auto">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-full px-3 py-1.5 text-sm font-semibold text-slate-700 hover:text-slate-950 hover:bg-white/70 transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href="tel:+420734148215"
          className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#26313F] text-white text-sm font-bold px-4 py-2 shadow-sm transition hover:bg-[#1F2937] hover:-translate-y-0.5 shrink-0 ml-auto lg:ml-0"
        >
          <PhoneIcon className="text-white" /> 734 148 215
        </a>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Zavřít menu" : "Otevřít menu"}
          aria-expanded={open}
          className="lg:hidden ml-auto sm:ml-0 relative w-10 h-10 -mr-2 shrink-0 rounded-full hover:bg-white/60 transition"
        >
          <span className={`absolute left-2.5 right-2.5 h-0.5 bg-slate-900 rounded-full transition-all duration-200 ${open ? "top-[19px] rotate-45" : "top-[13px]"}`} />
          <span className={`absolute left-2.5 right-2.5 top-[19px] h-0.5 bg-slate-900 rounded-full transition-opacity duration-200 ${open ? "opacity-0" : ""}`} />
          <span className={`absolute left-2.5 right-2.5 h-0.5 bg-slate-900 rounded-full transition-all duration-200 ${open ? "top-[19px] -rotate-45" : "top-[25px]"}`} />
        </button>
      </div>

      {open && (
        <nav className="lg:hidden border-t border-slate-900/5 px-4 pt-2 pb-4 grid grid-cols-2 gap-2">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="rounded-2xl bg-white px-4 py-3 text-sm font-bold text-slate-900 shadow-sm active:scale-[0.98] transition"
            >
              {l.label}
            </a>
          ))}
          <a
            href="tel:+420734148215"
            onClick={() => setOpen(false)}
            className="col-span-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#26313F] text-white text-sm font-bold px-5 py-3.5 mt-1 shadow-sm"
          >
            <PhoneIcon className="text-white" /> Zavolat 734 148 215
          </a>
        </nav>
      )}
    </header>
  );
}
