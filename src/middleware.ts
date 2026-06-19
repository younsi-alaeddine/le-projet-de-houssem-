import { auth } from "@/auth";
import { NextResponse } from "next/server";

const publicRoutes = [
  "/",
  "/portfolio",
  "/about",
  "/services",
  "/contact",
  "/booking",
  "/login",
  "/register",
];

const authRoutes = ["/login", "/register"];

export default auth((req) => {
  const { nextUrl } = req;
  const isLoggedIn = !!req.auth;
  const pathname = nextUrl.pathname;

  const isPublicRoute =
    publicRoutes.some(
      (route) => pathname === route || pathname.startsWith(`${route}/`)
    ) || pathname.startsWith("/api/auth");

  const isAuthRoute = authRoutes.includes(pathname);
  const isAdminRoute = pathname.startsWith("/admin");
  const isClientRoute = pathname.startsWith("/client");
  const isApiRoute = pathname.startsWith("/api");

  if (isAuthRoute && isLoggedIn) {
    const role = req.auth?.user?.role;
    const redirect =
      role === "ADMIN" ? new URL("/admin", nextUrl) : new URL("/client", nextUrl);
    return NextResponse.redirect(redirect);
  }

  if ((isAdminRoute || isClientRoute) && !isLoggedIn) {
    const loginUrl = new URL("/login", nextUrl);
    loginUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(loginUrl);
  }

  if (isAdminRoute && req.auth?.user?.role !== "ADMIN") {
    return NextResponse.redirect(new URL("/client", nextUrl));
  }

  if (isClientRoute && req.auth?.user?.role === "ADMIN") {
    // Admins can access client routes too
  }

  if (isApiRoute && !pathname.startsWith("/api/auth")) {
    const protectedApiPrefixes = [
      "/api/admin",
      "/api/galleries",
      "/api/upload",
      "/api/analytics",
      "/api/users",
    ];

    const isProtected = protectedApiPrefixes.some((p) => pathname.startsWith(p));

    // Allow public analytics tracking
    if (pathname.startsWith("/api/analytics/track")) {
      return NextResponse.next();
    }

    if (isProtected && !isLoggedIn) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    if (pathname.startsWith("/api/admin") && req.auth?.user?.role !== "ADMIN") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }
  }

  if (isPublicRoute || isLoggedIn) {
    return NextResponse.next();
  }

  return NextResponse.next();
});

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
