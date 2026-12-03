import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { RouterProvider } from '@tanstack/react-router';
import { router } from './router';
import './index.css';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,          // data fresh for 30 s — no refetch within that window
      gcTime: 5 * 60 * 1_000,    // inactive cache kept for 5 min
      retry: 1,                   // one retry on network errors
      refetchOnWindowFocus: true, // refetch stale data when user returns to tab
      refetchOnReconnect: true,   // refetch when network comes back
      refetchOnMount: true,       // refetch if stale when component mounts
    },
    mutations: {
      retry: 0,                   // never auto-retry mutations — side effects must be explicit
    },
  },
});

const root = createRoot(document.getElementById('root')!);

root.render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  </StrictMode>,
);

// Fade out and remove the splash screen after React mounts
const splash = document.getElementById('splash');
if (splash) {
  setTimeout(() => {
    splash.classList.add('fade-out');
    setTimeout(() => splash.remove(), 500);
  }, 800);
}
