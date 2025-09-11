import { NextResponse } from "next/server";
import { createMiddlewareClient } from "@supabase/auth-helpers-nextjs";
import { createClient } from "@supabase/supabase-js";

export async function middleware(req) {
  const res = NextResponse.next();
  const supabase = createMiddlewareClient({ req, res });

  const {
    data: { session },
  } = await supabase.auth.getSession();

  if (req.nextUrl.pathname.startsWith("/admin")) {
    if (!session) {
      const redirectUrl = new URL("/login", req.url);
      redirectUrl.searchParams.set("error", "Please login to access admin panel");
      return NextResponse.redirect(redirectUrl);
    }

    const admin = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL,
      process.env.SUPABASE_SERVICE_ROLE_KEY
    );

    try {
      const { data, error } = await admin.auth.admin.getUserById(session.user.id);

      if (error || !data?.user) {
        const redirectUrl = new URL("/login", req.url);
        redirectUrl.searchParams.set("error", "Your account has been removed");
        redirectUrl.searchParams.set("from", req.nextUrl.pathname); // 👈 keep last URL
        const response = NextResponse.redirect(redirectUrl);
        response.cookies.delete("sb-access-token");
        response.cookies.delete("sb-refresh-token");
        return response;
      }
    } catch (err) {
      console.error("Admin check failed:", err.message);
      const redirectUrl = new URL("/login", req.url);
      redirectUrl.searchParams.set("error", "Unexpected error. Try again.");
      redirectUrl.searchParams.set("from", req.nextUrl.pathname);
      const response = NextResponse.redirect(redirectUrl);
      response.cookies.delete("sb-access-token");
      response.cookies.delete("sb-refresh-token");
      return response;
    }
  }

  return res;
}

export const config = {
  matcher: ["/admin/:path*"],
};
