import { useQuery } from "@tanstack/react-query";
import { sleep } from "../sleep";
import type { IUser } from "../types";

export function useUsers() {

  const { data, isLoading, isPending, isFetching, refetch, isError, error } = useQuery({
    enabled: true,
    queryKey: ['users'],
    queryFn: async (): Promise<IUser[]> => {
      await sleep();
      const response = await fetch('http://localhost:3000/users');
      return response.json();
    }
  })

  return {
    users: data ?? [],
    isLoading,
    isPending,
    isFetching,
    refetch,
    isError,
    error
  }
}
