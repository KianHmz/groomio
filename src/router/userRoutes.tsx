import { ROUTES } from "@/lib/constants";
import { lazy } from "react";
import UserGuard from "./guards/UserGuard";
import DashboardLayout from "@/components/shared/layout/dashboard/DashboardLayout";

const UserHome= lazy(()=>import('@/features/dashboard/user/home'));
const UserAppointments = lazy(()=>import('@/features/dashboard/user/appointments'));
const UserPets = lazy(()=>import('@/features/dashboard/user/pets'));

export const userRoutes = [
  {
    path: ROUTES.USER.INDEX,
    element: <UserGuard />,
    children: [
      {
        element: <DashboardLayout variant="user" />,
        children: [
          { path: ROUTES.USER.HOME, element: <UserHome /> },
          { path: ROUTES.USER.APPOINTMENTS, element: <UserAppointments /> },
          { path: ROUTES.USER.PETS, element: <UserPets /> },
        ],
      },
    ],
  },
];
