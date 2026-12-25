/**
 * Normalise a WhatsApp number typed by a visitor to E.164.
 * Indonesian numbers may be typed as 812…, 0812…, 62812… or +62 812…; a leading "+" allows any country.
 * Returns null when the input cannot be a real mobile number.
 */
export function normalizeWhatsApp(raw: string): string | null {
    const s = raw.trim();
    if (!s) return null;
    if (s.startsWith("+")) {
        const d = s.slice(1).replace(/\D/g, "");
        if (d.startsWith("62")) return idn(d.slice(2));
        return d.length >= 8 && d.length <= 15 ? `+${d}` : null;
    }
    let d = s.replace(/\D/g, "");
    if (d.startsWith("62")) d = d.slice(2);
    return idn(d);
}

function idn(d: string): string | null {
    const local = d.replace(/^0+/, "");
    return /^8\d{7,11}$/.test(local) ? `+62${local}` : null;
}
