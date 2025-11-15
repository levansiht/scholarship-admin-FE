import axios from "axios";
import { appConfig } from "@/config/env";
import { useAuthStore } from "@/store/auth";

export const api = axios.create({
	baseURL: appConfig.baseUrl,
});

api.interceptors.request.use((config) => {
	// Đọc token từ localStorage hoặc store
	let token: string | null = null;
	if (typeof window !== "undefined") {
		token = localStorage.getItem("access_token") || useAuthStore.getState().accessToken;
	}
	
	// Set Authorization header nếu có token
	if (token) {
		config.headers = config.headers || {};
		config.headers.Authorization = `Bearer ${token}`;
	}
	
	return config;
});

api.interceptors.response.use(
	(response) => response,
	(error) => {
		if (error?.response?.status === 401) {
			// Chỉ logout nếu không phải là request đến /api/login (tránh logout khi login fail)
			const requestUrl = error.config?.url || "";
			if (!requestUrl.includes("/login")) {
				// Logout
				if (typeof window !== "undefined") {
					useAuthStore.getState().logout();
				}
			}
		}
		return Promise.reject(error);
	}
);


