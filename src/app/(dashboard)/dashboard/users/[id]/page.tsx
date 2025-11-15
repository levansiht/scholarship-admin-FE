 "use client";
import { useParams } from "next/navigation";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getUser, updateUser, suspendUser, activateUser } from "@/features/users/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { UserRole, UserStatus } from "@/shared/constants/enums";
import { useState } from "react";
import { toast } from "sonner";
import { extractApiErrorMessage } from "@/types/http";

export default function UserDetailPage() {
	const params = useParams<{ id: string }>();
	const qc = useQueryClient();
	const query = useQuery({
		queryKey: ["user", params.id],
		queryFn: () => getUser(params.id),
	});

	const [fullName, setFullName] = useState("");
	const [role, setRole] = useState<UserRole | undefined>(undefined);
	const [status, setStatus] = useState<UserStatus | undefined>(undefined);
	const [reason, setReason] = useState("");

	const updateMut = useMutation({
		mutationFn: () => updateUser(params.id, { fullName, role, status }),
		onSuccess: () => {
			toast.success("Đã cập nhật");
			qc.invalidateQueries({ queryKey: ["user", params.id] });
		},
		onError: (e: unknown) => toast.error(extractApiErrorMessage(e)),
	});
	const suspendMut = useMutation({
		mutationFn: () => suspendUser(params.id, reason || "Violation of policy"),
		onSuccess: () => {
			toast.success("Đã suspend");
			qc.invalidateQueries({ queryKey: ["user", params.id] });
		},
		onError: (e: unknown) => toast.error(extractApiErrorMessage(e)),
	});
	const activateMut = useMutation({
		mutationFn: () => activateUser(params.id),
		onSuccess: () => {
			toast.success("Đã activate");
			qc.invalidateQueries({ queryKey: ["user", params.id] });
		},
		onError: (e: unknown) => toast.error(extractApiErrorMessage(e)),
	});

	if (query.isLoading) return <div className="p-6">Đang tải...</div>;
	if (!query.data) return <div className="p-6">Không tìm thấy user</div>;

	const u = query.data;

	return (
		<div className="p-6 space-y-4">
			<h1 className="text-xl font-semibold">User {u.email}</h1>
			<div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
				<div className="space-y-2">
					<label className="text-sm font-medium">Full name</label>
					<Input defaultValue={u.fullName ?? ""} onChange={(e) => setFullName(e.target.value)} />
				</div>
				<div className="space-y-2">
					<label className="text-sm font-medium">Role</label>
					<Select value={role ?? u.role} onValueChange={(v) => setRole(v as UserRole)}>
						<SelectTrigger><SelectValue /></SelectTrigger>
						<SelectContent>
							{Object.values(UserRole).map((r) => (
								<SelectItem key={r} value={r}>{r}</SelectItem>
							))}
						</SelectContent>
					</Select>
				</div>
				<div className="space-y-2">
					<label className="text-sm font-medium">Status</label>
					<Select value={status ?? u.status} onValueChange={(v) => setStatus(v as UserStatus)}>
						<SelectTrigger><SelectValue /></SelectTrigger>
						<SelectContent>
							{Object.values(UserStatus).map((s) => (
								<SelectItem key={s} value={s}>{s}</SelectItem>
							))}
						</SelectContent>
					</Select>
				</div>
			</div>
			<div className="flex gap-2">
				<Button onClick={() => updateMut.mutate()} disabled={updateMut.isPending}>Lưu</Button>
			</div>
			<div className="space-y-2">
				<label className="text-sm font-medium">Suspend reason</label>
				<Input value={reason} onChange={(e) => setReason(e.target.value)} placeholder="Violation of policy" />
				<div className="flex gap-2">
					<Button variant="destructive" onClick={() => suspendMut.mutate()} disabled={suspendMut.isPending}>Suspend</Button>
					<Button variant="outline" onClick={() => activateMut.mutate()} disabled={activateMut.isPending}>Activate</Button>
				</div>
			</div>
		</div>
	);
}

