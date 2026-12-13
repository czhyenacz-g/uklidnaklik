export default function SectionHeading({
  eyebrow,
  title,
  text,
  align = "center",
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  align?: "center" | "responsive";
}) {
  const a = align === "center" ? "text-center items-center" : "text-center items-center lg:text-left lg:items-start";
  return (
    <div className={`flex flex-col ${a} mb-4 sm:mb-8`}>
      {eyebrow && <span className="v2-eyebrow mb-2">{eyebrow}</span>}
      <h2 className="text-[1.75rem] sm:text-4xl font-black tracking-tight text-[#26313F] leading-tight">{title}</h2>
      {text && <p className="mt-2 text-slate-800/90 max-w-lg">{text}</p>}
    </div>
  );
}
