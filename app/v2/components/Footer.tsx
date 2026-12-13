const BADGES = ["Důvěra", "Kvalita", "Férové ceny"];

function Domains() {
  return (
    <>
      Stránky jsou dostupné také na{" "}
      <a href="https://topterka.cz" className="underline hover:opacity-70 transition">topterka.cz</a>,{" "}
      <a href="https://uklidovka-topterka.cz" className="underline hover:opacity-70 transition">uklidovka-topterka.cz</a>{" "}a{" "}
      <a href="https://uklidnaklikhk.cz" className="underline hover:opacity-70 transition">uklidnaklikhk.cz</a>.
    </>
  );
}

export default function Footer({ compact = false }: { compact?: boolean }) {
  const year = new Date().getFullYear();

  if (compact) {
    return (
      <footer className="text-center space-y-2 text-[11px] text-slate-800/80">
        <div className="flex justify-center gap-1.5">
          {BADGES.map((tag) => (
            <span key={tag} className="font-bold text-slate-800 bg-white/60 rounded-full px-2.5 py-0.5">{tag}</span>
          ))}
        </div>
        <p>© {year} ÚklidovkaTopTerka.cz · Web tvoří{" "}
          <a href="mailto:hynek@darbujan.com" className="underline">hynek@darbujan.com</a>
        </p>
        <p><Domains /></p>
      </footer>
    );
  }

  return (
    <footer className="mt-6 px-4 pb-8">
      <div className="page-container">
        <div className="rounded-3xl bg-white/35 border border-white/60 px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <p className="text-sm text-slate-900 font-bold">© {year} ÚklidovkaTopTerka.cz</p>
          <div className="flex items-center gap-2">
            {BADGES.map((tag) => (
              <span key={tag} className="text-xs font-bold text-slate-800 bg-white/70 rounded-full px-3 py-1">{tag}</span>
            ))}
          </div>
          <p className="text-xs text-slate-700">
            Web tvoří{" "}
            <a href="mailto:hynek@darbujan.com" className="underline hover:opacity-70 transition">hynek@darbujan.com</a>
          </p>
        </div>
        <p className="mt-4 text-center text-xs text-slate-800/80"><Domains /></p>
      </div>
    </footer>
  );
}
