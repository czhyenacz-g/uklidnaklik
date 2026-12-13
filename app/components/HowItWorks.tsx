const STEPS = [
  { n: 1, title: "Ozvěte se nám", text: "Zavolejte nebo napište a řekněte nám, co potřebujete uklidit." },
  { n: 2, title: "Domluvíme vše potřebné", text: "Upřesníme detaily, termín a cenu." },
  { n: 3, title: "Přijedeme a uklidíme", text: "Přijedeme, uklidíme, odjíždíme." },
  { n: 4, title: "Kontrola", text: "Možnost kontroly provedení úklidu se zákazníkem." },
];

export default function HowItWorks() {
  return (
    <div id="jak-to-funguje" className="v2-card p-6 sm:p-8 lg:h-full">
      <span className="v2-eyebrow !bg-[#E6F7FA] !border-[#3EC1D3]/30 mb-3">Postup</span>
      <h3 className="text-2xl font-black tracking-tight text-[#26313F] mb-6">Jak to funguje?</h3>
      <ol className="relative">
        {STEPS.map((s, i) => (
          <li key={s.n} className="relative flex gap-4 pb-6 last:pb-0">
            {i < STEPS.length - 1 && (
              <span className="absolute left-[19px] top-10 bottom-1 w-0.5 bg-gradient-to-b from-[#3EC1D3] to-[#3EC1D3]/20" aria-hidden="true" />
            )}
            <span className="relative shrink-0 w-10 h-10 rounded-full bg-[#26313F] text-white font-black flex items-center justify-center ring-4 ring-[#E6F7FA]">
              {s.n}
            </span>
            <div className="pt-1">
              <p className="font-bold text-slate-900 mb-0.5">{s.title}</p>
              <p className="text-slate-600 text-sm leading-relaxed">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
