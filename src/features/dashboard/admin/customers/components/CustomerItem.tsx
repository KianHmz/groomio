import { useTranslation } from "react-i18next";

type CustomerItemProps = {
  customer: any;
  onClick?: () => void;
};

const CustomerItem = ({ customer, onClick }: CustomerItemProps) => {
  const { t } = useTranslation(["field"]);

  return (
    <div
      onClick={onClick}
      className="group flex items-center gap-4 w-full rounded-2xl bg-white/60 px-4 py-3.5 cursor-pointer"
    >
      <div className="flex flex-1 flex-col gap-2 min-w-0">
        <div className="flex items-center gap-2">
          <span className="font-bold text-dark-brown text-sm">
            {customer.fullName}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-medium text-dark-brown/70">
          {customer.phone}
        </div>
      </div>

      <div className="flex shrink-0 flex-col items-end gap-0.5 text-right">
        <span className="text-xs font-medium text-dark-brown/60">
          {t("field:lastVisit")}
        </span>
        <span className="text-xs font-semibold text-dark-brown">
          21 Nov 2026
        </span>
      </div>
    </div>
  );
};

export default CustomerItem;
