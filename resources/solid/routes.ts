import { Router, type RouteDefinition } from "@solidjs/router";
import { createComponent, lazy } from "solid-js";
import Application from "./components/application/application";
import System from "./components/system/system";

import Logout from "./system/logout";
import { decodeDoubleB64Id } from "./tools/double64encode";

const routes: RouteDefinition[] = [
  {
    path: "",
    component: System,
    children: [
      {
        path: "/",
        component: Application,
        children: [
          {
            path: "",
            component: lazy(() => import("./pages/home/home")),
          },
          {
            path: "/:fileId",
            matchFilters: {
              fileId(value) {
                return typeof decodeDoubleB64Id(value) == "number";
              },
            },
            component: lazy(() => import("./pages/content/content")),
          },
          { path: "/account", component: lazy(() => import("./pages/account/account")) },
          { path: "/new", component: lazy(() => import("./pages/new/new")) },
        ],
      },
      {
        path: "/login",
        component: lazy(() => import("./pages/login/login")),
      },
      {
        path: "/register",
        component: lazy(() => import("./pages/register/register")),
      },
      { path: "/logout", component: Logout },
    ],
  },
];

export default function solidJsRouter() {
  return createComponent(Router, {
    get children() {
      return routes;
    },
  });
}
