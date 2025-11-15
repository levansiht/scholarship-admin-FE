import { ZodSchema, ZodError } from "zod";
import { AxiosResponse } from "axios";

export async function parseResponse<T>(
	promise: Promise<AxiosResponse<unknown>>,
	schema: ZodSchema<T>
): Promise<T> {
	try {
		const res = await promise;
		console.log("[parseResponse] Raw response:", JSON.stringify(res.data, null, 2));
		
		// Nếu là paginated response, log cả data array
		if (res.data && typeof res.data === 'object' && 'data' in res.data && Array.isArray(res.data.data)) {
			console.log("[parseResponse] First item in data array:", res.data.data[0]);
		}
		
		const parsed = schema.parse(res.data);
		console.log("[parseResponse] Parsed successfully");
		return parsed;
	} catch (error) {
		if (error instanceof ZodError) {
			console.error("[parseResponse] Zod validation errors:", JSON.stringify(error.errors, null, 2));
		} else {
			console.error("[parseResponse] Parse error:", error);
		}
		throw error;
	}
}


