import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

interface StatCardProps {
  label?: ReactNode;
  value?: ReactNode;
  icon?: LucideIcon;
  iconClassName?: string;
}

const StatCard = ({
  label,
  value,
  icon: Icon,
  iconClassName,
}: StatCardProps) => {
  return (
    <div className="w-full h-30 shrink rounded-xl bg-white p-7">
      <div className="relative flex items-center gap-5">
        {Icon && (
          <div
            className={`flex shrink-0 items-center justify-center rounded-lg p-3 ${iconClassName ?? "bg-sage/70 text-dark-brown"}`}
          >
            <Icon size={20} strokeWidth={2.25} />
          </div>
        )}
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex items-baseline gap-1.5">
            <div className="text-2xl font-bold text-dark-brown">{value}</div>
          </div>
          <div className="mt-1 truncate text-xs font-medium text-dark-brown/60">
            {label}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatCard;
