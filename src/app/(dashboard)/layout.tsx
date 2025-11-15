import { ReactNode } from "react";
import { Sidebar } from "@/components/layout/sidebar";
import { Topbar } from "@/components/layout/topbar";

export default function DashboardLayout({ children }: { children: ReactNode }) {
	return (
		<div className="flex min-h-screen">
			<aside className="hidden md:block w-72">
				<Sidebar />
			</aside>
			<main className="flex-1 flex flex-col">
				<Topbar />
				<div className="flex-1">{children}</div>
			</main>
		</div>
	);
}


