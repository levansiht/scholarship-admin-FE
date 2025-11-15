 "use client";
import { useParams } from "next/navigation";
import { DocumentsList } from "@/features/documents/components/documents-list";

export default function DocumentsPage() {
	const params = useParams<{ id: string }>();
	return (
		<div className="p-6 space-y-4">
			<h1 className="text-xl font-semibold">Documents</h1>
			<DocumentsList scholarshipId={params.id} />
		</div>
	);
}


