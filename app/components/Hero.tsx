"use client";

import { useEffect, useState } from "react";
import { PhoneIcon } from "./icons";

const BENEFITS = [
  { icon: "🤝", label: "Důvěra a spolehlivost" },
  { icon: "🗓️", label: "Přizpůsobíme se vám" },
  { icon: "✨", label: "Perfektně čistá domácnost" },
  { icon: "📍", label: "Hradec Králové a okolí" },
];

export default function Hero() {
  const [domain, setDomain] = useState("uklidovka-topterka.cz");

  useEffect(() => {
    setDomain(window.location.hostname.replace(/^www\./, ""));
  }, []);

  return (
    <section className="relative flex-1 flex items-center overflow-hidden px-4 pt-4 pb-2 sm:pt-10 lg:py-20">
      {/* Dekorace: měkká světla a jiskry, barvy zůstávají v paletě webu */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-white/25 blur-3xl" />
        <div className="absolute -bottom-32 right-[-10%] w-96 h-96 rounded-full bg-white/20 blur-3xl" />
        <span className="sparkle absolute left-[8%] top-[14%] text-2xl text-white/70">✦</span>
        <span className="sparkle sparkle-delay-2 absolute left-[46%] top-[6%] text-lg text-white/60">✧</span>
        <span className="sparkle sparkle-delay-1 absolute right-[8%] top-[18%] text-3xl text-white/60">✦</span>
        <span className="sparkle sparkle-delay-3 absolute right-[40%] bottom-[10%] text-xl text-white/50">✦</span>
      </div>

      <div className="relative page-container grid lg:grid-cols-[1.1fr_0.9fr] gap-6 lg:gap-14 items-center">
        <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
          <span className="v2-eyebrow mb-3 lg:mb-4">✦ {domain}</span>

          <h1 className="text-[1.9rem] leading-[1.08] sm:text-5xl lg:text-[3.6rem] lg:leading-[1.12] font-black tracking-tight text-[#26313F]">
            Úklid, na který
            <br className="hidden sm:block" /> se můžete{" "}
            <span className="relative inline-block whitespace-nowrap">
              <span className="relative z-10">spolehnout</span>
              <svg className="absolute left-0 -bottom-1 w-full h-3 text-white" viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden="true">
                <path d="M2 9 C 50 2, 150 2, 198 8" stroke="currentColor" strokeWidth="5" fill="none" strokeLinecap="round" />
              </svg>
            </span>
          </h1>

          <p className="mt-3 lg:mt-4 text-[15px] sm:text-lg text-slate-800/90 max-w-md">
            Profesionální úklid v Hradci Králové, Pardubicích, Chlumci nad Cidlinou, Náchodě a okolí.
            Čistota, spolehlivost a férové ceny.
          </p>

          <div className="mt-5 lg:mt-6 flex w-full sm:w-auto gap-3">
            <a href="tel:+420734148215" className="btn-primary flex-1 sm:flex-none">
              <PhoneIcon className="text-white" /> Zavolat
            </a>
            <a
              href="https://www.instagram.com/uklidnaklikhk"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary flex-1 sm:flex-none"
            >
              <span>✉️</span> Napsat
            </a>
          </div>

          <ul className="mt-4 lg:mt-6 grid grid-cols-2 gap-2 w-full max-w-md">
            {BENEFITS.map((b) => (
              <li
                key={b.label}
                className="flex items-center gap-2 rounded-2xl bg-white/55 border border-white/80 px-2.5 py-2 text-[12px] sm:text-[13px] font-semibold text-slate-900 text-left"
              >
                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-white text-xs shrink-0 shadow-sm">
                  {b.icon}
                </span>
                <span className="leading-tight">{b.label}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Video: na mobilu menší, aby se celý úvod vešel na jednu obrazovku */}
        <div className="relative mx-auto w-full max-w-sm order-first lg:order-none">
          <div className="v2-card v2-float p-2 sm:p-3">
            <div className="rounded-[1.25rem] overflow-hidden bg-white h-[clamp(220px,calc(100svh-460px),330px)] lg:h-auto lg:aspect-[4/5] mx-auto flex items-center justify-center">
              {/* Přehraje se jednou a zůstane stát na posledním snímku (bez loop).
                  Po konci odebereme autoplay, aby ho prohlížeč (hlavně Safari) po návratu
                  do obrazu nespustil znovu od začátku. */}
              <video
                autoPlay
                muted
                playsInline
                preload="auto"
                onEnded={(e) => e.currentTarget.removeAttribute("autoplay")}
                className="h-full w-auto max-w-full object-contain"
              >
                {/* Varianta 07 z galerie /animace (soubory sdílené s galerií). */}
                <source src="/animace/07.webm" type="video/webm" />
                <source src="/animace/07.mp4" type="video/mp4" />
              </video>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
