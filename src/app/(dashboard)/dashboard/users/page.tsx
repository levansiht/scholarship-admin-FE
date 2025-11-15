 "use client";
import { useSearchParams, useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { listUsers } from "@/features/users/api";
import Link from "next/link";

export default function UsersPage() {
	const sp = useSearchParams();
	const router = useRouter();
	const page = Number(sp.get("page") ?? "1");
	const limit = Number(sp.get("limit") ?? "20"); // Tăng limit để load nhiều hơn

	const query = useQuery({
		queryKey: ["users", { page, limit }],
		queryFn: async () => {
			try {
				// Load tất cả users ban đầu (không filter)
				const data = await listUsers({ page, limit });
				console.log("[Users] Data received:", data);
				console.log("[Users] Total users:", data.total, "Current page:", data.page);
				return data;
			} catch (error) {
				console.error("[Users] Error fetching:", error);
				throw error;
			}
		},
	});

	const setPage = (p: number) => {
		const url = new URL(window.location.href);
		url.searchParams.set("page", String(p));
		router.push(url.pathname + "?" + url.searchParams.toString());
	};

	return (
		<div className="p-6 space-y-4">
			<h1 className="text-xl font-semibold">Users</h1>
			<div className="rounded-md border overflow-x-auto">
				<table className="w-full text-sm">
					<thead>
						<tr className="border-b">
							<th className="text-left p-2">Email</th>
							<th className="text-left p-2">Role</th>
							<th className="text-left p-2">Status</th>
							<th className="text-right p-2">Actions</th>
						</tr>
					</thead>
					<tbody>
						{query.isLoading ? (
							<tr><td className="p-2" colSpan={4}>Đang tải...</td></tr>
						) : query.isError ? (
							<tr><td className="p-2 text-red-500" colSpan={4}>
								Lỗi: {query.error instanceof Error ? query.error.message : "Unknown error"}
								<br />
								<button onClick={() => query.refetch()} className="mt-2 text-blue-500 underline">
									Thử lại
								</button>
							</td></tr>
						) : !query.data || query.data.data.length === 0 ? (
							<tr><td className="p-2" colSpan={4}>Không có người dùng</td></tr>
						) : (
							query.data.data.map((u) => (
								<tr key={u.id} className="border-b">
									<td className="p-2">{u.email}</td>
									<td className="p-2">{u.role}</td>
									<td className="p-2">{u.status}</td>
									<td className="p-2 text-right">
										<Link className="underline" href={`/dashboard/users/${u.id}`}>Xem</Link>
									</td>
								</tr>
							))
						)}
					</tbody>
				</table>
			</div>
			<div className="flex justify-end gap-2">
				<button
					className="px-3 py-1 border rounded disabled:opacity-50"
					disabled={page <= 1}
					onClick={() => setPage(page - 1)}
				>
					Prev
				</button>
				<button
					className="px-3 py-1 border rounded disabled:opacity-50"
					disabled={query.isLoading || (page * limit >= (query.data?.total ?? 0))}
					onClick={() => setPage(page + 1)}
				>
					Next
				</button>
			</div>
		</div>
	);
}


