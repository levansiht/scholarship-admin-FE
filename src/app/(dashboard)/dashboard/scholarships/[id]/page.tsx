 "use client";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { getScholarshipById, updateScholarship, publishScholarship, closeScholarship } from "@/features/scholarships/api";
import { ScholarshipForm } from "@/features/scholarships/components/form";
import { toast } from "sonner";
import { extractApiErrorMessage } from "@/types/http";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

export default function ScholarshipEditPage() {
	const params = useParams<{ id: string }>();
	const router = useRouter();
	const [loading, setLoading] = useState(true);
	const [saving, setSaving] = useState(false);
	const [publishing, setPublishing] = useState(false);
	const [closing, setClosing] = useState(false);
	const [data, setData] = useState<import("@/features/scholarships/types").Scholarship | null>(null);

	useEffect(() => {
		const run = async () => {
			try {
				setLoading(true);
				const sch = await getScholarshipById(params.id);
				setData(sch);
			} catch (e: unknown) {
				toast.error(extractApiErrorMessage(e));
			} finally {
				setLoading(false);
			}
		};
		run();
	}, [params.id]);

	if (loading) return <div className="p-6">Đang tải...</div>;
	if (!data) return <div className="p-6">Không tìm thấy học bổng</div>;

	return (
		<div className="p-6 space-y-4">
			<div className="flex items-center justify-between">
				<h1 className="text-xl font-semibold">Edit Scholarship</h1>
				<div className="flex gap-2">
					<Dialog>
						<DialogTrigger asChild>
							<Button variant="secondary" disabled={publishing}>Publish</Button>
						</DialogTrigger>
						<DialogContent>
							<DialogHeader>
								<DialogTitle>Xác nhận publish</DialogTitle>
							</DialogHeader>
							<p>Chuyển trạng thái học bổng sang OPEN.</p>
							<DialogFooter>
								<Button
									onClick={async () => {
										try {
											setPublishing(true);
											await publishScholarship(params.id);
											toast.success("Đã publish");
											const sch = await getScholarshipById(params.id);
											setData(sch);
										} catch (e: unknown) {
											toast.error(extractApiErrorMessage(e));
										} finally {
											setPublishing(false);
										}
									}}
									disabled={publishing}
								>
									{publishing ? "Đang xử lý..." : "Xác nhận"}
								</Button>
							</DialogFooter>
						</DialogContent>
					</Dialog>
					<Dialog>
						<DialogTrigger asChild>
							<Button variant="outline" disabled={closing}>Close</Button>
						</DialogTrigger>
						<DialogContent>
							<DialogHeader>
								<DialogTitle>Xác nhận close</DialogTitle>
							</DialogHeader>
							<p>Đưa học bổng về trạng thái CLOSED.</p>
							<DialogFooter>
								<Button
									onClick={async () => {
										try {
											setClosing(true);
											await closeScholarship(params.id);
											toast.success("Đã close");
											const sch = await getScholarshipById(params.id);
											setData(sch);
										} catch (e: unknown) {
											toast.error(extractApiErrorMessage(e));
										} finally {
											setClosing(false);
										}
									}}
									disabled={closing}
								>
									{closing ? "Đang xử lý..." : "Xác nhận"}
								</Button>
							</DialogFooter>
						</DialogContent>
					</Dialog>
				</div>
			</div>
			<ScholarshipForm
				mode="update"
				defaultValues={data}
				submitting={saving}
				onSubmit={async (values) => {
					try {
						setSaving(true);
						await updateScholarship(params.id, values);
						toast.success("Cập nhật thành công");
						router.refresh();
					} catch (e: unknown) {
						toast.error(extractApiErrorMessage(e));
					} finally {
						setSaving(false);
					}
				}}
			/>
		</div>
	);
}


