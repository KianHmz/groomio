import { useTranslation } from "react-i18next";
import type { AppointmentFormInput } from "@/lib/schemas/reservation";
import { useFormContext, Controller } from "react-hook-form";
import Field from "@/components/shared/form/Field";
import SearchableSelect from "@/components/shared/form/SearchableSelect ";

interface PetNameProps {}

const MOCK_PETS = ["Bella", "Pinky", "Saggg", "Max", "Luna"];

const PetName = (props: PetNameProps) => {
  const { t } = useTranslation(["field"]);

  const {
    control,
    formState: { errors },
  } = useFormContext<AppointmentFormInput>();

  return (
    <Field label={t("field:petDetails.name")} error={errors.name?.message}>
      <Controller
        name="name"
        control={control}
        render={({ field }) => (
          <SearchableSelect
            options={MOCK_PETS}
            value={field.value}
            onChange={field.onChange}
          />
        )}
      />
    </Field>
  );
};

export default PetName;
