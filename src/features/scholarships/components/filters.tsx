 "use client";
import { useMemo, useState } from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ScholarshipStatus } from "@/shared/constants/enums";

const FiltersSchema = z.object({
	keyword: z.string().optional(),
	status: z.nativeEnum(ScholarshipStatus).optional(),
});

export type ScholarshipsFilterValues = z.infer<typeof FiltersSchema>;

type Props = {
	defaultValues?: ScholarshipsFilterValues;
	onSubmit: (values: ScholarshipsFilterValues) => void;
};

export function ScholarshipsFilters({ defaultValues, onSubmit }: Props) {
	const form = useForm<ScholarshipsFilterValues>({
		resolver: zodResolver(FiltersSchema),
		defaultValues: defaultValues ?? {},
	});

	const [statusValue, setStatusValue] = useState<string>(defaultValues?.status ?? "all");

	const statuses = useMemo(
		() => Object.values(ScholarshipStatus) as ScholarshipStatus[],
		[]
	);

	return (
		<form
			onSubmit={form.handleSubmit(onSubmit)}
			className="grid grid-cols-1 md:grid-cols-3 gap-3"
		>
			<Input placeholder="Tìm kiếm từ khóa..." {...form.register("keyword")} />
			<Select
				onValueChange={(v) => {
					setStatusValue(v);
					form.setValue("status", v === "all" ? undefined : (v as ScholarshipStatus));
				}}
				value={statusValue}
			>
				<SelectTrigger>
					<SelectValue placeholder="Trạng thái" />
				</SelectTrigger>
				<SelectContent>
					<SelectItem value="all">Tất cả</SelectItem>
					{statuses.map((s) => (
						<SelectItem key={s} value={s}>
							{s}
						</SelectItem>
					))}
				</SelectContent>
			</Select>
			<div className="flex gap-2">
				<Button type="submit" className="w-full md:w-auto">
					Lọc
				</Button>
				<Button
					type="button"
					variant="outline"
					onClick={() => {
						form.reset({});
						onSubmit({});
					}}
					className="w-full md:w-auto"
				>
					Xóa lọc
				</Button>
			</div>
		</form>
	);
}


