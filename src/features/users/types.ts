import { z } from "zod";
import { UserRole, UserStatus } from "@/shared/constants/enums";

/**
 * Backend trả về User entity với private fields có prefix `_`:
 * - _id, _email: { _value: string }, _role, _status, _createdAt, _updatedAt
 * 
 * Schema này transform từ backend format sang frontend format
 */
const BackendUserSchema = z.object({
	_id: z.string(),
	_email: z.object({
		_value: z.string().email(),
	}).or(z.string().email()), // Support cả { _value: string } và string
	_role: z.string(),
	_status: z.string(),
	_createdAt: z.string().datetime(),
	_updatedAt: z.string().datetime(),
	fullName: z.string().optional(),
});

// Transform function để convert từ backend format sang frontend format
const transformBackendUser = (backendUser: z.infer<typeof BackendUserSchema>) => {
	const email = typeof backendUser._email === 'string' 
		? backendUser._email 
		: backendUser._email._value;
	
	return {
		id: backendUser._id,
		email,
		fullName: backendUser.fullName,
		role: backendUser._role as UserRole,
		status: backendUser._status as UserStatus,
		createdAt: backendUser._createdAt,
		updatedAt: backendUser._updatedAt,
	};
};

export const UserSchema = BackendUserSchema.transform(transformBackendUser);
export type User = z.infer<typeof UserSchema>;

export const UpdateUserSchema = z.object({
	fullName: z.string().optional(),
	role: z.nativeEnum(UserRole).optional(),
	status: z.nativeEnum(UserStatus).optional(),
});
export type UpdateUserDto = z.infer<typeof UpdateUserSchema>;


