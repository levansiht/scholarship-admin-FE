 "use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { LayoutDashboard, Files, School, Users, UserCheck, LogOut } from "lucide-react";
import { useAuthStore } from "@/store/auth";
import { Button } from "@/components/ui/button";

const navItems = [
	{ href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
	{ href: "/dashboard/scholarships", label: "Scholarships", icon: School },
	{ href: "/dashboard/applications", label: "Applications", icon: Files },
	{ href: "/dashboard/sponsors", label: "Sponsors", icon: UserCheck },
	{ href: "/dashboard/users", label: "Users", icon: Users },
];

export function Sidebar() {
	const pathname = usePathname();
	const logout = useAuthStore((s) => s.logout);

	return (
		<div className="flex h-full flex-col border-r bg-background/50 backdrop-blur supports-[backdrop-filter]:bg-background/60">
			<div className="px-4 py-3 border-b">
				<Link href="/dashboard" className="font-semibold">
					Scholarship Admin
				</Link>
			</div>
			<nav className="flex-1 p-2 space-y-1">
				{navItems.map((item) => {
					const Icon = item.icon;
					const active = pathname === item.href || pathname.startsWith(item.href + "/");
					return (
						<Link
							key={item.href}
							href={item.href}
							className={cn(
								"flex items-center gap-2 rounded-md px-3 py-2 text-sm transition-colors",
								active ? "bg-accent text-accent-foreground" : "hover:bg-muted"
							)}
						>
							<Icon size={18} />
							<span>{item.label}</span>
						</Link>
					);
				})}
			</nav>
			<div className="p-3 border-t">
				<Button variant="ghost" className="w-full justify-start gap-2" onClick={logout}>
					<LogOut size={18} />
					Log out
				</Button>
			</div>
		</div>
	);
}


