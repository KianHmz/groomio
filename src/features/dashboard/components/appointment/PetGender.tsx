import { useTranslation } from "react-i18next";
import type { AppointmentFormInput } from "@/lib/schemas/reservation";
import { useFormContext, Controller } from "react-hook-form";
import Field from "@/components/shared/form/Field";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

interface PetGenderProps {}

const PetGender = (props: PetGenderProps) => {
  const { t } = useTranslation(["field"]);
  const {
    control,
    formState: { errors },
  } = useFormContext<AppointmentFormInput>();

  return (
    <>
      <Field
        label={t("field:petDetails.gender.gender")}
        error={errors.gender?.message}
      >
        <Controller
          name="gender"
          control={control}
          render={({ field }) => (
            <RadioGroup
              value={field.value ?? ""}
              onValueChange={field.onChange}
              className="flex h-11 items-center gap-5"
            >
              <label className="flex cursor-pointer items-center gap-2 text-sm text-dark-brown">
                <RadioGroupItem
                  value="male"
                  className="border-dark-brown/20 text-tan"
                />
                {t("field:petDetails.gender.male")}
              </label>

              <label className="flex cursor-pointer items-center gap-2 text-sm text-dark-brown">
                <RadioGroupItem
                  value="female"
                  className="border-dark-brown/20 text-tan"
                />
                {t("field:petDetails.gender.female")}
              </label>
            </RadioGroup>
          )}
        />
      </Field>
    </>
  );
};

export default PetGender;
