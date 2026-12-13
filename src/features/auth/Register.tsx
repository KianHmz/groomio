import { useTranslation } from "react-i18next";
import PasswordInput from "./components/PasswordInput";
import NameInput from "./components/NameInput";
import { useFormContext } from "react-hook-form";
import type { RegisterInput } from "@/lib/schemas";

interface RegisterProps {}

const Register = (props: RegisterProps) => {
  const { t } = useTranslation(["auth"]);

  const {
    register,
    formState: { errors },
  } = useFormContext<RegisterInput>();

  return (
    <div className="flex flex-col gap-3">
      <NameInput
        error={errors.fullName?.message}
        registration={{ ...register("fullName") }}
      />
      <PasswordInput
        label={t("auth:password.register")}
        error={errors.password?.message}
        registration={{ ...register("password") }}
      />
      <PasswordInput
        label={t("auth:passwordConfirm.title")}
        error={errors.passwordConfirmation?.message}
        registration={{ ...register("passwordConfirmation") }}
      />
    </div>
  );
};

export default Register;
