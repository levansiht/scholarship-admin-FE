import { api } from "@/lib/axios";
import { z } from "zod";
import { ScholarshipSchema } from "./types";
import { PaginatedResponseSchema } from "@/types/pagination";
import { ScholarshipStatus } from "@/shared/constants/enums";
import { parseResponse } from "@/lib/api-helpers";

export const ListScholarshipsQuerySchema = z.object({
	page: z.number().int().positive().default(1),
	limit: z.number().int().positive().max(100).default(10),
	keyword: z.string().optional(),
	status: z.nativeEnum(ScholarshipStatus).optional(),
});

export type ListScholarshipsQuery = z.infer<typeof ListScholarshipsQuerySchema>;

export const ListScholarshipsResponseSchema = PaginatedResponseSchema(ScholarshipSchema);
export type ListScholarshipsResponse = z.infer<typeof ListScholarshipsResponseSchema>;

export async function listScholarships(params: ListScholarshipsQuery) {
	return parseResponse(api.get("/scholarships", { params }), ListScholarshipsResponseSchema);
}

export const CreateScholarshipSchema = z.object({
	title: z.string().min(1),
	description: z.string().min(1),
	amount: z.number().nonnegative(),
	numberOfSlots: z.number().int().nonnegative(),
	deadline: z.string().datetime(),
	startDate: z.string().datetime(),
	endDate: z.string().datetime(),
	tags: z.array(z.string()).default([]),
	thumbnailUrl: z.string().url().optional(),
});

export type CreateScholarshipDto = z.infer<typeof CreateScholarshipSchema>;

export async function createScholarship(body: CreateScholarshipDto) {
	return parseResponse(api.post("/scholarships", body), ScholarshipSchema);
}

export const UpdateScholarshipSchema = CreateScholarshipSchema.partial().extend({
	status: z.nativeEnum(ScholarshipStatus).optional(),
});
export type UpdateScholarshipDto = z.infer<typeof UpdateScholarshipSchema>;

export async function updateScholarship(id: string, body: UpdateScholarshipDto) {
	return parseResponse(api.patch(`/scholarships/${id}`, body), ScholarshipSchema);
}

export const StatusChangeResponseSchema = z.object({
	id: z.string(),
	status: z.nativeEnum(ScholarshipStatus),
	updatedAt: z.string().datetime().optional(),
});

export async function publishScholarship(id: string) {
	return parseResponse(api.patch(`/scholarships/${id}/publish`, {}), StatusChangeResponseSchema);
}

export async function closeScholarship(id: string) {
	return parseResponse(api.patch(`/scholarships/${id}/close`, {}), StatusChangeResponseSchema);
}

export async function getScholarshipById(id: string) {
	return parseResponse(api.get(`/scholarships/${id}`), ScholarshipSchema);
}


