"use client";

import { useState, FormEvent } from "react";
import SectionHeading from "./SectionHeading";

const CLEANING_TYPES = [
  "Generální úklid",
  "Stálý úklid bytu a domu",
  "Nebytové prostory",
  "Tepování",
  "Úklid s párou",
  "Další úklid",
];

type Status = "idle" | "sending" | "success" | "error";

type Fields = {
  name: string;
  phone: string;
  email: string;
  location: string;
  type: string;
  date: string;
  note: string;
  website: string; // honeypot
};

type Errors = Partial<Record<keyof Fields, string>>;

const EMPTY: Fields = { name: "", phone: "", email: "", location: "", type: "", date: "", note: "", website: "" };

function validate(f: Fields): Errors {
  const e: Errors = {};
  if (!f.name.trim())     e.name = "Jméno je povinné.";
  if (!f.location.trim()) e.location = "Lokalita je povinná.";
  if (!f.phone.trim() && !f.email.trim()) {
    e.phone = "Vyplňte alespoň telefon nebo e-mail.";
  }
  if (!f.type) e.type = "Vyberte typ úklidu.";
  return e;
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-[13px] font-bold text-slate-700 mb-1.5">{label}</label>
      {children}
      {error && <p className="mt-1.5 text-xs font-semibold text-red-600">{error}</p>}
    </div>
  );
}

const inputCls = "w-full px-4 py-3 rounded-2xl border border-slate-200 bg-slate-50/70 text-slate-900 text-base placeholder:text-slate-400 hover:border-slate-300 focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#3EC1D3]/30 focus:border-[#3EC1D3] transition";

export default function InquiryForm() {
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");

  function set(key: keyof Fields) {
    return (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      setFields((f) => ({ ...f, [key]: e.target.value }));
      if (errors[key]) setErrors((err) => ({ ...err, [key]: undefined }));
    };
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const errs = validate(fields);
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setStatus("sending");
    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fields),
      });
      const data = await res.json();
      if (data.ok) {
        setStatus("success");
        setFields(EMPTY);
        setErrors({});
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <div id="objednavka" className="w-full pt-8 lg:pt-0">
      <SectionHeading
        align="responsive"
        eyebrow="Poptávka"
        title="Nezávazná poptávka"
        text="Pošlete nám základní údaje a my se vám ozveme s cenou, termínem a rozsahem úklidu."
      />

      {status === "success" ? (
          <div className="v2-card p-8 text-center">
            <div className="v2-icon w-16 h-16 text-3xl mx-auto mb-4 !rounded-full">✅</div>
            <p className="font-bold text-slate-900 text-lg mb-1">Poptávka odeslána!</p>
            <p className="text-slate-700">Děkujeme, poptávka byla odeslána. Ozveme se vám co nejdříve.</p>
            <button
              onClick={() => setStatus("idle")}
              className="mt-6 text-sm font-semibold underline text-slate-700 hover:text-slate-900 transition"
            >
              Odeslat další poptávku
            </button>
          </div>
        ) : (
          <form onSubmit={onSubmit} noValidate className="v2-card p-5 sm:p-8 space-y-4">

            {/* Honeypot — hidden from real users */}
            <div className="hidden" aria-hidden="true">
              <input tabIndex={-1} autoComplete="off" value={fields.website} onChange={set("website")} />
            </div>

            <Field label="Jméno a příjmení *" error={errors.name}>
              <input type="text" className={inputCls} placeholder="Jana Nováková" value={fields.name} onChange={set("name")} autoComplete="name" />
            </Field>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field label="Telefon" error={errors.phone}>
                <input type="tel" className={inputCls} placeholder="+420 123 456 789" value={fields.phone} onChange={set("phone")} autoComplete="tel" />
              </Field>
              <Field label="E-mail" error={errors.email}>
                <input type="email" className={inputCls} placeholder="jana@email.cz" value={fields.email} onChange={set("email")} autoComplete="email" />
              </Field>
            </div>
            {errors.phone && !errors.email && (
              <p className="-mt-3 text-xs text-slate-500">Stačí vyplnit jedno z polí.</p>
            )}

            <Field label="Lokalita / město / adresa *" error={errors.location}>
              <input type="text" className={inputCls} placeholder="Hradec Králové" value={fields.location} onChange={set("location")} />
            </Field>

            <Field label="Typ úklidu *" error={errors.type}>
              <select className={`${inputCls} appearance-none bg-[url(\"data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2716%27 height=%2716%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27%2326313F%27 stroke-width=%272.5%27 stroke-linecap=%27round%27%3E%3Cpath d=%27M6 9l6 6 6-6%27/%3E%3C/svg%3E\")] bg-no-repeat bg-[position:right_1rem_center] pr-10`} value={fields.type} onChange={set("type")}>
                <option value="">— Vyberte typ —</option>
                {CLEANING_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </Field>

            <Field label="Preferovaný termín">
              <input type="text" className={inputCls} placeholder="např. pracovní dny od 9:00, nebo konkrétní datum" value={fields.date} onChange={set("date")} />
            </Field>

            <Field label="Poznámka">
              <textarea
                className={`${inputCls} resize-none`}
                rows={4}
                placeholder="Velikost bytu, počet místností, specifické požadavky…"
                value={fields.note}
                onChange={set("note")}
              />
            </Field>

            {status === "error" && (
              <p className="text-sm text-red-600 bg-red-50 rounded-xl px-4 py-3">
                Poptávku se nepodařilo odeslat. Zkuste to prosím znovu nebo nás kontaktujte přímo.
              </p>
            )}

            <button
              type="submit"
              disabled={status === "sending"}
              className="btn-primary w-full !py-4 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0"
            >
              {status === "sending" ? "Odesílám…" : "Odeslat poptávku"}
            </button>

            <p className="text-xs text-slate-500 text-center">
              Odesláním formuláře nám pošlete základní údaje k poptávce. Cenu a termín si potvrdíme individuálně.
            </p>
          </form>
        )}
    </div>
  );
}
