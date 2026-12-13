"use client";

import { useEffect } from "react";

const FIELDS = "input, textarea, select";

/** Zapne na mobilu přichytávání sekcí na hlavní stránce a vypne ho při psaní do formuláře. */
export default function SnapController() {
  useEffect(() => {
    const html = document.documentElement;
    html.classList.add("v2-snap");

    const onIn = (e: FocusEvent) => {
      if ((e.target as Element | null)?.matches?.(FIELDS)) html.classList.add("v2-snap-off");
    };
    const onOut = (e: FocusEvent) => {
      const next = e.relatedTarget as Element | null;
      if (!next?.matches?.(FIELDS)) html.classList.remove("v2-snap-off");
    };
    document.addEventListener("focusin", onIn);
    document.addEventListener("focusout", onOut);
    return () => {
      html.classList.remove("v2-snap", "v2-snap-off");
      document.removeEventListener("focusin", onIn);
      document.removeEventListener("focusout", onOut);
    };
  }, []);

  return null;
}
