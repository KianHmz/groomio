import { useTranslation } from "react-i18next";
import type { AppointmentFormInput } from "@/lib/schemas";
import { useFormContext } from "react-hook-form";
import Field from "@/components/shared/form/Field";
import Input from "@/components/shared/form/Input";
import type { ComponentProps } from "react";

type PetNameProps = ComponentProps<typeof Input>;

const PetName = (props: PetNameProps) => {
  const { t } = useTranslation(["field"]);
  const {
    register,
    formState: { errors },
  } = useFormContext<AppointmentFormInput>();

  return (
    <Field label={t("field:petDetails.name")} error={errors.name?.message}>
      <Input {...register("name")} {...props} />
    </Field>
  );
};

export default PetName;
