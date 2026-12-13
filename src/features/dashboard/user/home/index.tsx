import { CalendarCheck, CalendarClock, PawPrint } from "lucide-react";
import StatCard from "@/features/dashboard/components/StatCard";
import CurrentDateTimeCard from "@/features/dashboard/components/CurrentDateTimeCard";

interface UserHomeProps {}

export const UserHome = (props: UserHomeProps) => {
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
        </div>
      </div>
  );
};

export default UserHome;
