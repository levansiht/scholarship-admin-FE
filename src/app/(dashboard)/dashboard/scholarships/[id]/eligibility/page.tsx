 "use client";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { getEligibility, setEligibility, updateEligibility } from "@/features/eligibility/api";
import { EligibilityForm } from "@/features/eligibility/components/eligibility-form";
import { toast } from "sonner";
import { extractApiErrorMessage } from "@/types/http";
import { SetEligibilityDto, UpdateEligibilityDto } from "@/features/eligibility/types";

export default function EligibilityPage() {
	const params = useParams<{ id: string }>();
	const [loading, setLoading] = useState(true);
	const [saving, setSaving] = useState(false);
	const [data, setData] = useState<unknown>(null);

	useEffect(() => {
		const run = async () => {
		try {
				setLoading(true);
				const res = await getEligibility(params.id);
				setData(res);
		} catch {
				// If 404, treat as no existing eligibility (optional depending on API behavior)
				setData(null);
			} finally {
				setLoading(false);
			}
		};
		run();
	}, [params.id]);

	if (loading) return <div className="p-6">Đang tải...</div>;

	const hasExisting = !!data;

	return (
		<div className="p-6 space-y-4">
			<h1 className="text-xl font-semibold">Eligibility</h1>
			{hasExisting ? (
				<EligibilityForm
					mode="update"
					defaultValues={(data as UpdateEligibilityDto) ?? {}}
					submitting={saving}
					onSubmit={async (values: UpdateEligibilityDto) => {
						try {
							setSaving(true);
							await updateEligibility(params.id, values);
							const res = await getEligibility(params.id);
							setData(res);
							toast.success("Lưu tiêu chí thành công");
						} catch (e: unknown) {
							toast.error(extractApiErrorMessage(e));
						} finally {
							setSaving(false);
						}
					}}
				/>
			) : (
				<EligibilityForm
					mode="set"
					defaultValues={(data as SetEligibilityDto) ?? {}}
					submitting={saving}
					onSubmit={async (values: SetEligibilityDto) => {
						try {
							setSaving(true);
							await setEligibility(params.id, values);
							const res = await getEligibility(params.id);
							setData(res);
							toast.success("Lưu tiêu chí thành công");
						} catch (e: unknown) {
							toast.error(extractApiErrorMessage(e));
						} finally {
							setSaving(false);
						}
					}}
				/>
			)}
		</div>
	);
}


