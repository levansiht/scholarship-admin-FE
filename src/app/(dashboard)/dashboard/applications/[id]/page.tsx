 "use client";
import { useParams } from "next/navigation";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getApplication, approveApplication, rejectApplication, withdrawApplication, uploadApplicationDocuments } from "@/features/applications/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useRef } from "react";
import { toast } from "sonner";
import { extractApiErrorMessage } from "@/types/http";

export default function ApplicationDetailPage() {
	const params = useParams<{ id: string }>();
	const qc = useQueryClient();
	const query = useQuery({
		queryKey: ["application", params.id],
		queryFn: () => getApplication(params.id),
	});

	const approveMut = useMutation({
		mutationFn: () => approveApplication(params.id),
		onSuccess: () => {
			toast.success("Đã approve");
			qc.invalidateQueries({ queryKey: ["application", params.id] });
		},
		onError: (e: unknown) => toast.error(extractApiErrorMessage(e)),
	});
	const rejectMut = useMutation({
		mutationFn: () => rejectApplication(params.id),
		onSuccess: () => {
			toast.success("Đã reject");
			qc.invalidateQueries({ queryKey: ["application", params.id] });
		},
		onError: (e: unknown) => toast.error(extractApiErrorMessage(e)),
	});
	const withdrawMut = useMutation({
		mutationFn: () => withdrawApplication(params.id),
		onSuccess: () => {
			toast.success("Đã withdraw");
			qc.invalidateQueries({ queryKey: ["application", params.id] });
		},
		onError: (e: unknown) => toast.error(extractApiErrorMessage(e)),
	});

	const fileRef = useRef<HTMLInputElement | null>(null);
	const uploadMut = useMutation({
		mutationFn: (files: File[]) => uploadApplicationDocuments(params.id, files),
		onSuccess: () => {
			toast.success("Đã upload tài liệu");
			if (fileRef.current) fileRef.current.value = "";
		},
		onError: (e: unknown) => toast.error(extractApiErrorMessage(e)),
	});

	if (query.isLoading) return <div className="p-6">Đang tải...</div>;
	if (!query.data) return <div className="p-6">Không tìm thấy đơn</div>;

	const app = query.data;

	return (
		<div className="p-6 space-y-4">
			<h1 className="text-xl font-semibold">Application {app.id}</h1>
			<div className="grid grid-cols-2 gap-3 text-sm">
				<div>Scholarship: {app.scholarshipId}</div>
				<div>Status: {app.status}</div>
				<div>Created: {app.createdAt}</div>
				<div>Updated: {app.updatedAt}</div>
			</div>
			<div className="flex gap-2">
				<Button onClick={() => approveMut.mutate()} disabled={approveMut.isPending}>Approve</Button>
				<Button variant="outline" onClick={() => rejectMut.mutate()} disabled={rejectMut.isPending}>Reject</Button>
				<Button variant="secondary" onClick={() => withdrawMut.mutate()} disabled={withdrawMut.isPending}>Withdraw</Button>
			</div>
			<div className="flex items-center gap-2">
				<Input type="file" multiple ref={fileRef} />
				<Button
					onClick={() => {
						const files = Array.from(fileRef.current?.files ?? []);
						if (files.length === 0) {
							toast.error("Chọn ít nhất 1 file");
							return;
						}
						uploadMut.mutate(files);
					}}
					disabled={uploadMut.isPending}
				>
					{uploadMut.isPending ? "Đang upload..." : "Upload documents"}
				</Button>
			</div>
		</div>
	);
}


