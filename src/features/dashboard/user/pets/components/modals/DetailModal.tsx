import { useTranslation } from "react-i18next";
import { formatDate } from "@/lib/utils";
import Modal from "@/components/shared/common/modal";
import Section from "@/components/shared/common/modal/Section";
import Field from "@/components/shared/form/Field";

interface DetailModalProps {
  pet: any | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const DetailModal = ({ pet, open, onOpenChange }: DetailModalProps) => {
  const { t } = useTranslation(["field"]);

  if (!pet) return null;

  return (
    <Modal
      size="xl"
      open={open}
      onOpenChange={onOpenChange}
      title={t("field:petDetails.petDetails")}
      body={
        <div className="flex flex-col pb-2">
          <Section className="grid-cols-1!">
            <Field label={t("field:lastVisit")}>21 Nov 2026</Field>
          </Section>

          <Section>
            <Field label={t("field:petDetails.name")}>{pet.petName}</Field>
            <Field label={t("field:petDetails.breed")}>{pet.breed}</Field>
          </Section>

          <Section>
            <Field label={t("field:petDetails.birthDate")}>
              {formatDate(pet.birthDate)}
            </Field>

            <Field label={t("field:petDetails.gender.gender")}>
              {pet.gender}
            </Field>
          </Section>

          <Section>
            <Field label={t("field:petDetails.size.size")}>{pet.size}</Field>

            <Field label={t("field:petDetails.weight")}>
              {pet.weight} {t("field:petDetails.weightUnit")}
            </Field>
          </Section>
        </div>
      }
    />
  );
};

export default DetailModal;
