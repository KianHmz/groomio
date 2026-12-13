import { useTranslation } from "react-i18next";
import PasswordInput from "./components/PasswordInput";
import { useFormContext } from "react-hook-form";
import type { LoginInput } from "@/lib/schemas";

interface LoginProps {}

const Login = (props: LoginProps) => {
  const { t } = useTranslation(["auth"]);

  const {
    register,
    formState: { errors },
  } = useFormContext<LoginInput>();

  return (
    <div className="flex flex-col gap-5">
      <PasswordInput
        label={t("auth:password.login")}
        error={errors.password?.message}
        registration={{ ...register("password") }}
      />
    </div>
  );
};

export default Login;
