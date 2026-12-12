import { useUsers } from '../hooks/useUsers';

export function Users() {

  const { users, isLoading, isPending, isFetching, refetch, isError, error } = useUsers();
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

      {users.map(user => (
        <div key={user.id}>
          <strong className="block"> {user.name}</strong>
          <small>{user.email}</small>
        </div>
      ))}
    </div>
  )
}
