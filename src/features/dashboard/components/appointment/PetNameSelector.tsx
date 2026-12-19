import { useTranslation } from "react-i18next";
import type { AppointmentFormInput } from "@/lib/schemas";
import { useFormContext, Controller } from "react-hook-form";
import Field from "@/components/shared/form/Field";
import SearchableSelect from "@/components/shared/form/SearchableSelect ";

interface PetNameSelectorProps {
  placeholder?: string;
}

const MOCK_PETS = ["Bella", "Pinky", "Saggg", "Max", "Luna"];

const PetNameSelector = ({ placeholder }: PetNameSelectorProps) => {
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
            placeholder={placeholder}
          />
        )}
      />
    </Field>
  );
};

export default PetNameSelector;
