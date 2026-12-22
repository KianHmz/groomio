import type { NavItem, NavVariant } from "@/types";
import { Calendar, Home, PawPrint, Users } from "lucide-react";
import { ROUTES } from "@/lib/constants";

export const NAV_ITEMS: Record<NavVariant, readonly NavItem[]> = {
  admin: [
    { key: "home", icon: Home, to: ROUTES.ADMIN.HOME },
    { key: "appointments", icon: Calendar, to: ROUTES.ADMIN.APPOINTMENTS },
    { key: "customers", icon: Users, to: ROUTES.ADMIN.CUSTOMERS },
    { key: "pets", icon: PawPrint, to: ROUTES.ADMIN.PETS },
  ],
  user: [
    { key: "home", icon: Home, to: ROUTES.USER.HOME },
    { key: "appointments", icon: Calendar, to: ROUTES.USER.APPOINTMENTS },
    { key: "pets", icon: PawPrint, to: ROUTES.USER.PETS },
  ],
};
