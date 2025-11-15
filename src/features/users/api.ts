import { api } from "@/lib/axios";
import { parseResponse } from "@/lib/api-helpers";
import { z } from "zod";
import { UserSchema, UpdateUserDto } from "./types";

import { PaginatedResponseSchema } from "@/types/pagination";

// Backend trả về PaginatedResult: { data: User[], total, page, limit, totalPages }
export const ListUsersResponseSchema = PaginatedResponseSchema(UserSchema);
export type ListUsersResponse = z.infer<typeof ListUsersResponseSchema>;

export async function listUsers(params: { page?: number; limit?: number }) {
	return parseResponse(api.get("/users", { params }), ListUsersResponseSchema);
}

export async function getUser(id: string) {
	return parseResponse(api.get(`/users/${id}`), UserSchema);
}

export async function updateUser(id: string, body: UpdateUserDto) {
	return parseResponse(api.patch(`/users/${id}`, body), UserSchema);
}

export async function suspendUser(id: string, reason: string) {
	return parseResponse(api.patch(`/users/${id}/suspend`, { reason }), UserSchema);
}

export async function activateUser(id: string) {
	return parseResponse(api.patch(`/users/${id}/activate`, {}), UserSchema);
}


