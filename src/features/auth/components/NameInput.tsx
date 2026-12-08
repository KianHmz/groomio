import Field from "@/components/shared/form/Field";
import Input from "@/components/shared/form/Input";
import { useTranslation } from "react-i18next";

interface NameInputProps {}

const NameInput = (props: NameInputProps) => {
  const { t } = useTranslation(["auth"]);

  return (
    <div className="w-full flex flex-col gap-3">
      <Field label={t("auth:fullName.title")} className="text-sm mb-3">
        <Input className="w-full py-5! pr-12 rounded-full!" />
      </Field>
    </div>
  );
};

export default NameInput;
