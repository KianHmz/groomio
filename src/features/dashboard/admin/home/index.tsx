import { Calendar, DollarSign, FileQuestion, Users } from "lucide-react";
import StatCard from "@/features/dashboard/components/StatCard";
import CurrentDateTimeCard from "@/features/dashboard/components/CurrentDateTimeCard";
import { useTranslation } from "react-i18next";
import PendingRequests from "./components/PendingRequests";

interface AdminHomeProps {}

const AdminHome = (props: AdminHomeProps) => {
  const { t } = useTranslation(["adminDashboard"]);
  return (
    <div>
      <div className="flex flex-col gap-1">
        <CurrentDateTimeCard />

        <div className="grid grid-cols-2 gap-3">
          <StatCard label="Today's appointments" value={10} icon={Calendar} />
          <StatCard label="Budget" value="$234" icon={DollarSign} />
          <StatCard label="Total customers" value={1012} icon={Users} />
          <StatCard label="I don't know" value="^^" icon={FileQuestion} />
        </div>

        <PendingRequests />
      </div>
    </div>
  );
};

export default AdminHome;
