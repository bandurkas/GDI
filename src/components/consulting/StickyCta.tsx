"use client";

import { useEffect, useState } from "react";
import { WaButton } from "./WaButton";

/**
 * Phone-only WhatsApp bar pinned to the bottom (thumb zone).
 * Appears once the hero CTA has scrolled away; hides while the final CTA/form or the footer is on screen,
 * and while a form field has focus (keyboard open).
 */
export function StickyCta({ label, text }: { label: string; text: string }) {
    const [show, setShow] = useState(false);

    useEffect(() => {
        const hero = document.querySelector("[data-hero-cta]");
        const blockers = Array.from(document.querySelectorAll("#final, footer"));
        const state = { heroVisible: true, blockers: new Set<Element>(), typing: false };
        const update = () => setShow(!state.heroVisible && state.blockers.size === 0 && !state.typing);

        const io = new IntersectionObserver((entries) => {
            for (const e of entries) {
                if (e.target === hero) state.heroVisible = e.isIntersecting || e.boundingClientRect.top > 0;
                else if (e.isIntersecting) state.blockers.add(e.target);
                else state.blockers.delete(e.target);
            }
            update();
        });
        if (hero) io.observe(hero);
        else state.heroVisible = false;
        blockers.forEach((b) => io.observe(b));

        const onFocus = (e: FocusEvent) => {
            const t = e.target as HTMLElement | null;
            state.typing = !!t && /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName);
            update();
        };
        const onBlur = () => { state.typing = false; update(); };
        document.addEventListener("focusin", onFocus);
        document.addEventListener("focusout", onBlur);
        update();
        return () => {
            io.disconnect();
            document.removeEventListener("focusin", onFocus);
            document.removeEventListener("focusout", onBlur);
        };
    }, []);

    return (
        <div
            data-show={show}
            aria-hidden={!show}
            inert={!show}
            className="gdi-sticky fixed inset-x-0 bottom-0 z-40 border-t border-line bg-paper px-4 pt-3 pb-[max(12px,env(safe-area-inset-bottom))] lg:hidden"
        >
            <WaButton label={label} text={text} source="sticky" full />
        </div>
    );
}
