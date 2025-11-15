import { api } from "@/lib/axios";
import { parseResponse } from "@/lib/api-helpers";
import { z } from "zod";
import { CategorySchema } from "./types";

export async function listAllCategories() {
	return parseResponse(api.get("/scholarships/categories"), z.object({ data: z.array(CategorySchema).optional() }));
}

export async function addCategoryToScholarship(scholarshipId: string, categoryId: string) {
	return parseResponse(
		api.post(`/scholarships/${scholarshipId}/categories`, { categoryId }),
		z.object({
			scholarshipId: z.string(),
			categoryId: z.string(),
			name: z.string(),
			createdAt: z.string().datetime().optional(),
		})
	);
}

export async function removeCategoryFromScholarship(scholarshipId: string, categoryId: string) {
	// API returns 204 no content; accept empty success
	await api.delete(`/scholarships/${scholarshipId}/categories/${categoryId}`);
	return { ok: true as const };
}


