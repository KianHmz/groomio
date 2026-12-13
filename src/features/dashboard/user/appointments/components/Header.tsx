import MainButton from "@/components/shared/form/MainButton";
import { Input } from "@/components/ui/input";
import { useTranslation } from "react-i18next";

interface HeaderProps {
  onRequestAppointment: () => void;
}

const Header = ({ onRequestAppointment }: HeaderProps) => {
  const { t } = useTranslation(["common", "userDashboard"]);

  return (
    <div className="flex justify-between items-center mt-1 mb-5">
      <Input
        className="w-80 h-10 text-md! p-3"
        type="search"
        placeholder={`${t("common:actions.search")}...`}
      />

      <MainButton
        className="text-md px-3 py-5"
        onClick={onRequestAppointment}
      >
        + {t("userDashboard:appointment.requestAppointment")}
      </MainButton>
    </div>
  );
};

export default Header;
