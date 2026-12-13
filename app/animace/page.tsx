import type { Metadata } from "next";
import AnimationGallery from "./AnimationGallery";

export const metadata: Metadata = {
  title: "Která uklízečka se vám líbí nejvíc?",
  robots: { index: false, follow: false },
};

export default function AnimacePage() {
  return (
    <main className="min-h-screen bg-white px-4 py-12 sm:py-16">
      <div className="mx-auto max-w-6xl">
        <header className="text-center max-w-2xl mx-auto mb-10">
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-[#26313F]">
            Která uklízečka se vám líbí nejvíc?
          </h1>
          <p className="mt-3 text-base sm:text-lg text-slate-600">
            Prohlédněte si jednotlivé varianty a pošlete nám číslo té, která vás nejvíc zaujala.
          </p>
        </header>
        <AnimationGallery />
      </div>
    </main>
  );
}
