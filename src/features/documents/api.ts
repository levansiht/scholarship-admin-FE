import { api } from "@/lib/axios";
import { parseResponse } from "@/lib/api-helpers";
import { z } from "zod";
import { ScholarshipDocumentSchema } from "./types";

export async function uploadScholarshipDocument(scholarshipId: string, formData: FormData) {
	return parseResponse(
		api.post(`/scholarships/${scholarshipId}/documents`, formData, {
			headers: { "Content-Type": "multipart/form-data" },
		}),
		ScholarshipDocumentSchema
	);
}

export async function listScholarshipDocuments(scholarshipId: string) {
	return parseResponse(
		api.get(`/scholarships/${scholarshipId}/documents`),
		z.object({ data: z.array(ScholarshipDocumentSchema) })
	);
}

export async function getScholarshipDocument(scholarshipId: string, documentId: string) {
	return parseResponse(
		api.get(`/scholarships/${scholarshipId}/documents/${documentId}`),
		ScholarshipDocumentSchema
	);
}

export async function deleteScholarshipDocument(scholarshipId: string, documentId: string) {
	return parseResponse(
		api.delete(`/scholarships/${scholarshipId}/documents/${documentId}`),
		z.object({ message: z.string() })
	);
}


