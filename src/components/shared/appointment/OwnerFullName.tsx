import { useTranslation } from "react-i18next";
import type { AppointmentFormInput } from "@/lib/reservation";
import { useFormContext } from "react-hook-form";
import Field from "@/components/shared/form/Field";
import Input from "@/components/shared/form/Input";

interface OwnerFullNameProps {}

const OwnerFullName = (props: OwnerFullNameProps) => {
  const { t } = useTranslation(["field"]);
  const {
    register,
    formState: { errors },
  } = useFormContext<AppointmentFormInput>();

  return (
    <>
      <Field
        label={t("field:ownerDetails.fullName")}
        error={errors.fullName?.message}
      >
        <Input
          {...register("fullName")}
        />
      </Field>
    </>
  );
};

export default OwnerFullName;
