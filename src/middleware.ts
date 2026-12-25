import { withAuth, type NextRequestWithAuth } from "next-auth/middleware";
import { NextResponse, type NextFetchEvent, type NextRequest } from "next/server";

const auth = withAuth(
    function middleware(req) {
        const token = req.nextauth.token;
        const path = req.nextUrl.pathname;

        if (path.startsWith("/admin") && token?.role !== "ADMIN") {
            return NextResponse.redirect(new URL("/dashboard", req.url));
        }
    },
    {
        callbacks: {
            authorized: ({ token }) => !!token,
        },
    }
);

const PROTECTED = /^\/(dashboard|admin|cart)(\/|$)/;

export default function middleware(req: NextRequest, ev: NextFetchEvent) {
    if (PROTECTED.test(req.nextUrl.pathname)) return auth(req as NextRequestWithAuth, ev);

    // ?lang=en|id (ad links): remember the language and render this very request in it.
    const lang = req.nextUrl.searchParams.get("lang");
    if (lang === "en" || lang === "id") {
        req.cookies.set("lang", lang);
        const res = NextResponse.next({ request: { headers: req.headers } });
        res.cookies.set("lang", lang, { path: "/", maxAge: 60 * 60 * 24 * 365, sameSite: "lax" });
        return res;
    }
    return NextResponse.next();
}

export const config = {
    matcher: [
        "/dashboard/:path*",
        "/admin/:path*",
        "/cart/:path*",
        // only runs elsewhere when a ?lang= parameter is present
        { source: "/((?!api|_next|.*\\..*).*)", has: [{ type: "query", key: "lang" }] },
    ],
};
