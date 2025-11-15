import { z } from "zod";

export const CategorySchema = z.object({
	id: z.string(),
	name: z.string(),
	createdAt: z.string().datetime().optional(),
});

export type Category = z.infer<typeof CategorySchema>;


