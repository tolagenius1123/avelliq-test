import { apiClient } from "@/lib/api/api-client"

import type { SearchResults } from "./types"

/** Sent as a POST so the names people search for stay out of URLs. */
export async function search(query: string, signal: AbortSignal): Promise<SearchResults> {
  const { data } = await apiClient.post<SearchResults>("/v1/search", { query }, { signal })
  return data
}
