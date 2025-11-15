 "use client";
import { ScholarshipForm } from "@/features/scholarships/components/form";
import { createScholarship, CreateScholarshipDto, UpdateScholarshipDto } from "@/features/scholarships/api";
import { useState } from "react";
import { toast } from "sonner";
import { extractApiErrorMessage } from "@/types/http";
import { useRouter } from "next/navigation";

export default function ScholarshipCreatePage() {
	const [submitting, setSubmitting] = useState(false);
	const router = useRouter();

	return (
		<div className="p-6 space-y-4">
			<h1 className="text-xl font-semibold">Create Scholarship</h1>
			<ScholarshipForm
				mode="create"
				submitting={submitting}
				onSubmit={async (values: CreateScholarshipDto | UpdateScholarshipDto) => {
					try {
						setSubmitting(true);
						// Type assertion vì mode="create" nên values sẽ là CreateScholarshipDto
						await createScholarship(values as CreateScholarshipDto);
						toast.success("Tạo học bổng thành công");
						router.push("/dashboard/scholarships");
					} catch (e: unknown) {
						toast.error(extractApiErrorMessage(e));
					} finally {
						setSubmitting(false);
					}
				}}
			/>
		</div>
	);
}


