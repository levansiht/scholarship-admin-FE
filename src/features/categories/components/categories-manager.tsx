 "use client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { listAllCategories, addCategoryToScholarship, removeCategoryFromScholarship } from "../api";
import { getScholarshipById } from "@/features/scholarships/api";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { extractApiErrorMessage } from "@/types/http";

type Props = {
	scholarshipId: string;
};

export function CategoriesManager({ scholarshipId }: Props) {
	const qc = useQueryClient();
	const allCats = useQuery({
		queryKey: ["categories", "all"],
		queryFn: () => listAllCategories(),
	});
	const sch = useQuery({
		queryKey: ["scholarship", scholarshipId, "basic"],
		queryFn: () => getScholarshipById(scholarshipId),
	});

	const addMut = useMutation({
		mutationFn: (categoryId: string) => addCategoryToScholarship(scholarshipId, categoryId),
		onSuccess: () => {
			toast.success("Đã thêm category");
			qc.invalidateQueries({ queryKey: ["scholarship", scholarshipId, "basic"] });
		},
		onError: (e: unknown) => toast.error(extractApiErrorMessage(e)),
	});

	const removeMut = useMutation({
		mutationFn: (categoryId: string) => removeCategoryFromScholarship(scholarshipId, categoryId),
		onSuccess: () => {
			toast.success("Đã gỡ category");
			qc.invalidateQueries({ queryKey: ["scholarship", scholarshipId, "basic"] });
		},
		onError: (e: unknown) => toast.error(extractApiErrorMessage(e)),
	});

	const assigned = sch.data?.categories ?? [];
	const assignedIds = new Set(assigned.map((c) => c.id));

	return (
		<div className="space-y-4">
			<h2 className="text-lg font-semibold">Categories</h2>
			<div className="space-y-2">
				<div className="text-sm text-muted-foreground">Đã gán:</div>
				<div className="flex flex-wrap gap-2">
					{assigned.length === 0 ? (
						<span className="text-sm">Chưa có category</span>
					) : (
						assigned.map((c) => (
							<Badge key={c.id} className="gap-2">
								{c.name}
								<Button
									size="sm"
									variant="ghost"
									onClick={() => removeMut.mutate(c.id)}
								>
									×
								</Button>
							</Badge>
						))
					)}
				</div>
			</div>

			<div className="space-y-2">
				<div className="text-sm text-muted-foreground">Tất cả categories:</div>
				<div className="flex flex-wrap gap-2">
					{allCats.isLoading ? (
						<span className="text-sm">Đang tải...</span>
					) : (allCats.data?.data ?? [])?.length === 0 ? (
						<span className="text-sm">Không có category</span>
					) : (
						(allCats.data?.data ?? []).map((c) => {
							const isAssigned = assignedIds.has(c.id);
							return (
								<Button
                                    key={c.id}
									size="sm"
									variant={isAssigned ? "secondary" : "outline"}
									onClick={() => !isAssigned && addMut.mutate(c.id)}
									disabled={isAssigned || addMut.isPending}
								>
									{c.name}
								</Button>
							);
						})
					)}
				</div>
			</div>
		</div>
	);
}


