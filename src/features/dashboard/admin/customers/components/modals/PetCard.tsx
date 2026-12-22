import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ChevronDown } from "lucide-react";
import { formatDate } from "@/lib/utils";
import Field from "@/components/shared/form/Field";
import Section from "@/components/shared/common/modal/Section";
import PetBirthDate from "@/features/dashboard/components/appointment/PetBirthDate";
import PetGender from "@/features/dashboard/components/appointment/PetGender";
import PetSize from "@/features/dashboard/components/appointment/PetSize";
import PetWeight from "@/features/dashboard/components/appointment/PetWeight";
import PetName from "@/features/dashboard/components/appointment/PetName";
import PetBreed from "@/features/dashboard/components/appointment/PetBreed";

interface PetCardProps {
  mode?: "viewing" | "editing";
  pet: any;
  defaultOpen?: boolean;
}

const PetCard = ({ mode, pet, defaultOpen = false }: PetCardProps) => {
  const { t } = useTranslation(["field"]);
  const [open, setOpen] = useState(defaultOpen);

  const isViewing = mode === "viewing";
  const isEditing = mode === "editing";

  return (
    <div className="rounded-lg bg-white overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="w-full flex items-center justify-between gap-2 p-3 text-start hover:bg-cream/50 transition-colors"
      >
        <div className="flex items-baseline gap-2 min-w-0">
          <ChevronDown
            className={`size-4 shrink-0 text-tan transition-transform duration-200 ${
              open ? "rotate-180" : ""
            }`}
          />
          {isViewing && (
            <>
              <span className="font-bold text-dark-brown">{pet.petName}</span>
              <span className="text-tan">·</span>
              <span className="text-xs text-tan">{pet.breed}</span>
            </>
          )}
        </div>

        <span className="text-xs text-tan whitespace-nowrap shrink-0">
          {t("field:lastVisit")}:{" "}
          <span className="font-medium text-dark-brown">21 Nov 2026</span>
        </span>
      </button>

      {open && (
        <div className="px-3 border-t border-cream">
          <Section>
            {isEditing && <PetName />}

            {isEditing && <PetBreed />}

            {isEditing ? (
              <PetBirthDate />
            ) : (
              <Field label={t("field:petDetails.birthDate")}>
                {formatDate(pet.birthDate)}
              </Field>
            )}

            {isEditing ? (
              <PetGender />
            ) : (
              <Field label={t("field:petDetails.gender.gender")}>
                {formatDate(pet.gender)}
              </Field>
            )}

            {isEditing ? (
              <PetSize />
            ) : (
              <Field label={t("field:petDetails.size.size")}>{pet.size}</Field>
            )}

            {isEditing ? (
              <PetWeight />
            ) : (
              <Field label={t("field:petDetails.size.size")}>
                {pet.weight} {t("field:petDetails.weightUnit")}
              </Field>
            )}
          </Section>
        </div>
      )}
    </div>
  );
};

export default PetCard;
