 "use client";
import { useSearchParams, useRouter } from "next/navigation";
import { ScholarshipsFilters, ScholarshipsFilterValues } from "@/features/scholarships/components/filters";
import { useScholarships } from "@/features/scholarships/hooks";
import { ScholarshipsTable } from "@/features/scholarships/components/table";
import { PaginationControl } from "@/components/pagination/pagination-control";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ScholarshipStatus } from "@/shared/constants/enums";

export default function ScholarshipsPage() {
	const sp = useSearchParams();
	const router = useRouter();
	const page = Number(sp.get("page") ?? "1");
	const limit = Number(sp.get("limit") ?? "20"); // Tăng limit để load nhiều hơn
	// Chỉ filter khi user chọn (không filter ban đầu)
	const keyword = sp.get("keyword") ?? undefined;
	const statusParam = sp.get("status");
	const status = (statusParam && statusParam !== "all" ? (statusParam as ScholarshipStatus) : undefined);

	const query = useScholarships({
		page,
		limit,
		keyword,
		status,
	});
	const data = query.data as import("@/features/scholarships/api").ListScholarshipsResponse | undefined;
	
	console.log("[Scholarships] Filters:", { keyword, status });
	console.log("[Scholarships] Data:", data);

	const onFilter = (values: ScholarshipsFilterValues) => {
		const url = new URL(window.location.href);
		url.searchParams.delete("page");
		if (values.keyword) url.searchParams.set("keyword", values.keyword);
		else url.searchParams.delete("keyword");
		if (values.status) url.searchParams.set("status", values.status);
		else url.searchParams.delete("status");
		router.push(url.pathname + "?" + url.searchParams.toString());
	};

	return (
		<div className="p-6 space-y-4">
			<div className="flex items-center justify-between gap-3">
				<h1 className="text-xl font-semibold">Scholarships</h1>
				<Link href="/dashboard/scholarships/new">
					<Button>Tạo học bổng</Button>
				</Link>
			</div>
			<ScholarshipsFilters
				defaultValues={{ keyword, status }}
				onSubmit={onFilter}
			/>
			<ScholarshipsTable data={data?.data ?? []} loading={query.isLoading} />
			<PaginationControl
				page={data?.page ?? page}
				totalPages={data?.totalPages ?? 1}
			/>
		</div>
	);
}


