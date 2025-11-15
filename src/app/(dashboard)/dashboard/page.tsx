"use client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuthStore } from "@/store/auth";

export default function DashboardPage() {
	const user = useAuthStore((s) => s.user);
	const hasHydrated = useAuthStore((s) => s.hasHydrated);

	// Middleware đã check cookie và cho phép vào dashboard
	// Chỉ cần đợi hydration để hiển thị user info
	// Không redirect ở đây vì middleware đã handle authentication

	return (
		<div className="p-6 space-y-6">
			<h1 className="text-2xl font-semibold">Dashboard</h1>
			<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
				<Card>
					<CardHeader>
						<CardTitle>Welcome</CardTitle>
					</CardHeader>
					<CardContent>
						{hasHydrated && user ? (
							<p className="text-sm">
								Xin chào {user.fullName ?? user.email}! Role: {user.role}
							</p>
						) : (
							<p className="text-sm">Loading...</p>
						)}
					</CardContent>
				</Card>
			</div>
		</div>
	);
}


