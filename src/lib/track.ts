// Conversion events for the consulting pages — the ONE place to wire Meta Pixel / Conversions API later.
//
// Events (Meta standard names):
//   - "Contact": visitor taps a WhatsApp button (source = which block, e.g. "hero", "pains", "sticky").
//   - "Lead":    the free-verdict form was saved (source = "form").
//
// Today this only pushes to window.dataLayer (no-op if absent). When the Pixel base code is added to the
// layout, window.fbq exists and the calls below start reporting without touching any component.
// Never pass personal data (name, phone, message) through here.

export type ConversionEvent = "Lead" | "Contact";

export interface ConversionProps {
    source: string;
    page?: string;
    lang?: string;
    /** Same id can be sent from the server (Conversions API) for de-duplication. */
    eventId?: string;
}

declare global {
    interface Window {
        dataLayer?: Array<Record<string, unknown>>;
        fbq?: (...args: unknown[]) => void;
    }
}

export function trackConversion(event: ConversionEvent, props: ConversionProps) {
    if (typeof window === "undefined") return;
    const page = props.page ?? window.location.pathname;
    try {
        window.dataLayer?.push({ event: `gdi_${event.toLowerCase()}`, ...props, page });
        window.fbq?.("track", event, { content_name: props.source, content_category: page }, props.eventId ? { eventID: props.eventId } : undefined);
    } catch {
        /* analytics must never break the page */
    }
}
