import type { AppointmentFormInput } from "@/lib/schemas";
import { Controller, useFormContext } from "react-hook-form";
import { useTranslation } from "react-i18next";
import Field from "@/components/shared/form/Field";
import Input from "@/components/shared/form/Input";
import DatePickerModule, { DateObject } from "react-multi-date-picker";
const DatePicker = (DatePickerModule as any).default ?? DatePickerModule;
import TimePickerModule from "react-multi-date-picker/plugins/time_picker";
const TimePicker = (TimePickerModule as any).default ?? TimePickerModule;
import "react-multi-date-picker/styles/colors/teal.css";
import { dateObjectSetting } from "@/hooks";
import type { ComponentProps } from "react";
import { toDate, toDateObject } from "@/lib/utils";

type TimeProps = ComponentProps<typeof Input>;

const Time = (props: TimeProps) => {
  const { t } = useTranslation(["field"]);
  const {
    control,
    formState: { errors },
  } = useFormContext<AppointmentFormInput>();

  return (
    <Field label={t("field:dateTime.time")} error={errors.time?.message}>
      <Controller
        name="time"
        control={control}
        render={({ field }) => (
          <DatePicker
            disableDayPicker
            containerClassName="w-full"
            className="teal"
            format="HH:mm"
            plugins={[<TimePicker hideSeconds />]}
            value={toDateObject(field.value)}
            onChange={(value: DateObject | null) =>
              field.onChange(toDate(value))
            }
            render={
              <div className="relative w-full">
                <Input
                  value={
                    field.value
                      ? `${String(field.value.getHours()).padStart(2, "0")}:${String(
                          field.value.getMinutes(),
                        ).padStart(2, "0")}`
                      : ""
                  }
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

export default Time;
