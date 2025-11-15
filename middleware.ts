import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
	// Đọc token từ Authorization header hoặc cookie (fallback)
	const authHeader = req.headers.get("authorization");
	const tokenFromHeader = authHeader?.replace("Bearer ", "");
	const tokenFromCookie = req.cookies.get("access_token")?.value;
	const token = tokenFromHeader || tokenFromCookie;
	
	const { pathname } = req.nextUrl;

	// Protect dashboard routes
	if (pathname.startsWith("/dashboard")) {
		// Không check token ở middleware vì axios interceptor sẽ handle
		// Chỉ redirect nếu không có token và đang ở client-side
		return NextResponse.next();
	}

	// Redirect logged-in users away from auth pages
	if (pathname === "/login" || pathname === "/register") {
		// Không check token ở middleware, để client-side handle
		return NextResponse.next();
	}

	// Root route → send to login (client sẽ redirect nếu có token)
	if (pathname === "/") {
		const url = req.nextUrl.clone();
		url.pathname = "/login";
		return NextResponse.redirect(url);
	}

	return NextResponse.next();
}

export const config = {
	matcher: ["/", "/login", "/register", "/dashboard/:path*"],
};


