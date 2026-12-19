import { useTranslation } from "react-i18next";
import type { AppointmentFormInput } from "@/lib/schemas";
import { useFormContext } from "react-hook-form";
import Field from "@/components/shared/form/Field";
import Input from "@/components/shared/form/Input";
import type { ComponentProps } from "react";

type OwnerPhoneProps = ComponentProps<typeof Input>;

const OwnerPhone = (props: OwnerPhoneProps) => {
  const { t } = useTranslation(["field"]);
  const {
    register,
    formState: { errors },
  } = useFormContext<AppointmentFormInput>();

  return (
    <Field label={t("field:ownerDetails.phone")} error={errors.phone?.message}>
      <div className="relative">
        <Input
          disabled
          className="pr-11"
          value="9178898745"
          {...register("phone")}
          {...props}
        />
      </div>
    </Field>
  );
};

export default OwnerPhone;
