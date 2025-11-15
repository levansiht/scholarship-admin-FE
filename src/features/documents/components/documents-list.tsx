 "use client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { listScholarshipDocuments, uploadScholarshipDocument, deleteScholarshipDocument } from "../api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { extractApiErrorMessage } from "@/types/http";

type Props = {
	scholarshipId: string;
};

export function DocumentsList({ scholarshipId }: Props) {
	const qc = useQueryClient();
	const query = useQuery({
		queryKey: ["documents", scholarshipId],
		queryFn: () => listScholarshipDocuments(scholarshipId),
	});

	const fileRef = useRef<HTMLInputElement | null>(null);
	const [title, setTitle] = useState("");
	const [description, setDescription] = useState("");

	const uploadMut = useMutation({
		mutationFn: (fd: FormData) => uploadScholarshipDocument(scholarshipId, fd),
		onSuccess: () => {
			toast.success("Tải lên thành công");
			qc.invalidateQueries({ queryKey: ["documents", scholarshipId] });
			setTitle(""); setDescription("");
			if (fileRef.current) fileRef.current.value = "";
		},
		onError: (e: unknown) => toast.error(extractApiErrorMessage(e)),
	});

	const deleteMut = useMutation({
		mutationFn: (id: string) => deleteScholarshipDocument(scholarshipId, id),
		onSuccess: () => {
			toast.success("Đã xóa tài liệu");
			qc.invalidateQueries({ queryKey: ["documents", scholarshipId] });
		},
		onError: (e: unknown) => toast.error(extractApiErrorMessage(e)),
	});

	const onUpload = () => {
		const file = fileRef.current?.files?.[0];
		if (!file) {
			toast.error("Vui lòng chọn file");
			return;
		}
		const fd = new FormData();
		fd.append("file", file);
		if (title) fd.append("title", title);
		if (description) fd.append("description", description);
		uploadMut.mutate(fd);
	};

	return (
		<div className="space-y-4">
			<div className="grid grid-cols-1 gap-3 md:grid-cols-3">
				<Input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
				<Input placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} />
				<div className="flex gap-2">
					<Input type="file" ref={fileRef} />
					<Button onClick={onUpload} disabled={uploadMut.isPending}>
						{uploadMut.isPending ? "Đang tải..." : "Upload"}
					</Button>
				</div>
			</div>

			<div className="rounded-md border overflow-x-auto">
				<table className="w-full text-sm">
					<thead>
						<tr className="border-b">
							<th className="text-left p-2">Title</th>
							<th className="text-left p-2">File</th>
							<th className="text-left p-2">Type</th>
							<th className="text-left p-2">Size</th>
							<th className="text-right p-2">Actions</th>
						</tr>
					</thead>
					<tbody>
						{query.isLoading ? (
							<tr><td className="p-2" colSpan={5}>Đang tải...</td></tr>
						) : (query.data?.data ?? []).length === 0 ? (
							<tr><td className="p-2" colSpan={5}>Chưa có tài liệu</td></tr>
						) : (
							query.data?.data.map((d) => (
								<tr key={d.id} className="border-b">
									<td className="p-2">{d.title ?? "-"}</td>
									<td className="p-2">{d.fileName}</td>
									<td className="p-2">{d.fileType ?? "-"}</td>
									<td className="p-2">{d.fileSize ? `${(d.fileSize / 1024).toFixed(1)} KB` : "-"}</td>
									<td className="p-2 text-right space-x-2">
										{d.id && (
											<a
												className="underline text-blue-600"
												href={`/scholarships/${scholarshipId}/documents/${d.id}/download`}
												target="_blank"
											>
												Download
											</a>
										)}
										<Button
											size="sm"
											variant="destructive"
											onClick={() => deleteMut.mutate(d.id)}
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


