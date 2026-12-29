import InlineMessage from "@/components/shared/common/InlineMessage";
import Input from "@/components/shared/form/Input";
import { AtSign } from "lucide-react";
import { useTranslation } from "react-i18next";

interface EmailInputProps {
  value: string;
  onChange: (value: string) => void;
  error?: string;
}

const EmailInput = ({ value, onChange, error }: EmailInputProps) => {
  const { t } = useTranslation(["auth"]);

  return (
    <div className="w-full flex flex-col gap-3">
      <div className="flex items-center gap-1.5 bg-cream/50 border rounded-full px-4 py-1 focus-within:border-tan focus-within:ring-2 focus-within:ring-tan/15 pb-0">
        <div className="flex gap-1.5 text-dark-brown/50 border-dark-brown/40 border-r pr-3">
          <AtSign size={16}/>
        </div>
        <Input
          className="border-none focus-visible:ring-0! bg-transparent!"
          placeholder={t("auth:email.placeholder")}
          type="email"
          inputMode="email"
          autoComplete="email"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      </div>
      {error && (
        <InlineMessage type="error" message={error} className="text-xs" />
      )}
    </div>
  );
};

export default EmailInput;
