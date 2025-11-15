import { NextResponse } from "next/server";

export async function POST(request: Request) {
	try {
		const body = await request.json();
		const res = await fetch(`${process.env.BACKEND_URL ?? "https://scholarship-app-be-production.up.railway.app"}/auth/login`, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(body),
			cache: "no-store",
		});
		const data = await res.json();
		if (!res.ok) {
			return NextResponse.json(data, { status: res.status });
		}
		
		// Debug: log toàn bộ response để xem structure
		console.log(`[Login] Full response from backend:`, JSON.stringify(data, null, 2));
		
		// Thử nhiều field names có thể có
		const token = data?.access_token || data?.accessToken || data?.token || data?.data?.access_token;
		console.log(`[Login] Token found:`, { 
			hasToken: !!token, 
			tokenLength: token?.length,
			field: token ? (data?.access_token ? 'access_token' : data?.accessToken ? 'accessToken' : data?.token ? 'token' : 'data.access_token') : 'none'
		});
		
		if (!token) {
			console.warn(`[Login] No token in response! Available keys:`, Object.keys(data));
			return NextResponse.json(data, { status: 200 });
		}

		// Token sẽ được lưu vào localStorage ở client-side
		// Chỉ cần return response với data
		console.log(`[Login] Token will be saved to localStorage by client`);
		return NextResponse.json(data, { status: 200 });
	} catch {
		return NextResponse.json({ message: "Login failed" }, { status: 500 });
	}
}



