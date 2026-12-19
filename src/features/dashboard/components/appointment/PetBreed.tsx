import { useTranslation } from "react-i18next";
import type { AppointmentFormInput } from "@/lib/schemas";
import { useFormContext } from "react-hook-form";
import Field from "@/components/shared/form/Field";
import Input from "@/components/shared/form/Input";
import type { ComponentProps } from "react";

type PetBreedProps = ComponentProps<typeof Input>;

const PetBreed = (props: PetBreedProps) => {
  const { t } = useTranslation(["field"]);
  const {
    register,
    formState: { errors },
  } = useFormContext<AppointmentFormInput>();

  return (
    <Field label={t("field:petDetails.breed")} error={errors.breed?.message}>
      <Input {...register("breed")} {...props} />
    </Field>
  );
};

export default PetBreed;
