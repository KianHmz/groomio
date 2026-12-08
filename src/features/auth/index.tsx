<<<<<<< HEAD
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { IRAN } from "@/lib/constants";
import MainButton from "@/components/shared/form/MainButton";
import BackButton from "@/components/shared/common/BackButton";
import Header from "./Header";
import Register from "./Register";
import Login from "./Login";
import PhoneInput from "./components/PhoneInput";
import IntroHeading from "./components/IntroHeading";
=======
import MainButton from "@/components/shared/form/MainButton";
import Header from "./Header";
import { useTranslation } from "react-i18next";
import Register from "./Register";
import PhoneInput from "./components/PhoneInput";
import IntroHeading from "./components/IntroHeading";
import { useState } from "react";
import Login from "./Login";
import BackButton from "@/components/shared/common/BackButton";
>>>>>>> 6f7f0bf31100fcbab58dbf685ec766a9d50f5a11

type AuthMode = "register" | "login" | null;

// TODO: replace with real check against Supabase (e.g. rpc "phone_exists")
const MOCK_EXISTING_PHONE = "9177171211";

const Auth = () => {
  const { t } = useTranslation(["auth", "common","validation"]);

  const [mode, setMode] = useState<AuthMode>(null);
  const [phone, setPhone] = useState("");
  const [phoneError, setPhoneError] = useState<string>();

  const handlePhoneChange = (value: string) => {
    setPhone(value);
    if (phoneError) setPhoneError(undefined);
  };

  const handleEnter = () => {
    if (mode === null) {
      if (!IRAN.regex.test(phone)) {
        setPhoneError(t("validation:iranPhone"));
        return;
      }

      setMode(phone === MOCK_EXISTING_PHONE ? "login" : "register");
      return;
    }

    if (mode === "register") {
      // TODO: trigger register submit (validation + API call)
      return;
    }

    if (mode === "login") {
      // TODO: trigger login submit (validation + API call)
      return;
    }
  };

  const heading =
    mode === "register"
      ? t("auth:register.heading")
      : mode === "login"
      ? t("auth:login.heading")
      : t("auth:heading");

  const getButtonLabel = () => {
    if (mode === "register") return t("auth:register.button");
    if (mode === "login") return t("auth:login.button");
    return t("common:actions.enter");
  };

<<<<<<< HEAD
  return (
    <div className="flex flex-col px-4 py-5">
=======
type AuthMode = "register" | "login" | null;

const Auth = (props: AuthProps) => {
  const { t } = useTranslation(["auth", "common"]);

  const [mode, setMode] = useState<AuthMode>(null);

  const handleEnter = () => {
    if (mode === null) {
      setMode("register");
      return;
    }

    if (mode === "register") {
      // TODO: trigger register submit (validation + API call)
      return;
    }

    if (mode === "login") {
      // TODO: trigger login submit (validation + API call)
      return;
    }
  };

  const heading =
    mode === "register"
      ? t("register.heading")
      : mode === "login"
      ? t("login.heading")
      : t("heading");

  const getButtonLabel = () => {
    if (mode === "register") return t("register.button");
    if (mode === "login") return t("login.button");
    return t("common:actions.enter");
  };

  return (
    <div className="flex flex-col px-4 py-5">
      {/* Header */}
>>>>>>> 6f7f0bf31100fcbab58dbf685ec766a9d50f5a11
      <div className="shrink-0">
        <Header />
      </div>

<<<<<<< HEAD
      <div className="flex flex-1 flex-col items-center py-6">
        <div className="flex w-full max-w-sm flex-col items-center gap-10">
          <IntroHeading title={heading} />
          {mode === null && (
            <PhoneInput
              value={phone}
              onChange={handlePhoneChange}
              error={phoneError}
            />
          )}
=======
      {/* Content */}
      <div className="flex flex-1 flex-col items-center py-6">
        <div className="flex w-full max-w-sm flex-col items-center gap-10">
          <IntroHeading title={heading} />
          {mode === null && <PhoneInput />}
>>>>>>> 6f7f0bf31100fcbab58dbf685ec766a9d50f5a11
          {mode === "register" && <Register />}
          {mode === "login" && <Login />}
        </div>
      </div>

<<<<<<< HEAD
      <div className="flex flex-col items-center gap-2 shrink-0 mt-5 mb-0">
=======
      {/* Footer */}
      <div className="flex flex-col items-center gap-2 shrink-0 mt-8 mb-0">
>>>>>>> 6f7f0bf31100fcbab58dbf685ec766a9d50f5a11
        <div className="mx-auto w-full max-w-sm">
          <MainButton
            className="w-full rounded-full text-base font-semibold"
            onClick={handleEnter}
          >
            {getButtonLabel()}
          </MainButton>
        </div>
        {mode !== null && (
          <BackButton
            onClick={() => setMode(null)}
<<<<<<< HEAD
            label={t("auth:UseAnotherNumber")}
=======
            label={t("UseAnotherNumber")}
>>>>>>> 6f7f0bf31100fcbab58dbf685ec766a9d50f5a11
          />
        )}
      </div>
    </div>
  );
};

export default Auth;