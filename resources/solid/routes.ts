import { Router, type RouteDefinition } from "@solidjs/router";
import { createComponent, lazy } from "solid-js";
import Authorization from "./components/application/application";
import System from "./components/system/system";

import Logout from "./system/logout";

const publicRoutes: RouteDefinition[] = [
  {
    path: "/login",
    component: lazy(() => import("./pages/login/login")),
  },
  {
    path: "/register",
    component: lazy(() => import("./pages/register/register")),
  },
  { path: "/logout", component: Logout },
];

const appRoutes: RouteDefinition[] = [
  {
    path: "",
    component: Authorization,
    children: [
      { path: "/", component: lazy(() => import("./pages/home/home")) },
      { path: "/account", component: lazy(() => import("./pages/account/account")) },
    ],
  },
];

const routes: RouteDefinition[] = [
  { path: "", component: System, children: [...publicRoutes, ...appRoutes] },
];

export default function solidJsRouter() {
  return createComponent(Router, { children: routes });
}
