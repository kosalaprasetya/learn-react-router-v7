import {
  type RouteConfig,
  index,
  layout,
  prefix,
  route,
} from "@react-router/dev/routes";

export default [
  index("pages/Homepage.tsx"),
  ...prefix("auth", [
    layout("layouts/PublicLayout.tsx", [
      route("login", "pages/auth/Login.tsx"),
      route("register", "pages/auth/Register.tsx"),
      route("logout", "pages/auth/logout.ts"),
    ]),
  ]),
  ...prefix("dashboard", [
    layout("layouts/AuthLayout.tsx", [
      index("pages/dashboard/Dashboard.tsx"),
      route("items", "pages/items/Items.tsx"),
      route("items/:id", "pages/items/ItemDetail.tsx"),
      route("items/add", "pages/items/AddItem.tsx"),
    ]),
  ]),
] satisfies RouteConfig;
