"use client";

import { useState, useEffect, useCallback } from "react";
import content from "../../../data/content.json";

type GalleryItem = { src: string; alt: string; caption: string };

export default function Gallery() {
  const items: GalleryItem[] = content.gallery;
  const [selected, setSelected] = useState<GalleryItem | null>(null);

  const close = useCallback(() => setSelected(null), []);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [selected, close]);

  return (
    <>
      <div id="fotky" className="v2-card p-6 sm:p-8 lg:h-full">
        <span className="v2-eyebrow !bg-[#E6F7FA] !border-[#3EC1D3]/30 mb-3">Fotky</span>
        <h3 className="text-2xl font-black tracking-tight text-[#26313F] mb-1">Fotky z úklidu</h3>
        <p className="text-slate-500 text-sm mb-5">Ukázka prostředí, čistoty a kvality naší práce.</p>

        <div className="grid grid-cols-3 lg:grid-cols-2 xl:grid-cols-3 gap-2 sm:gap-2.5">
          {items.slice(0, 6).map((img, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setSelected(img)}
              className="group rounded-2xl overflow-hidden bg-white border border-slate-100 text-left shadow-sm transition hover:shadow-md hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#3EC1D3]/50"
            >
              <span className="block overflow-hidden aspect-[4/3] bg-slate-50">
                <img
                  src={img.src}
                  alt={img.alt}
                  width={240}
                  height={180}
                  loading="lazy"
                  className="w-full h-full object-cover transition duration-300 group-hover:scale-105"
                />
              </span>
              <span className="block px-2 py-1.5 text-[11px] font-bold text-slate-700 truncate">{img.caption}</span>
            </button>
          ))}
        </div>

        <p className="mt-4 text-center text-[11px] text-slate-400 italic">
          Demo placeholdery — brzy nahradíme reálnými fotkami
        </p>
      </div>

      {selected && (
        <div
          className="lightbox-backdrop"
          onClick={close}
          role="dialog"
          aria-modal="true"
          aria-label={selected.caption}
        >
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button className="lightbox-close" onClick={close} aria-label="Zavřít">
              ✕
            </button>
            <img src={selected.src} alt={selected.alt} className="lightbox-img" />
            <p className="lightbox-caption">{selected.caption}</p>
          </div>
        </div>
      )}
    </>
  );
}
