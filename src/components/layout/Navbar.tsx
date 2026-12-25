"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import { ShoppingCart, User, LogOut, Shield } from "lucide-react";

import { useCart } from "@/context/CartContext";
import { useLanguage } from "@/context/LanguageContext";
import { WhatsAppIcon } from "@/components/consulting/WhatsAppIcon";
import { WA_TEXT, waLink } from "@/lib/consulting/config";
import { trackConversion } from "@/lib/track";

// Old shop/account area keeps its cart + login controls; the consulting pages don't show them.
const LEGACY = /^\/(products|cart|dashboard|admin|auth)(\/|$)/;
// Pages that contain the #how / #packages / #faq blocks.
const LANDINGS = new Set(["/", "/second-opinion"]);

export function Navbar() {
    const pathname = usePathname() || "/";
    const { dictionary, language, switchLanguage } = useLanguage();
    const s = dictionary.site;
    const legacy = LEGACY.test(pathname);
    const anchor = (h: string) => (LANDINGS.has(pathname) ? h : `/${h}`);

    return (
        <header className="sticky top-0 z-50 w-full border-b border-line bg-paper text-ink [color-scheme:light]">
            <nav className="gdi-wrap flex h-16 items-center justify-between gap-3 lg:h-[72px]" aria-label="Main">
                <Link href="/" className="flex shrink-0 items-center rounded-md focus-visible:outline-2 focus-visible:outline-go" aria-label="GDI — home">
                    <Image src="/brand/gdi-logo-h@2x.png" alt="GDI — Global Digital Informasi" width={248} height={112} priority className="h-9 w-auto lg:h-11" />
                </Link>

                <div className="flex min-w-0 items-center gap-2 sm:gap-3 lg:gap-8">
                    {!legacy && (
                        <ul className="hidden items-center gap-7 text-[15px] font-medium text-ink-2 lg:flex">
                            <li><a href={anchor("#how")} className="hover:text-ink">{s.how}</a></li>
                            <li><a href={anchor("#packages")} className="hover:text-ink">{s.packages}</a></li>
                            <li><a href={anchor("#faq")} className="hover:text-ink">{s.faq}</a></li>
                        </ul>
                    )}

                    <div role="group" aria-label={s.language} className="flex items-center rounded-full border border-line-strong p-0.5 text-[13px] font-semibold">
                        {(["en", "id"] as const).map((l) => (
                            <button
                                key={l}
                                type="button"
                                aria-pressed={language === l}
                                onClick={() => language !== l && switchLanguage(l)}
                                className={`h-11 w-11 rounded-full uppercase tracking-[0.04em] transition-colors ${language === l ? "bg-ink text-white" : "text-ink-2 hover:text-ink"}`}
                            >
                                {l}
                            </button>
                        ))}
                    </div>

                    {legacy ? <LegacyAccount /> : <SiteActions />}
                </div>
            </nav>
        </header>
    );
}

function SiteActions() {
        const { data: session } = useSession();
        const { dictionary, language } = useLanguage();
        const s = dictionary.site;
        return (
            <>
                {session?.user && (
                    <Link
                        href={session.user.role === "ADMIN" ? "/admin" : "/dashboard"}
                        className="hidden h-11 items-center gap-1.5 px-1 text-[14px] font-medium text-ink-2 hover:text-ink sm:inline-flex"
                    >
                        {session.user.role === "ADMIN" ? <Shield size={16} aria-hidden /> : <User size={16} aria-hidden />}
                        {session.user.role === "ADMIN" ? dictionary.common.adminManager : s.account}
                    </Link>
                )}
                <a
                    href={waLink(WA_TEXT.verdict[language])}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackConversion("Contact", { source: "nav" })}
                    aria-label={`${s.whatsapp} +62 812 1901 0408`}
                    className="gdi-btn gdi-btn-go h-11 min-h-11 w-11 px-0 sm:w-auto sm:px-4 text-[15px]"
                >
                    <WhatsAppIcon size={20} />
                    <span className="hidden sm:inline">{s.whatsapp}</span>
                </a>
            </>
        );
    }

/** Unchanged controls for the old shop/account pages (/products, /cart, /dashboard, /admin, /auth). */
function LegacyAccount() {
    const { data: session } = useSession();
    const { itemsCount } = useCart();
    const { dictionary } = useLanguage();
    const link = "inline-flex items-center gap-1.5 text-sm font-medium text-ink-2 hover:text-ink";

    if (!session) {
        return (
            <div className="flex items-center gap-3">
                <Link href="/auth/login" className={link}>{dictionary.common.login}</Link>
                <Link href="/auth/register" className="hidden rounded-full bg-ink px-4 py-2 text-sm font-medium text-white sm:inline-flex">{dictionary.common.getStarted}</Link>
            </div>
        );
    }
    return (
        <div className="flex items-center gap-3 sm:gap-4">
            {session.user.role === "ADMIN" ? (
                <Link href="/admin" className={link}><Shield size={18} />{dictionary.common.adminManager}</Link>
            ) : (
                <>
                    <Link href="/dashboard" className={link}><User size={18} /><span className="hidden sm:inline">{dictionary.common.dashboard}</span></Link>
                    <Link href="/dashboard/profile" className={`${link} hidden md:inline-flex`}><Shield size={18} />{dictionary.common.profile}</Link>
                </>
            )}
            <Link href="/cart" className="relative rounded-full p-2 text-ink-2 hover:bg-paper-2" aria-label={dictionary.common.cart}>
                <ShoppingCart size={22} />
                {itemsCount > 0 && (
                    <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-stop text-[10px] font-bold text-white ring-2 ring-paper">{itemsCount}</span>
                )}
            </Link>
            <button onClick={() => signOut()} className={`${link} hover:text-stop`} aria-label={dictionary.common.logout}>
                <LogOut size={18} /><span className="hidden sm:inline">{dictionary.common.logout}</span>
            </button>
        </div>
    );
}
