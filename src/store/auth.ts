import { create } from "zustand";
import { persist } from "zustand/middleware";
import { UserRole, UserStatus } from "@/shared/constants/enums";

export type AuthUser = {
	id: string;
	email: string;
	fullName?: string;
	role: UserRole;
	status: UserStatus;
};

type AuthState = {
	accessToken: string | null;
	user: AuthUser | null;
	hasHydrated: boolean;
	setSession: (token: string, user: AuthUser) => void;
	logout: () => void;
	_markHydrated: () => void;
};

// Token được lưu trong localStorage
export const useAuthStore = create<AuthState>()(
	persist(
		(set) => ({
			accessToken: null,
			user: null,
			hasHydrated: false,
			setSession: (token, user) => {
				// Lưu token vào localStorage
				if (typeof window !== "undefined") {
					localStorage.setItem("access_token", token);
				}
				set({ accessToken: token, user });
			},
			logout: () => {
				// Clear token từ localStorage
				if (typeof window !== "undefined") {
					localStorage.removeItem("access_token");
				}
				// Clear store
				set({ accessToken: null, user: null });
				// Redirect về login
				if (typeof window !== "undefined") {
					window.location.href = "/login";
				}
			},
			_markHydrated: () => set({ hasHydrated: true }),
		}),
		{
			name: "auth-store",
			partialize: (state) => ({
				accessToken: state.accessToken,
				user: state.user,
			}),
			onRehydrateStorage: () => (state) => {
				// Sync với localStorage khi rehydrate
				if (typeof window !== "undefined" && state?.accessToken) {
					localStorage.setItem("access_token", state.accessToken);
				}
				state?._markHydrated();
			},
		}
	)
);


