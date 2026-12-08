import InlineMessage from "@/components/shared/common/InlineMessage";
import Input from "@/components/shared/form/Input";
import { IRAN } from "@/lib/constants";
import { useTranslation } from "react-i18next";

interface PhoneInputProps {
  value: string;
  onChange: (value: string) => void;
  error?: string;
}

const PhoneInput = ({ value, onChange, error }: PhoneInputProps) => {
  const { t } = useTranslation(["auth"]);

  return (
    <div className="w-full flex flex-col gap-3">
      <div className="flex items-center gap-1.5 bg-cream/50 border rounded-full px-4 py-1 focus-within:border-tan focus-within:ring-2 focus-within:ring-tan/15 pb-0">
        <div className="flex gap-1.5 text-dark-brown border-dark-brown/40 border-r pr-3">
          <span>{IRAN.flag}</span>
          <span>{IRAN.code}</span>
        </div>
        <Input
          className="border-none ps-2! focus-visible:ring-0! bg-transparent!"
          placeholder={t("auth:phone.placeholder")}
          inputMode="numeric"
          value={value}
          onChange={(e) => onChange(e.target.value.replace(/\D/g, ""))}
        />
      </div>
      {error && (
        <InlineMessage type="error" message={error} className="text-xs" />
      )}
    </div>
  );
};

export default PhoneInput;
