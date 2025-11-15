 "use client";
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination";
	import { useRouter } from "next/navigation";

type Props = {
	page: number;
	totalPages: number;
};

export function PaginationControl({ page, totalPages }: Props) {
	const router = useRouter();

	const goto = (p: number) => {
		const url = new URL(window.location.href);
		url.searchParams.set("page", String(p));
		router.push(url.pathname + "?" + url.searchParams.toString());
	};

	if (totalPages <= 1) return null;

	return (
		<Pagination>
			<PaginationContent>
				<PaginationItem>
					<PaginationPrevious
						onClick={() => page > 1 && goto(page - 1)}
						className={page <= 1 ? "pointer-events-none opacity-50" : ""}
					/>
				</PaginationItem>
				<PaginationItem>
					<PaginationLink isActive>{page}</PaginationLink>
				</PaginationItem>
				<PaginationItem>
					<PaginationNext
						onClick={() => page < totalPages && goto(page + 1)}
						className={page >= totalPages ? "pointer-events-none opacity-50" : ""}
					/>
				</PaginationItem>
			</PaginationContent>
		</Pagination>
	);
}


