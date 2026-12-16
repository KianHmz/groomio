import { CalendarCheck, CalendarClock, PawPrint, Plus } from "lucide-react";
import StatCard from "@/features/dashboard/components/StatCard";
import CurrentDateTimeCard from "@/features/dashboard/components/CurrentDateTimeCard";
import { Button } from "@/components/ui/button";
import MainButton from "@/components/shared/form/MainButton";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";
import { ROUTES } from "@/lib/constants";

interface UserHomeProps {}

export const UserHome = (props: UserHomeProps) => {
  const { t } = useTranslation(["userDashboard"]);

  return (
    <div className="flex flex-col gap-5">
      <CurrentDateTimeCard />

      <div className="grid grid-cols-2 gap-2">
        <StatCard
          label="Upcoming visit"
          value="26 Nov 2026"
          icon={CalendarClock}
        />
        <StatCard label="My pets" value="2" icon={PawPrint} />
        <StatCard label="Last visit" value="21 Nov 2026" icon={CalendarCheck} />
        <Link
          to={ROUTES.USER.APPOINTMENTS}
          state={{ openAddModal: true }}
          className="hover:scale-110 transition-all duration-400"
        >
          <StatCard
            label="Book your next visit"
            value={
              <span className="text-lg">
                {t("userDashboard:appointment.newAppointment")}
              </span>
            }
            icon={Plus}
            iconClassName="bg-dark-brown text-cream"
          />
        </Link>
      </div>
    </div>
  );
};

export default UserHome;
