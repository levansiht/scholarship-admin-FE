import { NextRequest, NextResponse } from "next/server";

const BE = process.env.BACKEND_URL ?? "https://scholarship-app-be-production.up.railway.app";

async function proxy(req: NextRequest) {
	const url = new URL(req.url);
	const path = url.pathname.replace(/^\/api\//, "");
	const targetUrl = `${BE}/${path}${url.search}`;

	// Đọc token từ Authorization header (được set bởi axios interceptor)
	const authHeader = req.headers.get("authorization");
	const token = authHeader?.replace("Bearer ", "");

	const headers = new Headers(req.headers);
	headers.set("host", new URL(BE).host);
	if (token) {
		headers.set("Authorization", `Bearer ${token}`);
	}
	// Xóa cookie header để không forward cookies không cần thiết
	headers.delete("cookie");

	const body = req.method === "GET" || req.method === "HEAD" ? undefined : await req.arrayBuffer();
	const init: RequestInit = {
		method: req.method,
		headers,
		body,
	};

	const beRes = await fetch(targetUrl, init);
	const beBody = await beRes.arrayBuffer();
	const resHeaders = new Headers(beRes.headers);
	// sanitize hop-by-hop headers
	resHeaders.delete("set-cookie");
	resHeaders.delete("transfer-encoding");
	return new NextResponse(beBody, { status: beRes.status, headers: resHeaders });
}

export const GET = proxy;
export const POST = proxy;
export const PATCH = proxy;
export const PUT = proxy;
export const DELETE = proxy;


