import {
  createRootRoute,
  createRoute,
  createRouter,
  Navigate,
} from "@tanstack/react-router";
import Start from "./routes/Start";
import Game from "./routes/Game";
import HighScores from "./routes/HighScores";

const rootRoute = createRootRoute({
  component: () => <div><Outlet /></div>,
});

const startRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "start",
  component: Start,
});

const gameRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "game",
  component: Game,
});

const highScoresRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "high-scores",
  component: HighScores,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: () => <Navigate to="/start" />,
});

export const routeTree = rootRoute.addChildren([
  indexRoute,
  startRoute,
  gameRoute,
  highScoresRoute,
]);

export const router = createRouter({ routeTree });
export { RouterProvider } from "@tanstack/react-router";