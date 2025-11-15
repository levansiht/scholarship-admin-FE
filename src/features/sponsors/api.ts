import { api } from "@/lib/axios";
import { parseResponse } from "@/lib/api-helpers";
import { SponsorProfileSchema } from "./types";
import { z } from "zod";
import { UserSchema } from "@/features/users/types";

import { PaginatedResponseSchema } from "@/types/pagination";

// List sponsors - Backend không có endpoint /sponsors để list
// Dùng /users với filter role=SPONSOR
// Backend trả về PaginatedResult: { data: User[], total, page, limit, totalPages }
export const ListSponsorsResponseSchema = PaginatedResponseSchema(UserSchema);
export type ListSponsorsResponse = z.infer<typeof ListSponsorsResponseSchema>;

export async function listSponsors(params: { page?: number; limit?: number }) {
	// List users với role SPONSOR
	return parseResponse(
		api.get("/users", { params: { ...params, role: "SPONSOR" } }),
		ListSponsorsResponseSchema
	);
}

export async function getSponsorProfileByUserId(userId: string) {
	return parseResponse(api.get(`/sponsors/${userId}/profile`), SponsorProfileSchema);
}

export async function verifySponsor(userId: string) {
	return parseResponse(api.patch(`/sponsors/${userId}/verify`, {}), SponsorProfileSchema);
}


