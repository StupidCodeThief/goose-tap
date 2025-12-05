import { useQuery } from "@tanstack/react-query"
import { api } from "~/api";

export const useRounds = () => {
  return useQuery({
    queryKey: ['rounds'],
    queryFn: api.rounds.getRounds
  });
}