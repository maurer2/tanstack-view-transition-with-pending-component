import { createRootRoute, createRoute, createRouter, redirect } from '@tanstack/react-router';

import { Slide } from '#components/Slide/Slide';
import { SlidePending } from '#components/SlidePending/SlidePending';

import { App } from './App';

const rootRoute = createRootRoute({
  component: App,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  beforeLoad: () => {
    throw redirect({ to: '/route-normal' });
  },
});

const routeNormal = createRoute({
  getParentRoute: () => rootRoute,
  path: '/route-normal',
  component: () => (
    <Slide>
      <h2>Normal route</h2>
    </Slide>
  ),
});

const routeNormal2 = createRoute({
  getParentRoute: () => rootRoute,
  path: '/route-normal2',
  component: () => (
    <Slide>
      <h2>Normal route 2</h2>
    </Slide>
  ),
});

const routeWithPendingComponent = createRoute({
  getParentRoute: () => rootRoute,
  path: '/route-with-pending-component',
  loader: async () => {
    await new Promise((resolve) => {
      setTimeout(resolve, 2000);
    });
  },
  gcTime: 0,
  staleTime: 0,
  pendingMs: 0, // show the pendingComponent right away
  pendingComponent: SlidePending,
  component: () => (
    <Slide>
      <h2> Route With pending component</h2>
    </Slide>
  ),
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  routeNormal,
  routeNormal2,
  routeWithPendingComponent,
]);

export const router = createRouter({
  routeTree,
  defaultPreload: false,
  // set by vite
  basepath: import.meta.env.BASE_URL,
});

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}
