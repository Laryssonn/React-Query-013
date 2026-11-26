import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { sleep } from '../sleep';
import type { IUser } from '../types';


export function Users() {
  const [signedIn, setSignedIn] = useState(false);


  const { data, isLoading } = useQuery({
    enabled: signedIn,
    queryKey: ['users'],
    queryFn: async (): Promise<IUser[]> => {
      await sleep();
      const response = await fetch('http://localhost:3000/users');
      return response.json();
    }
  });

  return (
    <div className="p-2">
      <button
        type="button"
        onClick={() => setSignedIn(true)}
        className="bg-blue-600 text-white px-4 py-2 rounded-lg"
      >
        Logar
      </button>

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
