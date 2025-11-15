 "use client";
import { useState } from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { api } from "@/lib/axios";
import { useAuthStore } from "@/store/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { UserRole, UserStatus } from "@/shared/constants/enums";
import { extractApiErrorMessage } from "@/types/http";

const LoginSchema = z.object({
	email: z.string().email(),
	password: z.string().min(6),
});

type LoginValues = z.infer<typeof LoginSchema>;

async function loginRequest(values: LoginValues) {
	const res = await api.post("/login", values);
	return res.data as {
		accessToken: string; // Backend trả về accessToken (camelCase)
		user: {
			id: string;
			email: string;
			fullName?: string;
			role: UserRole;
			status: UserStatus;
		};
	};
}

export default function LoginPage() {
	const setSession = useAuthStore((s) => s.setSession);
	const user = useAuthStore((s) => s.user);
	const hydrated = useAuthStore((s) => s.hasHydrated);
	const [loading, setLoading] = useState(false);
	const router = useRouter();
	const redirected = useRef(false);

	useEffect(() => {
		// Chỉ redirect nếu đã có user trong store (đã login trước đó)
		if (hydrated && user && !redirected.current) {
			redirected.current = true;
			router.replace("/dashboard");
		}
	}, [hydrated, user, router]);

	const form = useForm<LoginValues>({
		resolver: zodResolver(LoginSchema),
		defaultValues: { email: "", password: "" },
	});

	const onSubmit = async (values: LoginValues) => {
		try {
			setLoading(true);
			const data = await loginRequest(values);
			// Lưu token và user vào store (token sẽ được lưu vào localStorage)
			if (data.accessToken) {
				setSession(data.accessToken, data.user);
				toast.success("Đăng nhập thành công");
				router.replace("/dashboard");
			} else {
				toast.error("Không nhận được token từ server");
			}
		} catch (error: unknown) {
			const message = extractApiErrorMessage(error);
			toast.error(message);
		} finally {
			setLoading(false);
		}
	};

	return (
		<div className="min-h-screen flex items-center justify-center px-4">
			<Card className="w-full max-w-sm">
				<CardHeader>
					<CardTitle>Admin / Sponsor Login</CardTitle>
				</CardHeader>
				<CardContent>
					<form
						className="flex flex-col gap-4"
						onSubmit={form.handleSubmit(onSubmit)}
					>
						<div className="space-y-2">
							<label className="text-sm font-medium">Email</label>
							<Input
								type="email"
								placeholder="you@example.com"
								{...form.register("email")}
							/>
							<p className="text-xs text-red-500">
								{form.formState.errors.email?.message}
							</p>
						</div>
						<div className="space-y-2">
							<label className="text-sm font-medium">Mật khẩu</label>
							<Input type="password" {...form.register("password")} />
							<p className="text-xs text-red-500">
								{form.formState.errors.password?.message}
							</p>
						</div>
						<Button type="submit" disabled={loading}>
							{loading ? "Đang đăng nhập..." : "Đăng nhập"}
						</Button>
					</form>
				</CardContent>
			</Card>
		</div>
	);
}


