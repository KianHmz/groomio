import isEmail from "validator/lib/isEmail";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { IRAN, ROUTES } from "@/lib/constants";
import MainButton from "@/components/shared/form/MainButton";
import BackButton from "@/components/shared/common/BackButton";
import Header from "./Header";
import Register from "./Register";
import Login from "./Login";
import PhoneInput from "./components/PhoneInput";
import EmailInput from "./components/EmailInput";
import IntroHeading from "./components/IntroHeading";
import { FormProvider, useForm } from "react-hook-form";
import {
  loginSchema,
  registerSchema,
  type LoginInput,
  type RegisterInput,
} from "@/lib/schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router";

type AuthMode = "register" | "login" | null;

// const MOCK_EXISTING_PHONE = "9177171211";
const MOCK_EXISTING_EMAIL = "user@example.com";

const Auth = () => {
  const { t } = useTranslation(["auth", "common", "validation"]);
  const navigate = useNavigate();

  const registerForm = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
    mode: "onBlur",
  });
  const loginForm = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    mode: "onBlur",
  });

  const [mode, setMode] = useState<AuthMode>(null);
  // const [phone, setPhone] = useState("");
  // const [phoneError, setPhoneError] = useState<string>();
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState<string>();

  // const handlePhoneChange = (value: string) => {
  //   setPhone(value);
  //   if (phoneError) setPhoneError(undefined);
  // };

  const handleEmailChange = (value: string) => {
    setEmail(value);
    if (emailError) setEmailError(undefined);
  };

  const handleEnter = () => {
    if (mode === null) {
      // if (!IRAN.regex.test(phone)) {
      //   setPhoneError(t("validation:iranPhone"));
      //   return;
      // }
      if (!isEmail(email)) {
        setEmailError(t("validation:email"));
        return;
      }

      // const next = phone === MOCK_EXISTING_PHONE ? "login" : "register";
      const next = email === MOCK_EXISTING_EMAIL ? "login" : "register";
      setMode(next);

      // if (next === "register") registerForm.setValue("phone", phone);
      // else loginForm.setValue("phone", phone);

      if (next === "register") registerForm.setValue("email", email);
      else loginForm.setValue("email", email);

      return;
    }

    if (mode === "register") {
      registerForm.handleSubmit(onRegister)();
      return;
    }

    if (mode === "login") {
      loginForm.handleSubmit(onLogin)();
      return;
    }
  };

  const onRegister = (values: RegisterInput) => {
    console.log("register submit", values);
    // navigate(ROUTES.USER.HOME, { replace: true, state: { user: phone } });
    navigate(ROUTES.USER.HOME, { replace: true, state: { user: email } });
  };

  const onLogin = (values: LoginInput) => {
    console.log("login submit", values);
    // navigate(ROUTES.ADMIN.HOME, { replace: true, state: { user: phone } });
    navigate(ROUTES.ADMIN.HOME, { replace: true, state: { user: email } });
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

  return (
    <div className="flex flex-col px-4 py-5">
      <div className="shrink-0">
        <Header />
      </div>

      <div className="flex flex-1 flex-col items-center py-6">
        <div className="flex w-full max-w-sm flex-col items-center gap-10">
          <IntroHeading title={heading} />
          {mode === null && (
            // <PhoneInput
            //   value={phone}
            //   onChange={handlePhoneChange}
            //   error={phoneError}
            // />
            <EmailInput
              value={email}
              onChange={handleEmailChange}
              error={emailError}
            />
          )}
          {mode === "register" && (
            <FormProvider {...registerForm}>
              <Register />
            </FormProvider>
          )}
          {mode === "login" && (
            <FormProvider {...loginForm}>
              <Login />
            </FormProvider>
          )}
        </div>
      </div>

      <div className="flex flex-col items-center gap-2 shrink-0 mt-5 mb-0">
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
            // label={t("auth:UseAnotherNumber")}
            label={t("auth:UseAnotherEmail")}
          />
        )}
      </div>
    </div>
  );
};

export default Auth;
