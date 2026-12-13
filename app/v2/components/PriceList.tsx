"use client";

import { useRef, useState } from "react";
import SectionHeading from "./SectionHeading";

type PriceItem = { label: string; price: string };
type PriceGroup = { title: string; icon: string; items: PriceItem[] };

const PRICE_GROUPS: PriceGroup[] = [
  {
    title: "Běžný úklid",
    icon: "🧼",
    items: [
      { label: "Domácnost", price: "od 400 Kč/h osoba" },
      { label: "Nekomerční prostor", price: "od 300 Kč/h osoba" },
    ],
  },
  {
    title: "Generální úklid",
    icon: "🧹",
    items: [
      { label: "Domácnost", price: "od 500 Kč/h osoba" },
      { label: "Nekomerční prostor", price: "od 400 Kč/h osoba" },
    ],
  },
  {
    title: "Okna",
    icon: "🪟",
    items: [
      { label: "Pravidelné mytí oken včetně rámu (jedna strana)", price: "od 35 Kč/m²" },
      { label: "Mytí výloh včetně rámů a parapetů", price: "od 40 Kč/m²" },
      { label: "Generální mytí oken včetně rámu (jedna strana)", price: "od 50 Kč/m²" },
      { label: "Žaluzie vnitřní", price: "od 30 Kč/kus" },
      { label: "Žaluzie venkovní", price: "500 Kč/h osoba" },
    ],
  },
  {
    title: "Pára a tepování",
    icon: "🌡️",
    items: [
      { label: "Mytí parním čističem Morafit 160 °C", price: "od 1 000 Kč/h" },
      { label: "Tepování sedaček a gaučů", price: "300 Kč/sedací místo" },
      { label: "Tepování koberců, běžně znečištěný", price: "od 50 Kč" },
      { label: "Tepování koberců, silně znečištěný", price: "od 80 Kč" },
    ],
  },
];

function PriceCard({ group }: { group: PriceGroup }) {
  return (
    <div className="v2-card p-4 sm:p-7 lg:h-full flex flex-col">
      <div className="flex items-center gap-3 mb-3 sm:mb-4">
        <span className="v2-icon w-10 h-10 sm:w-11 sm:h-11 text-xl">{group.icon}</span>
        <h3 className="text-lg font-black text-[#26313F]">{group.title}</h3>
      </div>
      <ul className="divide-y divide-dashed divide-slate-200">
        {group.items.map((item) => (
          <li key={item.label} className="flex items-center justify-between gap-3 py-2 sm:py-2.5 first:pt-0 last:pb-0">
            <span className="text-[13px] sm:text-sm text-slate-600 leading-snug">{item.label}</span>
            <span className="shrink-0 rounded-full bg-[#E6F7FA] px-2.5 py-1 text-[13px] font-bold text-[#26313F] whitespace-nowrap">
              {item.price}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function PriceList() {
  const scroller = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  const onScroll = () => {
    const el = scroller.current;
    if (!el) return;
    setIndex(Math.round(el.scrollLeft / (el.scrollWidth / PRICE_GROUPS.length)));
  };

  const goTo = (i: number) => {
    const el = scroller.current;
    const card = el?.children[i] as HTMLElement | undefined;
    if (el && card) el.scrollTo({ left: card.offsetLeft - el.offsetLeft - 16, behavior: "smooth" });
  };

  return (
    <section id="cenik" className="flex-1 flex flex-col justify-center pt-5 lg:pt-14 lg:pb-10 lg:px-4">
      <div className="page-container">
        <div className="px-4 lg:px-0">
          <SectionHeading
            eyebrow="Ceník"
            title="Férové ceny"
            text="Cenu stálých úklidů nastavíme individuálně dle potřeb klienta."
          />
        </div>

        {/* Mobil: karty vedle sebe, listuje se prstem do strany. Desktop: mřížka 2×2. */}
        <div
          ref={scroller}
          onScroll={onScroll}
          className="v2-hscroll flex items-start lg:items-stretch lg:grid lg:grid-cols-2 gap-3 lg:gap-6 overflow-x-auto lg:overflow-visible snap-x snap-mandatory px-4 lg:px-0 pb-2 scroll-px-4"
        >
          {PRICE_GROUPS.map((group) => (
            <div key={group.title} className="snap-center shrink-0 w-[85%] sm:w-[60%] lg:w-auto">
              <PriceCard group={group} />
            </div>
          ))}
        </div>

        <div className="lg:hidden mt-2 flex items-center justify-center gap-1.5" role="tablist" aria-label="Části ceníku">
          {PRICE_GROUPS.map((g, i) => (
            <button
              key={g.title}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={g.title}
              onClick={() => goTo(i)}
              className="p-1"
            >
              <span className={`block h-2 rounded-full transition-all ${i === index ? "w-6 bg-[#26313F]" : "w-2 bg-white/80"}`} />
            </button>
          ))}
        </div>
        <p className="lg:hidden [@media(max-height:720px)]:hidden text-center text-[11px] font-semibold text-slate-800/70">Posuňte do strany pro další ceny →</p>
      </div>
    </section>
  );
}
