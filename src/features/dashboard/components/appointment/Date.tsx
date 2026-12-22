import type { AppointmentFormInput } from "@/lib/schemas";
import { Controller, useFormContext } from "react-hook-form";
import { useTranslation } from "react-i18next";
import Field from "@/components/shared/form/Field";
import Input from "@/components/shared/form/Input";
import DatePickerModule, { DateObject } from "react-multi-date-picker";
const DatePicker = (DatePickerModule as any).default ?? DatePickerModule;
import "react-multi-date-picker/styles/colors/teal.css";
import { dateObjectSetting } from "@/hooks";
import { useMemo, type ComponentProps } from "react";
import { format } from "date-fns"; 
import { toDate, toDateObject } from "@/lib/utils";

type DateProps = ComponentProps<typeof Input>;

const Date = (props: DateProps) => {
  const { t } = useTranslation(["field"]);
  const {
    control,
    formState: { errors },
  } = useFormContext<AppointmentFormInput>();

  const now = useMemo(() => new DateObject({ ...dateObjectSetting }), []);

  return (
    <Field label={t("field:dateTime.date")} error={errors.date?.message}>
      <Controller
        name="date"
        control={control}
        render={({ field }) => (
          <DatePicker
            containerClassName="w-full"
            className="teal"
            format="YYYY/MM/DD"
            minDate={now}
            value={toDateObject(field.value)}
            onChange={(value: DateObject | null) =>
              field.onChange(toDate(value))
            }
            render={
              <div className="relative w-full">
                <Input
                  value={field.value ? format(field.value, "yyyy/MM/dd") : ""}
                  {...props}
                  readOnly
                />
                {field.value && (
                  <button
                    type="button"
                    className="absolute inset-y-0 inset-e-2 flex items-center"
                    onClick={() => field.onChange(null)}
                  >
                    ✕
                  </button>
                )}
              </div>
            }
            {...dateObjectSetting}
          />
        )}
      />
    </Field>
  );
};

export default Date;
