import { createRootRoute, createRoute, createRouter, Outlet, redirect } from '@tanstack/react-router';
import { Layout } from './components/Layout';
import { DocumentsPage } from './pages/DocumentsPage';
import { ChatPage } from './pages/ChatPage';
import { LoginPage } from './pages/LoginPage';

function isAuthenticated() {
  return localStorage.getItem('docuchat_session') === 'active';
}

// Root — bare outlet, no UI
const rootRoute = createRootRoute({ component: Outlet });

// Login route — public, redirects to / if already logged in
const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/login',
  component: LoginPage,
  beforeLoad: () => {
    if (isAuthenticated()) throw redirect({ to: '/', search: { page: 1, limit: 10, view_type: 'list' as const } });
  },
});

// Protected layout route — guards all app routes
const protectedRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: 'protected',
  component: Layout,
  beforeLoad: () => {
    if (!isAuthenticated()) throw redirect({ to: '/login' });
  },
});

export const documentsRoute = createRoute({
  getParentRoute: () => protectedRoute,
  path: '/',
  validateSearch: (search: Record<string, unknown>) => ({
    page: Math.max(1, Number(search.page ?? 1)),
    limit: [5, 10, 25, 50].includes(Number(search.limit)) ? Number(search.limit) : 10,
    view_type: search.view_type === 'grid' ? ('grid' as const) : ('list' as const),
  }),
  component: DocumentsPage,
});

const chatRoute = createRoute({
  getParentRoute: () => protectedRoute,
  path: '/chat',
  component: ChatPage,
});

const routeTree = rootRoute.addChildren([
  loginRoute,
  protectedRoute.addChildren([documentsRoute, chatRoute]),
]);

export const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}
