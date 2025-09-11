import {
  type RouteConfig,
  index,
  layout,
  prefix,
  route,
} from "@react-router/dev/routes";

export default [
  index("features/auth/pages/auth-page.tsx"),
  ...prefix("admin", [index("features/admin/pages/admin-page.tsx")]),
  ...prefix("create", [index("features/create/pages/create-page.tsx")]),
  ...prefix("dashboard", [
    index("features/dashboard/pages/dashboard-page.tsx"),
  ]),
  ...prefix("generate", [index("features/generate/pages/generate-page.tsx")]),
  ...prefix("onboarding", [
    index("features/onboarding/pages/onboarding-page.tsx"),
  ]),
  ...prefix("projects", [index("features/projects/pages/projects-page.tsx")]),
] satisfies RouteConfig;
