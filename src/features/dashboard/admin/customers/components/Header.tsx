import MainButton from "@/components/shared/form/MainButton";
import { Input } from "@/components/ui/input";
import { useTranslation } from "react-i18next";

interface HeaderProps {
  onAddCustomer: () => void;
}

const Header = ({ onAddCustomer }: HeaderProps) => {
  const { t } = useTranslation(["common", "adminDashboard"]);

  return (
    <div className="flex justify-between items-center mt-1 mb-5">
      <Input
        className="w-80 h-10 p-3"
        type="search"
        placeholder={`${t("common:actions.search")}...`}
      />

      <MainButton
        className="px-3 py-5"
        onClick={onAddCustomer}
      >
        + {t("adminDashboard:customer.addCustomer")}
      </MainButton>
    </div>
  );
};

export default Header;
