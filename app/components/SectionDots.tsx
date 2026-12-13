"use client";

import { useEffect, useState } from "react";

const SECTIONS = [
  { id: "uvod", label: "Úvod" },
  { id: "services", label: "Služby" },
  { id: "cenik", label: "Ceník" },
  { id: "jak-to-funguje", label: "Jak to funguje" },
  { id: "fotky", label: "Fotky" },
  { id: "objednavka", label: "Poptávka" },
  { id: "kontakt", label: "Kontakt" },
];

/** Tečky po pravé straně na mobilu: ukazují, kde v obsahu jsem, a umí skočit na sekci. */
export default function SectionDots() {
  const [active, setActive] = useState("uvod");

  useEffect(() => {
    const els = SECTIONS.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <nav
      aria-label="Sekce stránky"
      className="lg:hidden fixed right-0 top-1/2 -translate-y-1/2 z-30 flex flex-col gap-1"
    >
      {SECTIONS.map((s) => {
        const on = s.id === active;
        return (
          <a
            key={s.id}
            href={`#${s.id}`}
            aria-label={s.label}
            aria-current={on ? "true" : undefined}
            className="px-1 py-1.5 flex items-center justify-center"
          >
            <span
              className={[
                "block rounded-full transition-all duration-300",
                on ? "w-1.5 h-4 bg-[#26313F]" : "w-1.5 h-1.5 bg-white/90 shadow-sm",
              ].join(" ")}
            />
          </a>
        );
      })}
    </nav>
  );
}
