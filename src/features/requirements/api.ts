import { api } from "@/lib/axios";
import { parseResponse } from "@/lib/api-helpers";
import { z } from "zod";
import { RequirementSchema, CreateRequirementDto, UpdateRequirementDto } from "./types";

export async function listRequirements(scholarshipId: string) {
	return parseResponse(api.get(`/scholarships/${scholarshipId}/requirements`), z.object({ data: z.array(RequirementSchema) }));
}

export async function createRequirement(scholarshipId: string, body: CreateRequirementDto) {
	return parseResponse(api.post(`/scholarships/${scholarshipId}/requirements`, body), RequirementSchema);
}

export async function updateRequirement(scholarshipId: string, requirementId: string, body: UpdateRequirementDto) {
	return parseResponse(api.patch(`/scholarships/${scholarshipId}/requirements/${requirementId}`, body), RequirementSchema);
}

export async function deleteRequirement(scholarshipId: string, requirementId: string) {
	return parseResponse(api.delete(`/scholarships/${scholarshipId}/requirements/${requirementId}`), z.object({ message: z.string() }));
}


