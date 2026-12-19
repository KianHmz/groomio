import { useTranslation } from "react-i18next";
import type { AppointmentFormInput } from "@/lib/schemas";
import { useFormContext } from "react-hook-form";
import Field from "@/components/shared/form/Field";
import Input from "@/components/shared/form/Input";
import type { ComponentProps } from "react";

type PetWeightProps = ComponentProps<typeof Input>;

const PetWeight = (props: PetWeightProps) => {
  const { t } = useTranslation(["field"]);
  const {
    register,
    formState: { errors },
  } = useFormContext<AppointmentFormInput>();

  return (
    <>
      <Field
        label={t("field:petDetails.weight")}
        error={errors.weight?.message}
      >
        <div className="relative">
          <Input
            type="number"
            step="0.1"
            className="pr-12"
            {...register("weight")}
            {...props}
          />
          <span className="pointer-events-none absolute right-12 top-1/2 -translate-y-1/2 text-xs text-dark-brown/60">
            {t("field:petDetails.weightUnit")}
          </span>
        </div>
      </Field>
    </>
  );
};

export default PetWeight;
