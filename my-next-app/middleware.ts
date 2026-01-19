import { NextRequest, NextResponse } from "next/server";
// import jwt from "jsonwebtoken";

export function middleware(req: NextRequest) {
  console.log("Middleware running on:", req.nextUrl.pathname);

  const token = req.cookies.get("token")?.value;
  console.log("JWT token found:", token);
  const { pathname } = req.nextUrl;
  

  // Already logged in? Redirect from login to dashboard
  if (token && pathname === "/login") {
        console.log("Redirecting logged-in user to /dashboard");

    return NextResponse.redirect(new URL("/dashboard", req.url));
  }

  // Not logged in? Redirect from protected routes
  if (!token && pathname.startsWith("/dashboard")) {
    console.log("Redirecting non-logged-in user to /login");

    return NextResponse.redirect(new URL("/login", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/login", "/dashboard/:path*"],
};
