 "use client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { listRequirements, createRequirement, updateRequirement, deleteRequirement } from "../api";
import { CreateRequirementDto, UpdateRequirementDto } from "../types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useState } from "react";
import { toast } from "sonner";
import { extractApiErrorMessage } from "@/types/http";

type Props = {
	scholarshipId: string;
};

export function RequirementsList({ scholarshipId }: Props) {
	const qc = useQueryClient();
	const query = useQuery({
		queryKey: ["requirements", scholarshipId],
		queryFn: () => listRequirements(scholarshipId),
	});

	const [open, setOpen] = useState(false);
	const [title, setTitle] = useState("");
	const [description, setDescription] = useState("");
	const [isRequired, setIsRequired] = useState(true);
	const [displayOrder, setDisplayOrder] = useState(0);

	const createMut = useMutation({
		mutationFn: (body: CreateRequirementDto) => createRequirement(scholarshipId, body),
		onSuccess: () => {
			toast.success("Đã thêm requirement");
			qc.invalidateQueries({ queryKey: ["requirements", scholarshipId] });
			setOpen(false);
			setTitle(""); setDescription(""); setIsRequired(true); setDisplayOrder(0);
		},
		onError: (e: unknown) => toast.error(extractApiErrorMessage(e)),
	});

	const updateMut = useMutation({
		mutationFn: ({ id, body }: { id: string; body: UpdateRequirementDto }) =>
			updateRequirement(scholarshipId, id, body),
		onSuccess: () => {
			toast.success("Đã cập nhật");
			qc.invalidateQueries({ queryKey: ["requirements", scholarshipId] });
		},
		onError: (e: unknown) => toast.error(extractApiErrorMessage(e)),
	});

	const deleteMut = useMutation({
		mutationFn: (id: string) => deleteRequirement(scholarshipId, id),
		onSuccess: () => {
			toast.success("Đã xóa");
			qc.invalidateQueries({ queryKey: ["requirements", scholarshipId] });
		},
		onError: (e: unknown) => toast.error(extractApiErrorMessage(e)),
	});

	return (
		<div className="space-y-3">
			<div className="flex items-center justify-between">
				<h2 className="text-lg font-semibold">Requirements</h2>
				<Dialog open={open} onOpenChange={setOpen}>
					<DialogTrigger asChild>
						<Button>Thêm requirement</Button>
					</DialogTrigger>
					<DialogContent>
						<DialogHeader>
							<DialogTitle>Thêm requirement</DialogTitle>
						</DialogHeader>
						<div className="grid gap-3">
							<div className="space-y-2">
								<label className="text-sm font-medium">Title</label>
								<Input value={title} onChange={(e) => setTitle(e.target.value)} />
							</div>
							<div className="space-y-2">
								<label className="text-sm font-medium">Description</label>
								<Input value={description} onChange={(e) => setDescription(e.target.value)} />
							</div>
							<div className="flex items-center gap-2">
								<Checkbox checked={isRequired} onCheckedChange={(v) => setIsRequired(!!v)} />
								<span className="text-sm">Bắt buộc</span>
							</div>
							<div className="space-y-2">
								<label className="text-sm font-medium">Display order</label>
								<Input
									type="number"
									value={displayOrder}
									onChange={(e) => setDisplayOrder(Number(e.target.value))}
								/>
							</div>
						</div>
						<DialogFooter>
							<Button
								onClick={() =>
									createMut.mutate({ title, description, isRequired, displayOrder })
								}
								disabled={createMut.isPending}
							>
								{createMut.isPending ? "Đang lưu..." : "Lưu"}
							</Button>
						</DialogFooter>
					</DialogContent>
				</Dialog>
			</div>
			<div className="rounded-md border overflow-x-auto">
				<table className="w-full text-sm">
					<thead>
						<tr className="border-b">
							<th className="text-left p-2">Title</th>
							<th className="text-left p-2">Required</th>
							<th className="text-left p-2">Order</th>
							<th className="text-right p-2">Actions</th>
						</tr>
					</thead>
					<tbody>
						{query.isLoading ? (
							<tr><td className="p-2" colSpan={4}>Đang tải...</td></tr>
						) : (query.data?.data ?? []).length === 0 ? (
							<tr><td className="p-2" colSpan={4}>Chưa có requirement</td></tr>
						) : (
							query.data?.data.map((r) => (
								<tr key={r.id} className="border-b">
									<td className="p-2">{r.title}</td>
									<td className="p-2">{r.isRequired ? "Yes" : "No"}</td>
									<td className="p-2">{r.displayOrder}</td>
									<td className="p-2 text-right space-x-2">
										<Button
											size="sm"
											variant="outline"
											onClick={() =>
												updateMut.mutate({ id: r.id, body: { isRequired: !r.isRequired } })
											}
										>
											Toggle required
										</Button>
										<Button
											size="sm"
											variant="destructive"
											onClick={() => deleteMut.mutate(r.id)}
										>
											Xóa
										</Button>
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


