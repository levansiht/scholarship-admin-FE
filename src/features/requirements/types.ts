import { z } from "zod";

export const RequirementSchema = z.object({
	id: z.string(),
	scholarshipId: z.string().optional(),
	title: z.string(),
	description: z.string().optional(),
	isRequired: z.boolean(),
	displayOrder: z.number().int().nonnegative(),
	createdAt: z.string().datetime().optional(),
});

export type Requirement = z.infer<typeof RequirementSchema>;

export const CreateRequirementSchema = z.object({
	title: z.string().min(1),
	description: z.string().optional(),
	isRequired: z.boolean().default(true),
	displayOrder: z.number().int().nonnegative().default(0),
});
export type CreateRequirementDto = z.infer<typeof CreateRequirementSchema>;

export const UpdateRequirementSchema = CreateRequirementSchema.partial();
export type UpdateRequirementDto = z.infer<typeof UpdateRequirementSchema>;


