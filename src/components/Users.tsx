import { useQuery } from '@tanstack/react-query';
import { sleep } from '../sleep';
import type { IUser } from '../types';


export function Users() {

  const { data, isLoading, isPending, isFetching, refetch, isError, error } = useQuery({
    enabled: true,
    queryKey: ['users'],
    staleTime: 10000,
    gcTime: 5000,
    refetchInterval: false,
    retry: 2,
    retryDelay: 1000,
    refetchOnWindowFocus: false,
    queryFn: async (): Promise<IUser[]> => {
      await sleep();
      const response = await fetch('http://localhost:3000/users');
      return response.json();
    }
  });
  console.log({ isPending });
  console.log({ isError });

  return (
    <div className="p-2">
      <button
        type="button"
        onClick={() => refetch()}
        className="bg-blue-600 text-white px-4 py-2 rounded-lg"
      >
        Logar
      </button>

      {error && <div className="text-red-500">{error.message} </div>}
      {isLoading && <div className="text-red-500"> Carregando... </div>}
      {!isLoading && isFetching && <small className="text-red-500"> Fetching... </small>}

      {data?.map(user => (
        <div key={user.id}>
          <strong className="block"> {user.name}</strong>
          <small>{user.email}</small>
        </div>
      ))}
    </div>
  )
}
