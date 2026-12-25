"use client";

import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { CONTACT_EMAIL, OFFICE_MAPS_URL, WHATSAPP_DISPLAY, waLink } from "@/lib/consulting/config";
import { trackConversion } from "@/lib/track";

export function Footer() {
    const { dictionary } = useLanguage();
    const s = dictionary.site;
    const links: [string, string][] = [
        ["/#packages", s.links.services],
        ["/second-opinion", s.links.verdict],
        ["/checklist", s.links.checklist],
        ["/services/managed-colocation", s.links.colocation],
        ["/privacy", s.links.privacy],
        ["/terms", s.links.terms],
    ];

    return (
        <footer className="border-t border-line bg-paper-2 text-ink [color-scheme:light]">
            <div className="gdi-wrap grid gap-10 py-14 lg:grid-cols-12 lg:gap-10 lg:py-20">
                <div className="lg:col-span-5">
                    <Image src="/brand/gdi-logo-h@2x.png" alt="GDI — Global Digital Informasi" width={248} height={112} className="h-10 w-auto" />
                    <p className="mt-5 font-display text-[1.5rem] leading-tight text-ink">{s.tagline}</p>
                    <p className="mt-4 text-[15px] leading-6 text-ink-2">
                        PT Global Digital Informasi · <span className="tabular-nums">NIB 1908240105911</span>
                    </p>
                    <a href={OFFICE_MAPS_URL} target="_blank" rel="noopener noreferrer" className="mt-2 block max-w-md text-[15px] leading-6 text-ink-2 hover:text-ink">
                        {s.address}
                    </a>
                </div>

                <div className="lg:col-span-3">
                    <ul className="space-y-1 text-[15px] leading-6">
                        <li>
                            <a href={waLink()} target="_blank" rel="noopener noreferrer" onClick={() => trackConversion("Contact", { source: "footer" })} className="inline-flex min-h-11 items-center font-semibold text-ink hover:text-go">
                                WhatsApp {WHATSAPP_DISPLAY}
                            </a>
                        </li>
                        <li>
                            <a href={`mailto:${CONTACT_EMAIL}`} className="inline-flex min-h-11 items-center text-ink-2 hover:text-ink">{CONTACT_EMAIL}</a>
                        </li>
                    </ul>
                </div>

                <nav className="lg:col-span-4" aria-label="Footer">
                    <ul className="grid grid-cols-2 gap-x-6 text-[15px] leading-6">
                        {links.map(([href, label]) => (
                            <li key={href}>
                                <Link href={href} className="inline-flex min-h-11 items-center text-ink-2 hover:text-ink">{label}</Link>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>
            <div className="border-t border-line">
                <p className="gdi-wrap py-6 text-[13px] text-muted">© {new Date().getFullYear()} PT Global Digital Informasi</p>
            </div>
        </footer>
    );
}
