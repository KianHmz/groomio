import { Badge } from "@/components/ui/badge";
import { STATUS } from "@/lib/constants";
import { SlidersHorizontal } from "lucide-react";
import { useTranslation } from "react-i18next";

interface StatusFilterProps {
  activeStatuses: string[];
  onToggleStatus: (status: string) => void;
}

export const StatusFilter = ({
  activeStatuses,
  onToggleStatus,
}: StatusFilterProps) => {
  const { t } = useTranslation(["field", "common"]);

  return (
    <div className="flex gap-2 mx-1 justify-start items-center">
      <span className="text-dark-brown mx-2">
        <SlidersHorizontal size={20} />
      </span>
      {STATUS.map((opt) => {
        const isActive = activeStatuses.includes(opt);
        return (
          <Badge
            key={opt}
            className={`border-gray-300 p-3 cursor-pointer text-dark-brown ${
              isActive ? "bg-sage/50" : ""
            }`}
            variant="ghost"
            onClick={() => onToggleStatus(opt)}
          >
            {t(`field:status.${opt}`)}
          </Badge>
        );
      })}
    </div>
  );
};

export default StatusFilter;
