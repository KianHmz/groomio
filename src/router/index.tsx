import { ROUTES } from "@/lib/constants";
import { createBrowserRouter, Navigate } from "react-router";
import { adminRoutes } from "./adminRoutes";
import { userRoutes } from "./userRoutes";
import MainLayout from "@/components/shared/layout/MainLayout";
import { authRoutes } from "./authRoutes";

export const router = createBrowserRouter([
  {
    // public
    element: <MainLayout />,
    children: [
      // guest
      ...authRoutes,

      // admin
      ...adminRoutes,

      // user
      ...userRoutes,

      // *
      {
        path: "*",
        element: <Navigate to={ROUTES.AUTH} replace />,
      },
    ],
  },
]);
