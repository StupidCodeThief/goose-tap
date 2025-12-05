import { useQuery } from "@tanstack/react-query"
import { api } from "~/api"

export const useUser = () => {
  return useQuery({
    queryKey: ['user'],
    queryFn: api.auth.getUser,
  })
}