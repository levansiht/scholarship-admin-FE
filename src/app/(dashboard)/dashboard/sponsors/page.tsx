 "use client";
import { useSearchParams, useRouter } from "next/navigation";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { listSponsors, getSponsorProfileByUserId, verifySponsor } from "@/features/sponsors/api";
import { toast } from "sonner";
import { extractApiErrorMessage } from "@/types/http";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function SponsorsPage() {
	const sp = useSearchParams();
	const router = useRouter();
	const qc = useQueryClient();
	const page = Number(sp.get("page") ?? "1");
	const limit = Number(sp.get("limit") ?? "20");
	const searchUserId = sp.get("userId") ?? undefined;

	// List tất cả sponsors ban đầu
	const listQuery = useQuery({
		queryKey: ["sponsors", { page, limit }],
		queryFn: async () => {
			try {
				const data = await listSponsors({ page, limit });
				console.log("[Sponsors] List data received:", data);
				return data;
			} catch (error) {
				console.error("[Sponsors] Error fetching list:", error);
				throw error;
			}
		},
	});

	// Query để tìm sponsor cụ thể nếu có searchUserId
	const detailQuery = useQuery({
		queryKey: ["sponsor", searchUserId],
		queryFn: () => getSponsorProfileByUserId(searchUserId!),
		enabled: !!searchUserId,
	});

	const verifyMut = useMutation({
		mutationFn: (userId: string) => verifySponsor(userId),
		onSuccess: () => {
			toast.success("Đã verify sponsor");
			qc.invalidateQueries({ queryKey: ["sponsor"] });
			qc.invalidateQueries({ queryKey: ["sponsors"] });
		},
		onError: (e: unknown) => toast.error(extractApiErrorMessage(e)),
	});

	const setParam = (k: string, v?: string) => {
		const url = new URL(window.location.href);
		if (v) url.searchParams.set(k, v);
		else url.searchParams.delete(k);
		router.push(url.pathname + "?" + url.searchParams.toString());
	};

	const setPage = (p: number) => {
		const url = new URL(window.location.href);
		url.searchParams.set("page", String(p));
		router.push(url.pathname + "?" + url.searchParams.toString());
	};

	return (
		<div className="p-6 space-y-4">
			<h1 className="text-xl font-semibold">Sponsors</h1>
			
			{/* Search by userId */}
			<div className="flex gap-2">
				<Input 
					placeholder="Tìm theo User ID" 
					defaultValue={searchUserId ?? ""}
					onBlur={(e) => setParam("userId", e.target.value || undefined)}
				/>
			</div>

			{/* Show detail if searching */}
			{searchUserId && (
				<div className="border rounded-md p-4">
					{detailQuery.isLoading ? (
						<div>Đang tải...</div>
					) : detailQuery.isError ? (
						<div className="text-red-500">
							Lỗi: {detailQuery.error instanceof Error ? detailQuery.error.message : "Unknown error"}
						</div>
					) : detailQuery.data ? (
						<div className="space-y-2 text-sm">
							<div><strong>User ID:</strong> {searchUserId}</div>
							<div><strong>Tổ chức:</strong> {detailQuery.data.organizationName}</div>
							<div><strong>Type:</strong> {detailQuery.data.organizationType}</div>
							<div><strong>Website:</strong> {detailQuery.data.website ?? "-"}</div>
							<div><strong>Verified:</strong> {detailQuery.data.verified ? "Yes" : "No"}</div>
							<Button 
								onClick={() => verifyMut.mutate(searchUserId)} 
								disabled={verifyMut.isPending || detailQuery.data.verified}
							>
								{verifyMut.isPending ? "Đang xác minh..." : "Verify"}
							</Button>
						</div>
					) : (
						<div>Không tìm thấy sponsor</div>
					)}
				</div>
			)}

			{/* List all sponsors (users with role SPONSOR) */}
			<div className="rounded-md border overflow-x-auto">
				<table className="w-full text-sm">
					<thead>
						<tr className="border-b">
							<th className="text-left p-2">ID</th>
							<th className="text-left p-2">Email</th>
							<th className="text-left p-2">Status</th>
							<th className="text-right p-2">Actions</th>
						</tr>
					</thead>
					<tbody>
						{listQuery.isLoading ? (
							<tr><td className="p-2" colSpan={4}>Đang tải...</td></tr>
						) : listQuery.isError ? (
							<tr><td className="p-2 text-red-500" colSpan={4}>
								Lỗi: {listQuery.error instanceof Error ? listQuery.error.message : "Unknown error"}
								<br />
								<button onClick={() => listQuery.refetch()} className="mt-2 text-blue-500 underline">
									Thử lại
								</button>
							</td></tr>
						) : (listQuery.data?.data ?? []).length === 0 ? (
							<tr><td className="p-2" colSpan={4}>Không có sponsor</td></tr>
						) : (
							listQuery.data?.data.map((user) => (
								<tr key={user.id} className="border-b">
									<td className="p-2">{user.id}</td>
									<td className="p-2">{user.email}</td>
									<td className="p-2">{user.status}</td>
									<td className="p-2 text-right">
										<button 
											onClick={() => setParam("userId", user.id)}
											className="text-blue-500 underline mr-2"
										>
											Xem Profile
										</button>
									</td>
								</tr>
							))
						)}
					</tbody>
				</table>
			</div>

			{/* Pagination */}
			{listQuery.data && (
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
						disabled={listQuery.isLoading || (page * limit >= (listQuery.data.total ?? 0))}
						onClick={() => setPage(page + 1)}
					>
						Next
					</button>
				</div>
			)}
		</div>
	);
}


