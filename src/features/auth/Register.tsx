import { useTranslation } from "react-i18next";
import PasswordInput from "./components/PasswordInput";
import NameInput from "./components/NameInput";

interface RegisterProps {}

const Register = (props: RegisterProps) => {
  const { t } = useTranslation(["auth"]);

  return (
<<<<<<< HEAD
    <div className="flex flex-col gap-3">
      <NameInput />
      <PasswordInput label={t("auth:password.register")} />
      <PasswordInput label={t("auth:passwordConfirm.title")} />
=======
    <div className="flex flex-col gap-5">
      <NameInput />
      <PasswordInput label={t("password.register")} />
      <PasswordInput label={t("passwordConfirm.title")} />
>>>>>>> 6f7f0bf31100fcbab58dbf685ec766a9d50f5a11
    </div>
  );
};

export default Register;
