import { useTranslation } from "react-i18next";
import ServiceBadges from "@/features/dashboard/components/ServiceBadges";
import type { AppointmentFormOutput } from "@/lib/schemas";

type RequestItemProps = AppointmentFormOutput & {
  onClick?: () => void;
};

const RequestItem = ({
  fullName,
  name,
  breed,
  service,
  combinedOptions,
  onClick,
}: RequestItemProps) => {
  const { t } = useTranslation(["field"]);

  const services =
    service === "clipperCut"
      ? [t("field:service.clipperCut")]
      : combinedOptions.map((opt) => t(`field:service.combined.${opt}`));

  return (
    <div
      onClick={onClick}
      className="flex w-full items-center gap-4 rounded-2xl border-dark-brown/10 px-4 py-3 cursor-pointer"
    >
      <div className="flex min-w-0 flex-1 gap-1 justify-between mx-3">
        <div className="flex flex-col gap-1.5">
          <span className="text-sm font-bold text-dark-brown">{fullName}</span>
          <div className="flex gap-1">
            <span className="text-sm font-medium text-dark-brown/70">
              {name}
            </span>
            <span>·</span>
            <span className="text-sm font-medium text-tan/80">{breed}</span>
          </div>
        </div>

        <ServiceBadges service={services} />
      </div>
    </div>
  );
};

export default RequestItem;
