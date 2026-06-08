import { createRootRoute, createRoute, createRouter } from '@tanstack/react-router';

import { RootLayout } from './components/RootLayout';
import { HistoryPage } from './modules/history/HistoryPage';
import { HomePage } from './modules/home/HomePage';
import { RecipeBuilderPage } from './modules/recipe-builder/RecipeBuilderPage';

const rootRoute = createRootRoute({
  component: RootLayout,
});

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: HomePage,
});

const recipeBuilderRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/builder',
  component: RecipeBuilderPage,
});

const historyRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/history',
  component: HistoryPage,
});

const routeTree = rootRoute.addChildren([homeRoute, recipeBuilderRoute, historyRoute]);

export const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}
