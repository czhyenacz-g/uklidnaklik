"use client";

import { useEffect, useRef } from "react";
import { VARIANTS } from "./variants";

function play(v: HTMLVideoElement) {
  v.play().catch(() => {});
}

function restart(v: HTMLVideoElement) {
  v.currentTime = 0;
  play(v);
}

/** Počká, až je video připravené k přehrání (nejdéle 5 s, ať jedno pomalé nezdrží ostatní). */
function whenReady(v: HTMLVideoElement): Promise<void> {
  if (v.readyState >= 3) return Promise.resolve();
  return new Promise((resolve) => {
    const done = () => resolve();
    v.addEventListener("canplay", done, { once: true });
    setTimeout(done, 5000);
    v.preload = "auto";
    v.load();
  });
}

export default function AnimationGallery() {
  const videos = useRef<HTMLVideoElement[]>([]);

  // Každá animace se sama spustí jednou, když se poprvé objeví na obrazovce.
  // Stahuje se až tehdy (preload="none"), do té doby je vidět plakátek.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          io.unobserve(e.target);
          play(e.target as HTMLVideoElement);
        }
      },
      { threshold: 0.5 },
    );
    videos.current.forEach((v) => {
      v.muted = true; // pro iOS musí být vlastnost nastavená i v DOM
      io.observe(v);
    });
    return () => io.disconnect();
  }, []);

  async function playAll() {
    const all = videos.current;
    all.forEach((v) => {
      v.pause();
      v.currentTime = 0;
    });
    await Promise.all(all.map(whenReady));
    all.forEach(restart);
  }

  return (
    <>
      <div className="flex justify-center mb-12">
        <button type="button" onClick={playAll} className="btn-primary">
          ↻ Přehrát všechny
        </button>
      </div>

      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-14">
        {VARIANTS.map((id, i) => (
          <li key={id} id={id} className="scroll-mt-6 flex flex-col items-center">
            <a
              href={`#${id}`}
              className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-600 text-xl font-black text-white shadow-md shadow-red-900/20"
              aria-label={`Varianta ${id}`}
            >
              {id}
            </a>

            <div className="w-full max-w-sm aspect-[4/5] rounded-3xl border border-slate-200 bg-white p-3 shadow-sm">
              <video
                ref={(el) => {
                  if (el) videos.current[i] = el;
                }}
                muted
                playsInline
                preload="none"
                poster={`/animace/${id}.jpg`}
                onClick={(e) => restart(e.currentTarget)}
                aria-label={`Animace ${id}, kliknutím přehrajete znovu`}
                className="h-full w-full object-contain cursor-pointer"
              >
                <source src={`/animace/${id}.webm`} type="video/webm" />
                <source src={`/animace/${id}.mp4`} type="video/mp4" />
              </video>
            </div>

            <button
              type="button"
              onClick={() => restart(videos.current[i])}
              className="mt-3 rounded-full px-3 py-1.5 text-sm font-semibold text-slate-500 hover:text-[#26313F] hover:bg-slate-100 transition"
            >
              ↻ Přehrát znovu
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}
