import { NextResponse } from "next/server";

export async function POST() {
	const res = NextResponse.json({ ok: true });
	const isProduction = process.env.NODE_ENV === "production";
	res.cookies.set("access_token", "", {
		httpOnly: true,
		sameSite: "lax",
		secure: isProduction,
		path: "/",
		maxAge: 0,
	});
	return res;
}


