 "use client";
import { useParams } from "next/navigation";
import { RequirementsList } from "@/features/requirements/components/requirements-list";

export default function RequirementsPage() {
	const params = useParams<{ id: string }>();
	return (
		<div className="p-6 space-y-4">
			<RequirementsList scholarshipId={params.id} />
		</div>
	);
}


