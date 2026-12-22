import { useTranslation } from "react-i18next";
import ServiceBadges from "@/features/dashboard/components/ServiceBadges";
import { formatTime } from "@/lib/utils";
import type { AppointmentFormOutput } from "@/lib/schemas";

type AppointmentItemProps = AppointmentFormOutput & {
  onClick?: () => void;
};

const AppointmentItem = ({
  time,
  fullName,
  name,
  breed,
  service,
  combinedOptions,
  onClick,
}: AppointmentItemProps) => {
  const { t } = useTranslation(["field"]);

  const services =
    service === "clipperCut"
      ? [t("field:service.clipperCut")]
      : combinedOptions.map((opt) => t(`field:service.combined.${opt}`));

  return (
    <div
      onClick={onClick}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
      className="flex items-center gap-8 w-full rounded-2xl bg-white/60 px-4 py-3 cursor-pointer"
    >
      <div className="flex shrink-0 flex-col items-center justify-center rounded-xl bg-sage/50 px-4 py-3 shadow-inner">
        <span className="font-extrabold text-dark-brown w-10 text-center">
          {formatTime(time)}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-0.5 min-w-0">
        <div className="flex items-center gap-1.5">
          <span className="text-sm font-bold text-dark-brown">{fullName}</span>
        </div>
        <div className="flex gap-1">
          <span className="text-sm font-medium text-dark-brown/70">{name}</span>
          <span>·</span>
          <span className="text-sm font-medium text-tan/80">{breed}</span>
        </div>
      </div>
      <ServiceBadges service={services} />
    </div>
  );
};

export default AppointmentItem;
