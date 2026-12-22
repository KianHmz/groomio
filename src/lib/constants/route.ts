export const ROUTES = {
  AUTH: "/auth",
  ADMIN: {
    INDEX: "/admin",
    HOME: "/admin/home",
    APPOINTMENTS: "/admin/appointments",
    CUSTOMERS: "/admin/customers",
    PETS: "/admin/pets",
  },
  USER: {
    INDEX: "/dashboard",
    HOME: "/dashboard/home",
    APPOINTMENTS: "/dashboard/appointments",
    PETS: "/dashboard/pets",
  },
} as const;

export type RouteKey = keyof typeof ROUTES;

type DeepValues<T> = T extends string
  ? T
  : T extends object
    ? { [K in keyof T]: DeepValues<T[K]> }[keyof T]
    : never;

export type RoutePath = DeepValues<typeof ROUTES>;
