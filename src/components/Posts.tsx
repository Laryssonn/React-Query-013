import { useQueryClient } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import type { IUser } from "../types";



export function Posts() {
  const queryClient = useQueryClient();

  function handleMouseEnter() {
    queryClient.query({
      queryKey: ['users'],
      queryFn: async (): Promise<IUser[]> => {
        const response = await fetch('http://localhost:3000/users');
        return response.json();
      }
    });
  }


  return (
    <div>
      <h1>Posts</h1>

      <Link onMouseEnter={handleMouseEnter} to="/">Users - Prefetch</Link>
    </div>
  )
}
