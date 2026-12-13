import SectionHeading from "./SectionHeading";

const SERVICE_ICONS: Record<string, string> = {
  "Generální a pravidelné úklidy": "🧹",
  "Tepování koberců a sedaček": "🛋️",
  "Mytí oken a žaluzií": "🪟",
  "Stavební úklidy": "🧱",
  "Úklid parním profesionálním přístrojem (až 160 °C)": "🌡️",
  "Organizace vašich skříní a úložných prostor": "🗄️",
};

export default function Services({ services }: { services: string[] }) {
  return (
    <section id="services" className="flex-1 flex flex-col justify-center px-4 pt-8 lg:pt-20 lg:pb-10">
      <div className="page-container">
        <SectionHeading eyebrow="Služby" title="Co pro vás uklidíme" />

        <ul className="grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-4">
          {services.map((item) => (
            <li
              key={item}
              className="v2-card !rounded-2xl sm:!rounded-3xl p-3 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 transition hover:-translate-y-0.5"
            >
              <span className="v2-icon w-9 h-9 sm:w-12 sm:h-12 text-lg sm:text-2xl">
                {SERVICE_ICONS[item] ?? "🧼"}
              </span>
              <span className="text-[12.5px] sm:text-base font-semibold text-slate-800 leading-snug">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
