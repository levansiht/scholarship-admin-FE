import { z } from "zod";

export const ScholarshipDocumentSchema = z.object({
	id: z.string(),
	scholarshipId: z.string(),
	title: z.string().optional(),
	description: z.string().optional(),
	fileName: z.string(),
	fileUrl: z.string().url().optional(),
	fileSize: z.number().int().nonnegative().optional(),
	fileType: z.string().optional(),
	uploadedAt: z.string().datetime().optional(),
});

export type ScholarshipDocument = z.infer<typeof ScholarshipDocumentSchema>;


