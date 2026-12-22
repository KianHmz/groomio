import { useTranslation } from "react-i18next";
import { formatDate } from "@/lib/utils";

type PetItemProps = {
  pet: any;
  onClick?: () => void;
};

const PetItem = ({ pet, onClick }: PetItemProps) => {
  const { t } = useTranslation(["field"]);

  return (
    <div
      onClick={onClick}
      className="group flex items-center gap-4 w-full rounded-2xl bg-white/60 px-4 py-3.5 cursor-pointer"
    >
      <div className="flex flex-1 flex-col gap-2 min-w-0">
        <div className="flex items-center gap-2">
          <span className="font-bold text-dark-brown text-sm">
            {pet.petName}
          </span>
          <span>·</span>
          <span className="font-medium text-dark-brown/50">{pet.breed}</span>
        </div>

        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-medium text-dark-brown/70">
          <span> {pet.owner.fullName}</span>
          <span>·</span>
          <span> {pet.owner.phone}</span>
        </div>

        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-medium text-dark-brown/70">
          <span>{formatDate(pet.birthDate)}</span>
          <span>·</span>
          <span>{pet.gender}</span>
          <span>·</span>
          <span>{pet.size}</span>
          <span>·</span>
          <span>
            {pet.weight} {t("field:petDetails.weightUnit")}
          </span>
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

export default PetItem;
