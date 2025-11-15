import { z } from "zod";

export const EligibilitySchema = z.object({
	scholarshipId: z.string(),
	minGpa: z.number().min(0).max(4).optional(),
	maxGpa: z.number().min(0).max(4).optional(),
	allowedMajors: z.array(z.string()).optional(),
	allowedYearOfStudy: z.array(z.number().int()).optional(),
	minAge: z.number().int().optional(),
	maxAge: z.number().int().optional(),
	requiredNationality: z.string().optional(),
	otherRequirements: z.record(z.string(), z.any()).optional(),
});

export type Eligibility = z.infer<typeof EligibilitySchema>;

export const SetEligibilitySchema = z.object({
	minGpa: z.number().min(0).max(4).optional(),
	maxGpa: z.number().min(0).max(4).optional(),
	allowedMajors: z.array(z.string()).optional(),
	allowedYearOfStudy: z.array(z.number().int()).optional(),
	minAge: z.number().int().optional(),
	maxAge: z.number().int().optional(),
	requiredNationality: z.string().optional(),
	otherRequirements: z.record(z.string(), z.any()).optional(),
});

export type SetEligibilityDto = z.infer<typeof SetEligibilitySchema>;

export const UpdateEligibilitySchema = SetEligibilitySchema.partial();
export type UpdateEligibilityDto = z.infer<typeof UpdateEligibilitySchema>;


