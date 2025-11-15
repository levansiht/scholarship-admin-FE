import { z } from "zod";

/**
 * Backend trả về PaginatedResult với format:
 * { data: T[], total: number, page: number, limit: number, totalPages: number }
 */
export const PaginatedResponseSchema = <T extends z.ZodTypeAny>(itemSchema: T) =>
	z.object({
		data: z.array(itemSchema),
		total: z.number().int().nonnegative(),
		page: z.number().int().positive(),
		limit: z.number().int().positive(),
		totalPages: z.number().int().nonnegative(),
	});

export type PaginatedResponse<T> = {
	data: T[];
	total: number;
	page: number;
	limit: number;
	totalPages: number;
};


