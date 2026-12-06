import Field from "@/components/shared/form/Field";
import Input from "@/components/shared/form/Input";
import { IRAN } from "@/lib/constants";
import { useState } from "react";
import { useTranslation } from "react-i18next";

interface PhoneInputProps {}

const PhoneInput = (props: PhoneInputProps) => {
  const { t } = useTranslation(["auth"]);

  const [phone, setPhone] = useState("");

  return (
    <div className="w-full flex flex-col gap-3">
      <div className="flex items-center gap-1.5 bg-cream/50 border rounded-full px-4 py-1 focus-within:border-tan focus-within:ring-2 focus-within:ring-tan/15">
        <div className="flex gap-1.5 text-dark-brown border-dark-brown/40 border-r pr-3">
          <span>{IRAN.flag}</span>
          <span>{IRAN.code}</span>
        </div>
        <Input
          className="border-none ps-2! focus-visible:ring-0! bg-transparent!"
          placeholder={t("phone.placeholder")}
          pattern={IRAN.regex.toString()}
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
      </div>
    </div>
  );
};

export default PhoneInput;