 "use client";
import { useParams } from "next/navigation";
import { CategoriesManager } from "@/features/categories/components/categories-manager";

export default function CategoriesPage() {
	const params = useParams<{ id: string }>();
	return (
		<div className="p-6 space-y-4">
			<CategoriesManager scholarshipId={params.id} />
		</div>
	);
}


