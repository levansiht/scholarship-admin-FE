import { Scholarship } from "../types";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import Link from "next/link";
import { Button } from "@/components/ui/button";

type Props = {
	data: Scholarship[];
	loading?: boolean;
};

export function ScholarshipsTable({ data, loading }: Props) {
	return (
		<div className="rounded-md border overflow-x-auto">
			<Table>
				<TableHeader>
					<TableRow>
						<TableHead>Title</TableHead>
						<TableHead>Status</TableHead>
						<TableHead>Amount</TableHead>
						<TableHead>Slots</TableHead>
						<TableHead>Deadline</TableHead>
						<TableHead className="text-right">Actions</TableHead>
					</TableRow>
				</TableHeader>
				<TableBody>
					{loading ? (
						<TableRow>
							<TableCell colSpan={5}>Đang tải...</TableCell>
						</TableRow>
					) : data.length === 0 ? (
						<TableRow>
							<TableCell colSpan={5}>Không có dữ liệu</TableCell>
						</TableRow>
					) : (
						data.map((s) => (
							<TableRow key={s.id}>
								<TableCell className="font-medium">{s.title}</TableCell>
								<TableCell>
									<Badge variant="secondary">{s.status}</Badge>
								</TableCell>
								<TableCell>
									{s.amount
										? `${s.amount.toLocaleString()} ${s.currency ?? ""}`
										: "-"}
								</TableCell>
								<TableCell>{s.numberOfSlots ?? "-"}</TableCell>
								<TableCell>
									{s.deadline ? format(new Date(s.deadline), "yyyy-MM-dd") : "-"}
								</TableCell>
								<TableCell className="text-right">
									<Link href={`/dashboard/scholarships/${s.id}`}>
										<Button size="sm" variant="outline">Edit</Button>
									</Link>
								</TableCell>
							</TableRow>
						))
					)}
				</TableBody>
			</Table>
		</div>
	);
}


