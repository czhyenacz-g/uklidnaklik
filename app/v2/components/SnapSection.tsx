import { ReactNode } from "react";

type Arrow = { href: string; label: string } | null;

function ArrowIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

/**
 * Na mobilu jedna "obrazovka": aspoň výška okna pod hlavičkou, přichytává se při posunu
 * a dole má šipku na další sekci. Na desktopu se chová jako běžný blok
 * (s contentsOnDesktop se dokonce rozpustí do mřížky rodiče).
 */
export default function SnapSection({
  children,
  id,
  arrow = null,
  contentsOnDesktop = false,
  centered = false,
  prominent = false,
}: {
  children: ReactNode;
  id?: string;
  arrow?: Arrow;
  contentsOnDesktop?: boolean;
  centered?: boolean;
  prominent?: boolean;
}) {
  return (
    <div
      id={id}
      className={[
        "flex flex-col min-h-[calc(100svh-3.5rem)] lg:min-h-0 snap-start snap-always scroll-mt-14",
        centered ? "justify-center max-lg:py-6" : "",
        contentsOnDesktop ? "lg:contents" : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {centered ? <div className="max-lg:my-auto lg:contents">{children}</div> : children}
      {arrow && (
        <a
          href={arrow.href}
          aria-label={`Přejít na sekci ${arrow.label}`}
          className={[
            "lg:hidden mt-auto pt-4 pb-5 mx-auto flex flex-col items-center gap-0.5 text-[#26313F]/75 hover:text-[#26313F] transition-colors",
            prominent ? "text-sm font-bold" : "text-xs font-semibold",
          ].join(" ")}
        >
          <span>{arrow.label}</span>
          <span className="v2-bob"><ArrowIcon /></span>
        </a>
      )}
    </div>
  );
}
