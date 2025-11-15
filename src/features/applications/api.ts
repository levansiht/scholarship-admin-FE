import { api } from "@/lib/axios";
import { parseResponse } from "@/lib/api-helpers";
import { z } from "zod";
import { ApplicationSchema, ApplicationActionResponseSchema } from "./types";
import { PaginatedResponseSchema } from "@/types/pagination";
import { ApplicationStatus } from "@/shared/constants/enums";

export const ListApplicationsQuerySchema = z.object({
	page: z.number().int().positive().default(1),
	limit: z.number().int().positive().max(100).default(10),
	status: z.nativeEnum(ApplicationStatus).optional(),
	scholarshipId: z.string().optional(),
});
export type ListApplicationsQuery = z.infer<typeof ListApplicationsQuerySchema>;

export const ListApplicationsResponseSchema = PaginatedResponseSchema(ApplicationSchema);
export type ListApplicationsResponse = z.infer<typeof ListApplicationsResponseSchema>;

export async function listApplications(params: ListApplicationsQuery) {
	return parseResponse(api.get("/applications", { params }), ListApplicationsResponseSchema);
}

export async function getApplication(id: string) {
	return parseResponse(api.get(`/applications/${id}`), ApplicationSchema);
}

export async function approveApplication(id: string) {
	return parseResponse(api.patch(`/applications/${id}/approve`, {}), ApplicationActionResponseSchema);
}

export async function rejectApplication(id: string, body?: { reason?: string }) {
	return parseResponse(api.patch(`/applications/${id}/reject`, body ?? {}), ApplicationActionResponseSchema);
}

export async function withdrawApplication(id: string) {
	return parseResponse(api.patch(`/applications/${id}/withdraw`, {}), ApplicationActionResponseSchema);
}

export async function uploadApplicationDocuments(id: string, files: File[]) {
	const fd = new FormData();
	files.forEach((f) => fd.append("files", f));
	return parseResponse(api.post(`/applications/${id}/documents`, fd), z.object({ urls: z.array(z.string().url()) }));
}


