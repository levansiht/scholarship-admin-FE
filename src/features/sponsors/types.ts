import { z } from "zod";
import { OrganizationType } from "@/shared/constants/enums";

export const SponsorProfileSchema = z.object({
	userId: z.string().optional(),
	organizationName: z.string(),
	organizationType: z.nativeEnum(OrganizationType),
	description: z.string().optional(),
	website: z.string().url().optional(),
	logo: z.string().url().optional(),
	taxId: z.string().optional(),
	contactEmail: z.string().email().optional(),
	verified: z.boolean().optional(),
	createdAt: z.string().datetime().optional(),
	updatedAt: z.string().datetime().optional(),
});
export type SponsorProfile = z.infer<typeof SponsorProfileSchema>;


