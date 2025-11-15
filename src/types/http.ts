import { z } from "zod";

export const ApiErrorResponseSchema = z.object({
	statusCode: z.number(),
	message: z.union([z.string(), z.array(z.string())]).optional(),
	error: z.string().optional(),
});

export type ApiErrorResponse = z.infer<typeof ApiErrorResponseSchema>;

export function extractApiErrorMessage(err: unknown): string {
	const maybe =
		typeof err === "object" &&
		err !== null &&
		"response" in err &&
		typeof (err as { response?: unknown }).response === "object" &&
		(err as { response?: { data?: unknown } }).response !== null
			? (err as { response?: { data?: unknown } }).response?.data
			: undefined;
	const parsed = ApiErrorResponseSchema.safeParse(maybe);
	if (parsed.success) {
		const { message, error } = parsed.data;
		if (Array.isArray(message)) return message.join(", ");
		return message ?? error ?? "Unexpected error";
	}
	return "Unexpected error";
}

export const IdOnlySchema = z.object({ id: z.string() });
export type IdOnly = z.infer<typeof IdOnlySchema>;


