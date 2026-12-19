import { useTranslation } from "react-i18next";
import type { AppointmentFormInput } from "@/lib/schemas";
import { useFormContext, Controller } from "react-hook-form";
import Field from "@/components/shared/form/Field";
import SearchableSelect from "@/components/shared/form/SearchableSelect ";

interface OwnerFullNameSelectorProps {}

const MOCK_NAMES = ["Kian", "Shoobol misdfg", "Soosan Joozi"];

const OwnerFullNameSelector = (props: OwnerFullNameSelectorProps) => {
  const { t } = useTranslation(["field"]);

  const {
    control,
    formState: { errors },
  } = useFormContext<AppointmentFormInput>();

  return (
    <Field
      label={t("field:ownerDetails.fullName")}
      error={errors.fullName?.message}
    >
      <Controller
        name="fullName"
        control={control}
        render={({ field }) => (
          <SearchableSelect
            options={MOCK_NAMES}
            value={field.value}
            onChange={field.onChange}
          />
        )}
      />
    </Field>
  );
};

export default OwnerFullNameSelector;
