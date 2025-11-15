 "use client";
import { useAuthStore } from "@/store/auth";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Sidebar } from "./sidebar";
import { Menu } from "lucide-react";

export function Topbar() {
	const user = useAuthStore((s) => s.user);

	return (
		<header className="sticky top-0 z-40 flex h-14 items-center gap-2 border-b bg-background/50 px-4 backdrop-blur supports-[backdrop-filter]:bg-background/60">
			<div className="flex items-center gap-2 md:hidden">
				<Sheet>
					<SheetTrigger className="p-2 rounded-md border">
						<Menu size={18} />
					</SheetTrigger>
					<SheetContent side="left" className="p-0 w-72">
						<Sidebar />
					</SheetContent>
				</Sheet>
			</div>
			<div className="ml-auto flex items-center gap-3">
				<div className="text-sm text-muted-foreground hidden sm:block">
					{user?.email}
				</div>
				<Avatar className="h-8 w-8">
					<AvatarFallback>
						{user?.fullName?.[0] ?? user?.email?.[0] ?? "U"}
					</AvatarFallback>
				</Avatar>
			</div>
		</header>
	);
}


