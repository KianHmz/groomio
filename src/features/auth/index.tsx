import MainButton from "@/components/shared/form/MainButton";
import Header from "./Header";
import { useTranslation } from "react-i18next";
import Register from "./Register";
import PhoneInput from "./components/PhoneInput";
import IntroHeading from "./components/IntroHeading";
import { useState } from "react";
import Login from "./Login";
import BackButton from "@/components/shared/common/BackButton";

interface AuthProps {}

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
      <div className="shrink-0">
        <Header />
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col items-center py-6">
        <div className="flex w-full max-w-sm flex-col items-center gap-10">
          <IntroHeading title={heading} />
          {mode === null && <PhoneInput />}
          {mode === "register" && <Register />}
          {mode === "login" && <Login />}
        </div>
      </div>

      {/* Footer */}
      <div className="flex flex-col items-center gap-2 shrink-0 mt-8 mb-0">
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
            label={t("UseAnotherNumber")}
          />
        )}
      </div>
    </div>
  );
};

export default Auth;
