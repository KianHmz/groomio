import MainButton from "@/components/shared/form/MainButton";
import { Input } from "@/components/ui/input";
import { useTranslation } from "react-i18next";

interface HeaderProps {
  onAddPet: () => void;
}

const Header = ({ onAddPet }: HeaderProps) => {
  const { t } = useTranslation(["common", "userDashboard"]);

  return (
    <div className="flex justify-between items-center mt-1 mb-5">
      <Input
        className="w-80 h-10 p-3"
        type="search"
        placeholder={`${t("common:actions.search")}...`}
      />

      <MainButton
        className="px-3 py-5"
        onClick={onAddPet}
      >
        + {t("userDashboard:pet.addpet")}
      </MainButton>
    </div>
  );
};

export default Header;
