import { useQuery } from '@tanstack/react-query';
import { sleep } from '../sleep';
import type { IUser } from '../types';


export function Users() {
  const { data, isLoading } = useQuery({
    enabled: false,
    queryKey: ['users'],
    queryFn: async (): Promise<IUser[]> => {
      await sleep();
      const response = await fetch('http://localhost:3000/users');
      return response.json();
    }
  });

  return (
    <div>
      {isLoading && <div className="text-red-500"> Carregando... </div>}
      {data?.map(user => (
        <div key={user.id}>
          <strong className="block"> {user.name}</strong>
          <small>{user.email}</small>
        </div>
      ))}
    </div>
  )
}
