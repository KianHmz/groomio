import { useTranslation } from "react-i18next";
import ServiceBadges from "@/features/dashboard/components/ServiceBadges";
import { formatDate, formatTime } from "@/lib/utils";
import type { STATUS } from "@/lib/constants";

type AppointmentItemProps = {
  appointment: any;
  onClick?: () => void;
};

const AppointmentItem = ({ appointment, onClick }: AppointmentItemProps) => {
  const { t } = useTranslation(["field"]);

  const services =
    appointment.service === "clipperCut"
      ? [t("field:service.clipperCut")]
      : appointment.combinedOptions.map((opt: string) =>
          t(`field:service.combined.${opt}`),
        );

  type status = (typeof STATUS)[number];

  const statusStyles: Record<status, string> = {
    pending: "bg-olive-200 text-olive-600",
    completed: "bg-blue-100/80 text-blue-800/80",
    cancelled: "bg-gray-200/80 text-gray-600/80",
    approved: "bg-emerald-100/70 text-emerald-800/70",
    rejected: "bg-red-100/70 text-red-800/70",
  };

  return (
    <div
      onClick={onClick}
      className="flex items-center gap-8 w-full rounded-2xl bg-white/60 px-4 py-3 cursor-pointer"
    >
      <span
        className={`${statusStyles[appointment.status]} font-bold w-24 text-center rounded-xl px-2 py-2 shadow-inner uppercase text-[0.65rem] tracking-wide`}
      >
        {appointment.status}
      </span>

      <div className="flex flex-1 flex-col gap-0.5 min-w-0">
        <div className="flex items-center gap-1.5 font-bold text-dark-brown text-sm">
          <span className="text-dark-brown">{appointment.petName}</span>
        </div>
        <span className="text-sm font-medium text-dark-brown/70">
          {formatDate(appointment.date)} - {formatTime(appointment.time)}
        </span>
      </div>

      <ServiceBadges service={services} />
    </div>
  );
};

export default AppointmentItem;
