import { api } from "@/lib/axios";
import { parseResponse } from "@/lib/api-helpers";
import { EligibilitySchema, SetEligibilityDto, UpdateEligibilityDto } from "./types";

export async function getEligibility(scholarshipId: string) {
	return parseResponse(api.get(`/scholarships/${scholarshipId}/eligibility`), EligibilitySchema);
}

export async function setEligibility(scholarshipId: string, body: SetEligibilityDto) {
	return parseResponse(api.post(`/scholarships/${scholarshipId}/eligibility`, body), EligibilitySchema);
}

export async function updateEligibility(scholarshipId: string, body: UpdateEligibilityDto) {
	return parseResponse(api.patch(`/scholarships/${scholarshipId}/eligibility`, body), EligibilitySchema);
}


