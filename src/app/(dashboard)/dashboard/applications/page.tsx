 "use client";
import { useSearchParams, useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { listApplications } from "@/features/applications/api";
import { ApplicationStatus } from "@/shared/constants/enums";
import Link from "next/link";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Suspense } from "react";

function ApplicationsPageContent() {
	const sp = useSearchParams();
	const router = useRouter();
	const page = Number(sp.get("page") ?? "1");
	const limit = Number(sp.get("limit") ?? "20"); // Tăng limit để load nhiều hơn
	// Chỉ filter khi user chọn (không filter ban đầu)
	const statusParam = sp.get("status");
	const status = statusParam && statusParam !== "all" ? (statusParam as ApplicationStatus) : undefined;
	const scholarshipId = sp.get("scholarshipId") ?? undefined;

	const query = useQuery({
		queryKey: ["applications", { page, limit, status, scholarshipId }],
		queryFn: async () => {
			try {
				// Load tất cả applications ban đầu, chỉ filter khi có params
				const data = await listApplications({ page, limit, status, scholarshipId });
				console.log("[Applications] Data received:", data);
				console.log("[Applications] Filters:", { status, scholarshipId });
				console.log("[Applications] Total:", data.total ?? 0, "Current page:", data.page ?? page);
				return data;
			} catch (error) {
				console.error("[Applications] Error fetching:", error);
				throw error;
			}
		},
	});

	const setParam = (k: string, v?: string) => {
		const url = new URL(window.location.href);
		if (v) url.searchParams.set(k, v);
		else url.searchParams.delete(k);
		router.push(url.pathname + "?" + url.searchParams.toString());
	};

	return (
		<div className="p-6 space-y-4">
			<h1 className="text-xl font-semibold">Applications</h1>
			<div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
				<Select value={status ?? "all"} onValueChange={(v) => setParam("status", v === "all" ? undefined : v)}>
					<SelectTrigger><SelectValue placeholder="Trạng thái" /></SelectTrigger>
					<SelectContent>
						<SelectItem value="all">Tất cả</SelectItem>
						{Object.values(ApplicationStatus).map((s) => (
							<SelectItem key={s} value={s}>{s}</SelectItem>
						))}
					</SelectContent>
				</Select>
				<input
					className="border rounded-md px-3 py-2"
					placeholder="Scholarship ID"
					defaultValue={scholarshipId ?? ""}
					onBlur={(e) => setParam("scholarshipId", e.target.value || undefined)}
				/>
			</div>
			<div className="rounded-md border overflow-x-auto">
				<table className="w-full text-sm">
					<thead>
						<tr className="border-b">
							<th className="text-left p-2">ID</th>
							<th className="text-left p-2">Scholarship</th>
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
						) : (query.data?.data ?? []).length === 0 ? (
							<tr><td className="p-2" colSpan={4}>Không có đơn</td></tr>
						) : (
							query.data?.data.map((a) => (
								<tr key={a.id} className="border-b">
									<td className="p-2">{a.id}</td>
									<td className="p-2">{a.scholarshipId}</td>
									<td className="p-2">{a.status}</td>
									<td className="p-2 text-right">
										<Link className="underline" href={`/dashboard/applications/${a.id}`}>Xem</Link>
									</td>
								</tr>
							))
						)}
					</tbody>
				</table>
			</div>
		</div>
	);
}

export default function ApplicationsPage() {
	return (
		<Suspense fallback={<div className="p-6">Đang tải...</div>}>
			<ApplicationsPageContent />
		</Suspense>
	);
}


