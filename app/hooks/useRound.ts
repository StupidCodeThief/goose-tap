import { useQuery, type UseQueryOptions } from "@tanstack/react-query"
import { api } from "~/api";
import type { RoundResponse } from "~/types/apiTypes";

export const useRound = (id?: string, options?: Omit<UseQueryOptions<RoundResponse>, 'queryKey' | 'queryFn' >) => {
  return useQuery({ 
    queryKey: ['round', id],
    queryFn: () => api.rounds.getRound({ id }),
    ...options,
  });
}