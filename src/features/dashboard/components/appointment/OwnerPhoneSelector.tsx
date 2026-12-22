import { useTranslation } from "react-i18next";
import type { AppointmentFormInput } from "@/lib/schemas";
import { useFormContext, Controller } from "react-hook-form";
import Field from "@/components/shared/form/Field";
import SearchableSelect from "@/components/shared/form/SearchableSelect ";

interface OwnerPhoneSelectorProps {}

const MOCK_PHONES = ["9178889696", "9915562541", "9362251410"];

const OwnerPhoneSelector = (props: OwnerPhoneSelectorProps) => {
  const { t } = useTranslation(["field"]);

  const {
    control,
    formState: { errors },
  } = useFormContext<AppointmentFormInput>();

  return (
    <Field label={t("field:ownerDetails.phone")} error={errors.phone?.message}>
      <Controller
        name="phone"
        control={control}
        render={({ field }) => (
          <SearchableSelect
            options={MOCK_PHONES}
            value={field.value}
            onChange={field.onChange}
          />
        )}
      />
    </Field>
  );
};

export default OwnerPhoneSelector;
