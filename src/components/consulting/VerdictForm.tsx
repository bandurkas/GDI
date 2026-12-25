"use client";

import { useId, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Plus } from "lucide-react";
import type { ConsultingContent } from "@/lib/consulting/content";
import type { Lang } from "@/lib/consulting/config";
import { trackConversion } from "@/lib/track";
import { normalizeWhatsApp } from "@/lib/consulting/phone";

type F = ConsultingContent["final"]["form"];
type Field = "name" | "phone" | "task" | "link" | "consent";

function getUtm() {
    const p = new URLSearchParams(window.location.search);
    return { utm_source: p.get("utm_source") || undefined, utm_medium: p.get("utm_medium") || undefined, utm_campaign: p.get("utm_campaign") || undefined };
}

const input =
    "block w-full rounded-xl border border-line-strong bg-white px-4 text-[16px] text-ink placeholder:text-muted/80 transition-colors focus:border-go focus:outline-none focus:ring-4 focus:ring-go/15 aria-[invalid=true]:border-stop";
const labelCls = "block text-[15px] font-semibold text-ink";

/** Free-verdict request: name, WhatsApp, task (+ optional link). Saves to ServiceLead (admin → Service Requests). */
export function VerdictForm({ f, lang }: { f: F; lang: Lang }) {
    const router = useRouter();
    const uid = useId();
    const id = (k: string) => `${uid}-${k}`;
    const [v, setV] = useState({ name: "", phone: "", task: "", link: "", consent: false, website: "" });
    const [showLink, setShowLink] = useState(false);
    const [err, setErr] = useState<Partial<Record<Field, string>>>({});
    const [state, setState] = useState<"idle" | "sending" | "error">("idle");
    const formRef = useRef<HTMLFormElement>(null);

    const validate = (k: Field, val = v): string | undefined => {
        if (k === "name") return val.name.trim() ? undefined : f.errRequired;
        if (k === "task") return val.task.trim() ? undefined : f.errRequired;
        if (k === "phone") return !val.phone.trim() ? f.errRequired : normalizeWhatsApp(val.phone) ? undefined : f.errPhone;
        if (k === "link") return !val.link.trim() || /^https?:\/\/\S+\.\S+/.test(val.link.trim()) ? undefined : f.errLink;
        if (k === "consent") return val.consent ? undefined : f.errConsent;
    };
    const blur = (k: Field) => setErr((e) => ({ ...e, [k]: validate(k) }));
    const set = <K extends keyof typeof v>(k: K, val: (typeof v)[K]) => {
        setV((s) => ({ ...s, [k]: val }));
        if (err[k as Field]) setErr((e) => ({ ...e, [k]: undefined }));
    };

    const submit = async (e: React.FormEvent) => {
        e.preventDefault();
        const fields: Field[] = ["name", "phone", "task", "link", "consent"];
        const next: Partial<Record<Field, string>> = {};
        fields.forEach((k) => { const m = validate(k); if (m) next[k] = m; });
        setErr(next);
        const first = fields.find((k) => next[k]);
        if (first) {
            if (first === "link") setShowLink(true);
            formRef.current?.querySelector<HTMLElement>(`[data-field="${first}"]`)?.focus();
            return;
        }
        setState("sending");
        try {
            const res = await fetch("/api/leads/services", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    kind: "free-verdict",
                    name: v.name,
                    phone: normalizeWhatsApp(v.phone),
                    message: v.task,
                    link: v.link.trim() || undefined,
                    consent: v.consent,
                    lang,
                    website: v.website,
                    pageUrl: window.location.href,
                    ...getUtm(),
                }),
            });
            if (!res.ok) throw new Error(String(res.status));
            const data = await res.json().catch(() => ({}));
            trackConversion("Lead", { source: "form", lang, eventId: data?.id });
            router.push("/thank-you");
        } catch {
            setState("error");
        }
    };

    const errId = (k: Field) => (err[k] ? id(`${k}-err`) : undefined);
    const errMsg = (k: Field) =>
        err[k] ? <p id={id(`${k}-err`)} role="alert" className="mt-2 text-[14px] font-medium text-stop">{err[k]}</p> : null;

    return (
        <form ref={formRef} onSubmit={submit} noValidate className="rounded-2xl bg-sheet p-5 text-ink shadow-[0_30px_80px_-40px_rgb(0_0_0/0.6)] sm:p-8">
            <h3 className="font-display text-[1.625rem] leading-tight text-ink">{f.title}</h3>

            <div className="mt-6 space-y-5">
                <div>
                    <label htmlFor={id("name")} className={labelCls}>{f.name}</label>
                    <input
                        id={id("name")} data-field="name" name="name" type="text" autoComplete="name" enterKeyHint="next" maxLength={120}
                        value={v.name} onChange={(e) => set("name", e.target.value)} onBlur={() => v.name && blur("name")}
                        aria-invalid={!!err.name} aria-describedby={errId("name")}
                        className={`${input} mt-2 h-[52px]`}
                    />
                    {errMsg("name")}
                </div>

                <div>
                    <label htmlFor={id("phone")} className={labelCls}>{f.whatsapp}</label>
                    <div className="relative mt-2">
                        {!v.phone.trim().startsWith("+") && (
                            <span aria-hidden className="pointer-events-none absolute inset-y-0 left-0 flex items-center border-r border-line pl-4 pr-3 text-[16px] font-medium text-ink-2">+62</span>
                        )}
                        <input
                            id={id("phone")} data-field="phone" name="whatsapp" type="tel" inputMode="tel" autoComplete="tel-national" enterKeyHint="next" maxLength={20}
                            placeholder="812 3456 7890"
                            value={v.phone} onChange={(e) => set("phone", e.target.value.replace(/[^\d+\s-]/g, ""))} onBlur={() => v.phone && blur("phone")}
                            aria-invalid={!!err.phone} aria-describedby={errId("phone")}
                            className={`${input} h-[52px] tabular-nums ${v.phone.trim().startsWith("+") ? "" : "pl-[4.75rem]"}`}
                        />
                    </div>
                    {errMsg("phone")}
                </div>

                <div>
                    <label htmlFor={id("task")} className={labelCls}>{f.task}</label>
                    <textarea
                        id={id("task")} data-field="task" name="task" rows={4} maxLength={3000} enterKeyHint="enter"
                        placeholder={f.taskHint}
                        value={v.task} onChange={(e) => set("task", e.target.value)} onBlur={() => v.task && blur("task")}
                        aria-invalid={!!err.task} aria-describedby={errId("task")}
                        className={`${input} mt-2 min-h-[132px] resize-y py-3.5 leading-[1.5]`}
                    />
                    {errMsg("task")}
                </div>

                {showLink ? (
                    <div>
                        <label htmlFor={id("link")} className={labelCls}>
                            {f.linkLabel} <span className="font-normal text-muted">({f.optional})</span>
                        </label>
                        <input
                            id={id("link")} data-field="link" name="link" type="url" inputMode="url" autoComplete="url" placeholder="https://" maxLength={500}
                            value={v.link} onChange={(e) => set("link", e.target.value)} onBlur={() => v.link && blur("link")}
                            aria-invalid={!!err.link} aria-describedby={[errId("link"), id("link-hint")].filter(Boolean).join(" ")}
                            className={`${input} mt-2 h-[52px]`}
                        />
                        {errMsg("link")}
                        <p id={id("link-hint")} className="mt-2 text-[14px] leading-5 text-muted">{f.linkHint}</p>
                    </div>
                ) : (
                    <div>
                        <button type="button" onClick={() => setShowLink(true)} className="flex min-h-11 items-start gap-2 py-2.5 text-left text-[15px] font-semibold leading-6 text-go hover:text-go-hover">
                            <Plus size={18} className="mt-[3px] shrink-0" aria-hidden />
                            <span>{f.linkLabel} <span className="font-normal text-muted">({f.optional})</span></span>
                        </button>
                        <p className="text-[14px] leading-5 text-muted">{f.linkHint}</p>
                    </div>
                )}

                <div>
                    <label className="flex cursor-pointer items-start gap-3 text-[15px] leading-6 text-ink-2">
                        <input
                            type="checkbox" data-field="consent" name="consent"
                            checked={v.consent} onChange={(e) => set("consent", e.target.checked)}
                            aria-invalid={!!err.consent} aria-describedby={errId("consent")}
                            className="mt-0.5 h-[22px] w-[22px] shrink-0 cursor-pointer rounded accent-go"
                        />
                        <span>
                            {f.consent}{" "}
                            <Link href="/privacy" target="_blank" className="gdi-link font-medium text-ink">{f.privacy}</Link>
                        </span>
                    </label>
                    {errMsg("consent")}
                </div>

                {/* honeypot */}
                <input type="text" name="website" tabIndex={-1} autoComplete="off" value={v.website} onChange={(e) => set("website", e.target.value)} className="hidden" aria-hidden="true" />

                {state === "error" && <p role="alert" className="rounded-lg bg-stop/10 px-4 py-3 text-[15px] font-medium text-stop">{f.errNetwork}</p>}

                <button type="submit" disabled={state === "sending"} className="gdi-btn gdi-btn-go w-full disabled:cursor-wait disabled:opacity-70">
                    {state === "sending" ? f.sending : f.submit}
                </button>
            </div>
        </form>
    );
}
