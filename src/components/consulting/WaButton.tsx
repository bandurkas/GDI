"use client";

import { WhatsAppIcon } from "./WhatsAppIcon";
import { trackConversion } from "@/lib/track";
import { waLink } from "@/lib/consulting/config";

/** WhatsApp CTA: opens wa.me with a pre-filled message and reports a "Contact" conversion. */
export function WaButton({
    label, text, source, variant = "go", className = "", full = false,
}: {
    label: string;
    text: string;
    source: string;
    variant?: "go" | "bright" | "ghost";
    className?: string;
    full?: boolean;
}) {
    return (
        <a
            href={waLink(text)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackConversion("Contact", { source })}
            data-cta={source}
            className={`gdi-btn gdi-btn-${variant} ${full ? "w-full" : ""} ${className}`}
        >
            <WhatsAppIcon size={20} className="shrink-0" />
            <span>{label}</span>
        </a>
    );
}
