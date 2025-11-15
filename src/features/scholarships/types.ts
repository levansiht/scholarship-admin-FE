import { z } from "zod";
import { ScholarshipStatus, Currency } from "@/shared/constants/enums";

export const ScholarshipSchema = z.object({
	id: z.string(),
	title: z.string(),
	description: z.string().optional(),
	amount: z.number().nonnegative().optional(),
	currency: z.nativeEnum(Currency).optional(),
	numberOfSlots: z.number().int().nonnegative().optional(),
	status: z.nativeEnum(ScholarshipStatus),
	deadline: z.string().datetime().optional(),
	startDate: z.string().datetime().optional(),
	endDate: z.string().datetime().optional(),
	tags: z.array(z.string()).optional(),
	thumbnailUrl: z.string().url().optional(),
	categories: z
		.array(z.object({ id: z.string(), name: z.string() }))
		.optional(),
	createdAt: z.string().datetime().optional(),
	updatedAt: z.string().datetime().optional(),
});

export type Scholarship = z.infer<typeof ScholarshipSchema>;


