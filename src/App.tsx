import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Users } from './components/Users.tsx';

const queryClient = new QueryClient();

export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Users />
    </QueryClientProvider>
  )
}
