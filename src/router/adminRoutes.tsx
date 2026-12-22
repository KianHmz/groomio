import { ROUTES } from "@/lib/constants";
import { AdminGuard } from "./guards/AdminGuard";
import { lazy } from "react";
import DashboardLayout from "@/components/shared/layout/dashboard/DashboardLayout";

const AdminHome = lazy(() => import("@/features/dashboard/admin/home"));
const AdminAppointments = lazy(() => import("@/features/dashboard/admin/appointments"));
const AdminCustomers = lazy(() => import("@/features/dashboard/admin/customers"));
const AdminPets = lazy(() => import("@/features/dashboard/admin/pets"));

export const adminRoutes = [
  {
    path: ROUTES.ADMIN.INDEX,
    element: <AdminGuard />,
    children: [
      {
        element: <DashboardLayout variant="admin" />,
        children: [
          { path: ROUTES.ADMIN.HOME, element: <AdminHome /> },
          { path: ROUTES.ADMIN.APPOINTMENTS, element: <AdminAppointments /> },
          { path: ROUTES.ADMIN.CUSTOMERS, element: <AdminCustomers /> },
          { path: ROUTES.ADMIN.PETS, element: <AdminPets /> },
        ],
      },
    ],
  },
];
