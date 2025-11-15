import { z } from "zod";
import { ApplicationStatus } from "@/shared/constants/enums";

/**
 * Backend Application entity trả về với private fields có prefix `_`:
 * - _id, _scholarshipId, _applicantId, _status, _createdAt, _updatedAt, etc.
 * 
 * Schema này transform từ backend format sang frontend format
 */
const BackendApplicationSchema = z.object({
	_id: z.string(),
	_scholarshipId: z.string(),
	_applicantId: z.string(),
	_status: z.string(),
	_coverLetter: z.string().nullable().optional(),
	_documents: z.array(z.string()).optional(),
	_additionalInfo: z.record(z.unknown()).nullable().optional(),
	_submittedAt: z.string().datetime().nullable().optional(),
	_reviewedAt: z.string().datetime().nullable().optional(),
	_decidedAt: z.string().datetime().nullable().optional(),
	_createdAt: z.string().datetime(),
	_updatedAt: z.string().datetime(),
});

// Transform function để convert từ backend format sang frontend format
const transformBackendApplication = (backendApp: z.infer<typeof BackendApplicationSchema>) => {
	return {
		id: backendApp._id,
		scholarshipId: backendApp._scholarshipId,
		applicantId: backendApp._applicantId,
		status: backendApp._status as ApplicationStatus,
		coverLetter: backendApp._coverLetter ?? null,
		documents: backendApp._documents ?? [],
		additionalInfo: backendApp._additionalInfo ?? null,
		submittedAt: backendApp._submittedAt ?? null,
		reviewedAt: backendApp._reviewedAt ?? null,
		decidedAt: backendApp._decidedAt ?? null,
		createdAt: backendApp._createdAt,
		updatedAt: backendApp._updatedAt,
	};
};

export const ApplicationSchema = BackendApplicationSchema.transform(transformBackendApplication);
export type Application = z.infer<typeof ApplicationSchema>;

// ApplicationActionResponse cũng có thể trả về với prefix `_`
const BackendApplicationActionResponseSchema = z.object({
	_id: z.string(),
	_status: z.string(),
	_reviewedAt: z.string().datetime().optional(),
});

export const ApplicationActionResponseSchema = BackendApplicationActionResponseSchema.transform((data) => ({
	id: data._id,
	status: data._status as ApplicationStatus,
	reviewedAt: data._reviewedAt,
}));


