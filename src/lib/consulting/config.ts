// "Second opinion" consulting site — single source for contact details and feature flags.
// Copy (EN/ID) lives in ./content.ts.

export type Lang = "en" | "id";

export const WHATSAPP_NUMBER = "6281219010408"; // +62 812 1901 0408
export const WHATSAPP_DISPLAY = "+62 812 1901 0408";
export const CONTACT_EMAIL = "info@gdiconsult.online";
export const SITE_URL = "https://gdiconsult.online";

/**
 * Blocks that depend on facts not yet confirmed. Flip to `false` to hide a block everywhere.
 * - stories: the three stories in block 5 are marked [verify] (numbers + parking client's consent).
 * - sampleVerdict: block 4 shows a TEMPLATE of the one-page verdict until a real anonymised one exists.
 * - weeklyLimit: "up to 10 free reviews per week" — show only if the team actually keeps this limit.
 * - photoPlaceholders: empty frames for real office/team photos (see TEAM_PHOTOS). Hide before launch if no photos yet.
 * - tradingInTeamText: the team paragraph mentions automated trading ([verify] — owner may remove it).
 */
export const FEATURES = {
    stories: true,
    sampleVerdict: true,
    weeklyLimit: true,
    photoPlaceholders: true,
    tradingInTeamText: true,
} as const;

/**
 * Real photos of the office and team (Menara 165). Put files in /public/team/ and set `src`.
 * Entries with `src: null` render as labelled placeholders when FEATURES.photoPlaceholders is on.
 */
export const TEAM_PHOTOS: { src: string | null; alt: { en: string; id: string }; label: string }[] = [
    { src: null, alt: { en: "The GDI team at work", id: "Tim GDI sedang bekerja" }, label: "Team at work" },
    { src: null, alt: { en: "GDI office, Menara 165, Jakarta", id: "Kantor GDI, Menara 165, Jakarta" }, label: "Office · Menara 165, 14th floor" },
];

/** Real one-page verdict image (client details hidden). When set, block 4 shows it instead of the template. */
export const SAMPLE_VERDICT_IMAGE: string | null = null;

export const OFFICE_MAPS_URL = "https://maps.google.com/?q=Menara+165+Jl.+TB+Simatupang+Kav.+1+Jakarta+Selatan";

/** Pre-filled WhatsApp messages (from the approved copy). Kept here so client components don't import all page copy. */
export const WA_TEXT = {
    verdict: { en: "Hi GDI, I'd like a free second opinion on: ", id: "Halo GDI, saya mau second opinion gratis untuk: " },
    checklist: { en: "Hi GDI, please send me the 12 AI mistakes checklist.", id: "Halo GDI, tolong kirim checklist 12 kesalahan AI." },
} as const;

/** wa.me link with a pre-filled message. */
export function waLink(text?: string): string {
    const base = `https://wa.me/${WHATSAPP_NUMBER}`;
    return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}
