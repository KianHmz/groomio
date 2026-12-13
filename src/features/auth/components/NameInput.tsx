import { forwardRef, type InputHTMLAttributes } from "react";
import Field from "@/components/shared/form/Field";
import Input from "@/components/shared/form/Input";
import type { UseFormRegisterReturn } from "react-hook-form";
import { useTranslation } from "react-i18next";

type NameInputProps = InputHTMLAttributes<HTMLInputElement> & {
  error?: string;
  registration?: UseFormRegisterReturn;
};

const NameInput = forwardRef<HTMLInputElement, NameInputProps>(
  ({ error, registration }, ref) => {
    const { t } = useTranslation(["auth"]);

    return (
      <div className="w-full flex flex-col gap-3">
        <Field
          label={t("auth:fullName.title")}
          className="text-sm mb-3"
          error={error}
        >
          <Input
            ref={ref}
            className="w-full py-5! pr-12 rounded-full!"
            {...registration}
          />
        </Field>
      </div>
    );
  },
);

NameInput.displayName = "NameInput";
export default NameInput;
