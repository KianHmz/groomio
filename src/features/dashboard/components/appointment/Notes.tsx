import { useTranslation } from "react-i18next";
import type { AppointmentFormInput } from "@/lib/schemas";
import { useFormContext } from "react-hook-form";
import Field from "@/components/shared/form/Field";
import Textarea from "@/components/shared/form/Textarea";
import type { ComponentProps } from "react";

type NotesProps = ComponentProps<typeof Textarea>;

const Notes = (props: NotesProps) => {
  const { t } = useTranslation(["field"]);
  const {
    register,
    formState: { errors },
  } = useFormContext<AppointmentFormInput>();

  return (
    <>
      <Field label={t("field:notes")} error={errors.notes?.message}>
        <Textarea
          className="p-2 text-sm h-24"
          {...register("notes")}
          {...props}
        />
      </Field>
    </>
  );
};

export default Notes;
