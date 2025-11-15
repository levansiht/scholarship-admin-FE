 "use client";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { CreateScholarshipSchema, UpdateScholarshipSchema, CreateScholarshipDto, UpdateScholarshipDto } from "../api";
import { useState } from "react";

type Props = {
	mode: "create" | "update";
	defaultValues?: Partial<CreateScholarshipDto>;
	onSubmit: (values: CreateScholarshipDto | UpdateScholarshipDto) => Promise<void> | void;
	submitting?: boolean;
};

export function ScholarshipForm({ mode, defaultValues, onSubmit, submitting }: Props) {
	const schema = mode === "create" ? CreateScholarshipSchema : UpdateScholarshipSchema;
	type FormValues = z.infer<typeof schema>;

	const form = useForm<FormValues>({
		resolver: zodResolver(schema),
		defaultValues: {
			title: "",
			description: "",
			amount: 0,
			numberOfSlots: 0,
			deadline: "",
			startDate: "",
			endDate: "",
			tags: [],
			thumbnailUrl: "",
			...(defaultValues ?? {}),
		},
	});

	const [tagsString, setTagsString] = useState(
		Array.isArray(defaultValues?.tags) ? defaultValues?.tags.join(", ") : ""
	);

	return (
		<form
			className="grid grid-cols-1 gap-4 md:grid-cols-2"
			onSubmit={form.handleSubmit((v) => {
				// Convert datetime-local format (YYYY-MM-DDTHH:mm) to ISO string
				const convertToISO = (dateStr: string | undefined): string | undefined => {
					if (!dateStr) return undefined;
					// datetime-local returns format: YYYY-MM-DDTHH:mm
					// Convert to ISO: YYYY-MM-DDTHH:mm:ss.sssZ
					const date = new Date(dateStr);
					if (isNaN(date.getTime())) return undefined;
					return date.toISOString();
				};

				const converted: CreateScholarshipDto | UpdateScholarshipDto = {
					...v,
					deadline: convertToISO(v.deadline),
					startDate: convertToISO(v.startDate),
					endDate: convertToISO(v.endDate),
					tags:
						typeof tagsString === "string"
							? tagsString
									.split(",")
									.map((s) => s.trim())
									.filter(Boolean)
							: v.tags,
				};
				onSubmit(converted);
			})}
		>
			<div className="space-y-2 md:col-span-2">
				<label className="text-sm font-medium">Title</label>
				<Input {...form.register("title")} />
				<p className="text-xs text-red-500">{form.formState.errors.title?.message as string}</p>
			</div>
			<div className="space-y-2 md:col-span-2">
				<label className="text-sm font-medium">Description</label>
				<Textarea rows={6} {...form.register("description")} />
				<p className="text-xs text-red-500">{form.formState.errors.description?.message as string}</p>
			</div>
			<div className="space-y-2">
				<label className="text-sm font-medium">Amount (VND)</label>
				<Input type="number" {...form.register("amount", { valueAsNumber: true })} />
				<p className="text-xs text-red-500">{form.formState.errors.amount?.message as string}</p>
			</div>
			<div className="space-y-2">
				<label className="text-sm font-medium">Number of slots</label>
				<Input type="number" {...form.register("numberOfSlots", { valueAsNumber: true })} />
				<p className="text-xs text-red-500">{form.formState.errors.numberOfSlots?.message as string}</p>
			</div>
			<div className="space-y-2">
				<label className="text-sm font-medium">Deadline</label>
				<Input type="datetime-local" {...form.register("deadline")} />
				<p className="text-xs text-red-500">{form.formState.errors.deadline?.message as string}</p>
			</div>
			<div className="space-y-2">
				<label className="text-sm font-medium">Start date</label>
				<Input type="datetime-local" {...form.register("startDate")} />
				<p className="text-xs text-red-500">{form.formState.errors.startDate?.message as string}</p>
			</div>
			<div className="space-y-2">
				<label className="text-sm font-medium">End date</label>
				<Input type="datetime-local" {...form.register("endDate")} />
				<p className="text-xs text-red-500">{form.formState.errors.endDate?.message as string}</p>
			</div>
			<div className="space-y-2 md:col-span-2">
				<label className="text-sm font-medium">Tags (comma separated)</label>
				<Input placeholder="AI, STEM" value={tagsString} onChange={(e) => setTagsString(e.target.value)} />
			</div>
			<div className="space-y-2 md:col-span-2">
				<label className="text-sm font-medium">Thumbnail URL</label>
				<Input type="url" {...form.register("thumbnailUrl")} />
			</div>
			<div className="md:col-span-2">
				<Button type="submit" disabled={submitting}>
					{submitting ? "Saving..." : mode === "create" ? "Create" : "Update"}
				</Button>
			</div>
		</form>
	);
}


