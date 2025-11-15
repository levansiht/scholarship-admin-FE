import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { listScholarships, ListScholarshipsQuery, ListScholarshipsResponse } from "./api";

export function useScholarships(params: ListScholarshipsQuery) {
	return useQuery<ListScholarshipsResponse>({
		queryKey: ["scholarships", params],
		queryFn: () => listScholarships(params),
		placeholderData: keepPreviousData,
	});
}


