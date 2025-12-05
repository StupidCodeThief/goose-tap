import {
  type RouteConfig,
  index,
  route,
} from "@react-router/dev/routes";

export default [
  index('routes/home.tsx'),
  route("login", "./routes/login.tsx"),
  route("rounds", "./routes/rounds.tsx"),
  route("round/:id", "./routes/round.tsx"),
] satisfies RouteConfig;