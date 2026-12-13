"use client";

import { SheetsContent } from "../../../lib/sheets";
import SectionHeading from "./SectionHeading";

function ContactTile({ icon, label, value, href }: { icon: string; label: string; value: string; href: string }) {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      className="group flex items-center gap-3.5 rounded-2xl bg-slate-50/80 border border-slate-100 p-3.5 sm:p-4 transition hover:bg-white hover:border-[#3EC1D3]/50 hover:shadow-md hover:-translate-y-0.5"
    >
      <span className="v2-icon w-11 h-11 text-xl">{icon}</span>
      <span className="min-w-0 flex-1">
        <span className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider">{label}</span>
        <span className="block font-bold text-slate-900 break-all sm:break-normal sm:truncate">{value}</span>
      </span>
      <span className="text-slate-300 group-hover:text-[#26313F] transition" aria-hidden="true">→</span>
    </a>
  );
}

export default function Contact({ contact }: { contact: SheetsContent["contact"] }) {
  const webClean = "uklidovka-topterka.cz";
  const phone = contact.phone ?? "";
  return (
    <div id="kontakt" className="w-full pt-8 lg:pt-0 lg:sticky lg:top-20 lg:self-start">
      <SectionHeading align="responsive" eyebrow="Kontakt" title="Ozvěte se nám" />

      <div className="v2-card p-5 sm:p-7">
        <h3 className="font-black text-lg mb-4 text-[#26313F] text-center lg:text-left">{contact.name}</h3>
        <div className="grid grid-cols-1 gap-2.5">
          {phone && (
            <ContactTile icon="📞" label="Zavolejte nám" value={phone} href={`tel:${phone.replace(/\s/g, "")}`} />
          )}
          {contact.mail && <ContactTile icon="✉️" label="Napište nám" value={contact.mail} href={`mailto:${contact.mail}`} />}
          {/* Instagram dočasně skryto */}
          <ContactTile icon="🌐" label="Web" value={webClean} href={`https://${webClean}`} />
        </div>
      </div>
    </div>
  );
}
