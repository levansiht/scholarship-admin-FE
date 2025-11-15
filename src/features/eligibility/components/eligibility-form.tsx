 "use client";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { SetEligibilitySchema, UpdateEligibilitySchema, SetEligibilityDto, UpdateEligibilityDto } from "../types";
import { useState } from "react";

type Props =
	| {
			mode: "set";
			defaultValues?: Partial<SetEligibilityDto>;
			onSubmit: (values: SetEligibilityDto) => Promise<void> | void;
			submitting?: boolean;
	  }
	| {
			mode: "update";
			defaultValues?: Partial<UpdateEligibilityDto>;
			onSubmit: (values: UpdateEligibilityDto) => Promise<void> | void;
			submitting?: boolean;
	  };

export function EligibilityForm({ mode, defaultValues, onSubmit, submitting }: Props) {
	const schema = mode === "set" ? SetEligibilitySchema : UpdateEligibilitySchema;
	type FormValues = z.infer<typeof schema>;

	const form = useForm<FormValues>({
		resolver: zodResolver(schema),
		defaultValues: {
			minGpa: undefined,
			maxGpa: undefined,
			allowedMajors: [],
			allowedYearOfStudy: [],
			minAge: undefined,
			maxAge: undefined,
			requiredNationality: "",
			otherRequirements: undefined,
			...(defaultValues ?? {}),
		},
	});

	const [majorsString, setMajorsString] = useState(
		Array.isArray(defaultValues?.allowedMajors) ? defaultValues?.allowedMajors?.join(", ") : ""
	);
	const [yearsString, setYearsString] = useState(
		Array.isArray(defaultValues?.allowedYearOfStudy)
			? defaultValues?.allowedYearOfStudy?.join(",")
			: ""
	);
	const [otherReqString, setOtherReqString] = useState(
		defaultValues?.otherRequirements ? JSON.stringify(defaultValues.otherRequirements) : ""
	);

	return (
		<form
			className="grid grid-cols-1 gap-4 md:grid-cols-2"
			onSubmit={form.handleSubmit((v) => {
				const converted = {
					...v,
					allowedMajors:
						typeof majorsString === "string"
							? majorsString.split(",").map((s) => s.trim()).filter(Boolean)
							: v.allowedMajors,
					allowedYearOfStudy:
						typeof yearsString === "string"
							? yearsString
									.split(",")
									.map((s) => Number(s.trim()))
									.filter((n) => !Number.isNaN(n))
							: v.allowedYearOfStudy,
					otherRequirements:
						typeof otherReqString === "string" && otherReqString.trim().length > 0
							? (() => {
									try {
										return JSON.parse(otherReqString);
									} catch {
										return undefined;
									}
							  })()
							: undefined,
				};
				onSubmit(converted);
			})}
		>
			<div className="space-y-2">
				<label className="text-sm font-medium">Min GPA</label>
				<Input type="number" step="0.1" {...form.register("minGpa", { valueAsNumber: true })} />
			</div>
			<div className="space-y-2">
				<label className="text-sm font-medium">Max GPA</label>
				<Input type="number" step="0.1" {...form.register("maxGpa", { valueAsNumber: true })} />
			</div>
			<div className="space-y-2 md:col-span-2">
				<label className="text-sm font-medium">Allowed Majors (comma separated)</label>
				<Input placeholder="Computer Science, Software Engineering" value={majorsString} onChange={(e) => setMajorsString(e.target.value)} />
			</div>
			<div className="space-y-2 md:col-span-2">
				<label className="text-sm font-medium">Allowed Year Of Study (comma separated numbers)</label>
				<Input placeholder="2,3,4" value={yearsString} onChange={(e) => setYearsString(e.target.value)} />
			</div>
			<div className="space-y-2">
				<label className="text-sm font-medium">Min Age</label>
				<Input type="number" {...form.register("minAge", { valueAsNumber: true })} />
			</div>
			<div className="space-y-2">
				<label className="text-sm font-medium">Max Age</label>
				<Input type="number" {...form.register("maxAge", { valueAsNumber: true })} />
			</div>
			<div className="space-y-2 md:col-span-2">
				<label className="text-sm font-medium">Required Nationality</label>
				<Input {...form.register("requiredNationality")} placeholder="Vietnamese" />
			</div>
			<div className="space-y-2 md:col-span-2">
				<label className="text-sm font-medium">Other Requirements (JSON)</label>
				<Textarea rows={6} value={otherReqString} onChange={(e) => setOtherReqString(e.target.value)} placeholder='{"hasResearchExperience": true}' />
			</div>
			<div className="md:col-span-2">
				<Button type="submit" disabled={submitting}>
					{submitting ? "Saving..." : mode === "set" ? "Set" : "Update"}
				</Button>
			</div>
		</form>
	);
}


